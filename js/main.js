/* ==========================================================================
   Portafolio Web de Analista de Datos — Juan David Yanayaco Sáenz
   Interacciones en JavaScript: menú móvil, copiado rápido, detalle de proyectos
   y validación del formulario de contacto.
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  initMobileNav();
  initCopyButtons();
  initProjectDetailPage();
  initContactForm();
});

function initMobileNav() {
  const toggle = document.querySelector(".nav-toggle");
  const navList = document.querySelector(".nav-list");
  if (!toggle || !navList) return;

  toggle.addEventListener("click", () => {
    const isOpen = navList.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });
}

function initCopyButtons() {
  const buttons = document.querySelectorAll("[data-copy-target], [data-copy-text]");
  buttons.forEach((btn) => {
    btn.addEventListener("click", async () => {
      let textToCopy = btn.getAttribute("data-copy-text") || "";
      const targetId = btn.getAttribute("data-copy-target");
      if (targetId) {
        const el = document.getElementById(targetId);
        if (el) textToCopy = el.innerText.trim();
      }
      if (!textToCopy) return;

      const originalLabel = btn.textContent;
      try {
        await navigator.clipboard.writeText(textToCopy);
        btn.textContent = "Copiado";
      } catch {
        const helper = document.createElement("textarea");
        helper.value = textToCopy;
        document.body.appendChild(helper);
        helper.select();
        document.execCommand("copy");
        document.body.removeChild(helper);
        btn.textContent = "Copiado";
      }
      setTimeout(() => {
        btn.textContent = originalLabel;
      }, 1800);
    });
  });
}

const PROJECTS_DATA = {
  "1": {
    tag: "PROYECTO 01 · INTELIGENCIA DE NEGOCIO",
    title: "Análisis de desempeño comercial y margen por categoría",
    subtitle:
      "Evaluación trimestral de ventas, margen operativo y comportamiento por línea de producto para priorizar decisiones comerciales.",
    image: "assets/img/proyecto-01-ventas.png",
    imageCaption:
      "Figura 1. Evolución trimestral de ingresos por línea comercial (caso de estudio académico con datos simulados).",
    problema:
      "Una cadena minorista ficticia presentaba crecimiento en el volumen total de pedidos, pero no tenía visibilidad clara sobre qué categorías aportaban mayor margen neto ni en qué trimestres se concentraba la estacionalidad.",
    procesoSteps: [
      "Extracción y unificación de tablas de ventas, clientes y catálogo mediante consultas SQL con uniones (JOIN) y filtros de calidad.",
      "Limpieza de valores nulos, estandarización de fechas y cálculo de margen unitario y variación intertrimestral.",
      "Diseño de un modelo relacional en estrella en Power BI con medidas DAX para ingresos, margen bruto y participación por categoría.",
      "Validación cruzada de totales entre SQL y Power BI para garantizar consistencia antes de publicar el tablero."
    ],
    codeLang: "SQL · Consulta de resumen trimestral",
    codeSnippet: `SELECT
  trimestre,
  categoria,
  COUNT(DISTINCT id_pedido) AS pedidos,
  ROUND(SUM(ingresos_usd), 2) AS ingresos_totales,
  ROUND(SUM(margen_usd) / NULLIF(SUM(ingresos_usd), 0) * 100, 1) AS margen_pct
FROM ventas_consolidadas
WHERE anio IN (2025, 2026)
GROUP BY trimestre, categoria
ORDER BY trimestre, ingresos_totales DESC;`,
    resultadosBullets: [
      "Tecnología lideró el crecimiento sostenido al pasar de $128 mil en T1 2025 a $198 mil en T2 2026 (+54,7 %).",
      "El cuarto trimestre concentró el pico anual en las tres categorías, evidenciando una oportunidad para planificar inventario con anticipación.",
      "Hogar y Oficina mostraron márgenes estables, útiles para equilibrar campañas promocionales de fin de año."
    ],
    metrics: [
      ["Tecnología", "$128k", "$198k", "+54,7 %"],
      ["Hogar", "$94k", "$132k", "+40,4 %"],
      ["Oficina", "$62k", "$91k", "+46,8 %"]
    ],
    ficha: {
      herramientas: "SQL, Power BI, Excel",
      fuente: "Conjunto académico simulado (12 400 registros de ventas 2025–2026)",
      tipo: "Caso de estudio académico · Ingeniería en Ciencia de Datos",
      tecnicas: "Consultas SQL, modelado en estrella y visualización de KPIs"
    }
  },
  "2": {
    tag: "PROYECTO 02 · ANÁLISIS EXPLORATORIO (EDA)",
    title: "Diagnóstico de fuga de clientes en servicio por suscripción",
    subtitle:
      "Estudio de cohortes y análisis estadístico en Python para identificar en qué mes se dispara la cancelación y qué variables la explican.",
    image: "assets/img/proyecto-02-rotacion.png",
    imageCaption:
      "Figura 2. Curva de retención de clientes activos por tipo de plan a 8 meses (caso de estudio académico con datos simulados).",
    problema:
      "Un servicio digital de suscripción registraba una caída acelerada de usuarios activos durante los primeros meses, afectando la previsibilidad de los ingresos recurrentes mensuales.",
    procesoSteps: [
      "Carga y perfilado inicial del conjunto de datos en Python con pandas para detectar registros duplicados y datos atípicos.",
      "Construcción de tablas de cohortes mensuales comparando clientes con facturación mensual frente a clientes con plan anual.",
      "Aplicación de estadística descriptiva y pruebas de diferencia de proporciones para aislar los momentos de mayor abandono.",
      "Generación de gráficos de retención y recomendaciones accionables para el equipo de fidelización."
    ],
    codeLang: "Python (pandas) · Cálculo de retención por cohorte",
    codeSnippet: `import pandas as pd

retencion = (
    df_suscripciones
    .groupby(["tipo_plan", "mes_permanencia"])["activo"]
    .mean()
    .mul(100)
    .round(1)
    .unstack(level=0)
)
print(retencion.head(8))`,
    resultadosBullets: [
      "En el plan mensual la retención cayó 29 puntos porcentuales al tercer mes (71 %) y cerró en 46 % en el mes 8.",
      "El plan anual mantuvo una retención del 85 % al mes 8, con una brecha de 39 puntos porcentuales frente al plan mensual.",
      "Se propuso un programa de acompañamiento temprano durante los primeros 60 días y un incentivo de migración al plan anual."
    ],
    metrics: [
      ["Plan anual", "100 %", "85 %", "-15 pp"],
      ["Plan mensual", "100 %", "46 %", "-54 pp"],
      ["Brecha entre planes (Mes 8)", "0 pp", "39 pp", "Alta prioridad"]
    ],
    ficha: {
      herramientas: "Python (pandas), Estadística descriptiva, Excel",
      fuente: "Conjunto académico simulado (4 800 suscriptores a 8 meses)",
      tipo: "Caso de estudio académico · Ingeniería en Ciencia de Datos",
      tecnicas: "Análisis Exploratorio de Datos (EDA) y análisis de cohortes"
    }
  },
  "3": {
    tag: "PROYECTO 03 · OPERACIONES Y LOGÍSTICA",
    title: "Optimización de inventario y reducción de quiebres de stock",
    subtitle:
      "Diagnóstico de agotados por bodega y definición de puntos de reorden mediante Excel, SQL y tablero de seguimiento en Power BI.",
    image: "assets/img/proyecto-03-inventario.png",
    imageCaption:
      "Figura 3. Comparación de tasa de quiebres de inventario antes y después del ajuste de reorden (caso de estudio académico).",
    problema:
      "Cinco bodegas regionales presentaban tasas de quiebre de inventario superiores al 9 %, generando retrasos en despachos y ventas perdidas en referencias de alta rotación.",
    procesoSteps: [
      "Consolidación del historial diario de entradas, salidas y tiempos de reposición por bodega usando SQL y tablas dinámicas en Excel.",
      "Clasificación ABC de productos según rotación y aporte a los ingresos para enfocar el control en artículos críticos.",
      "Cálculo estadístico del stock de seguridad y del punto de reorden considerando la variabilidad de la demanda.",
      "Implementación de un tablero de alertas tempranas en Power BI para monitorear niveles mínimos por sede."
    ],
    codeLang: "SQL · Detección de referencias bajo punto de reorden",
    codeSnippet: `SELECT
  bodega,
  codigo_sku,
  stock_actual,
  punto_reorden,
  (punto_reorden - stock_actual) AS unidades_faltantes
FROM inventario_diario
WHERE stock_actual < punto_reorden
ORDER BY unidades_faltantes DESC;`,
    resultadosBullets: [
      "La tasa promedio de quiebres bajó de 13,0 % a 5,9 % en el escenario simulado tras aplicar el punto de reorden.",
      "Bodega Sur obtuvo la mayor mejora absoluta al reducir sus quiebres de 16,5 % a 7,4 % (-9,1 puntos porcentuales).",
      "El monitoreo estandarizado permitió priorizar reposiciones semanales sin elevar de forma innecesaria el inventario inmovilizado."
    ],
    metrics: [
      ["Bodega Sur", "16,5 %", "7,4 %", "-9,1 pp"],
      ["Bodega Norte", "14,2 %", "6,1 %", "-8,1 pp"],
      ["Bodega Pacífico", "13,1 %", "5,9 %", "-7,2 pp"],
      ["Bodega Centro", "11,8 %", "5,2 %", "-6,6 pp"],
      ["Bodega Occidente", "9,4 %", "4,8 %", "-4,6 pp"]
    ],
    ficha: {
      herramientas: "Excel (Tablas dinámicas), SQL, Power BI",
      fuente: "Conjunto académico simulado (5 bodegas, 180 días de operación)",
      tipo: "Caso de estudio académico · Ingeniería en Ciencia de Datos",
      tecnicas: "Clasificación ABC, punto de reorden y seguimiento de KPIs"
    }
  }
};

function initProjectDetailPage() {
  const detailRoot = document.getElementById("project-detail-root");
  if (!detailRoot) return;

  const params = new URLSearchParams(window.location.search);
  const initialId = PROJECTS_DATA[params.get("id")] ? params.get("id") : "1";

  const renderProject = (id) => {
    const data = PROJECTS_DATA[id] || PROJECTS_DATA["1"];

    document.getElementById("proj-tag").textContent = data.tag;
    document.getElementById("proj-title").textContent = data.title;
    document.getElementById("proj-subtitle").textContent = data.subtitle;

    const img = document.getElementById("proj-img");
    img.src = data.image;
    img.alt = data.title;
    document.getElementById("proj-caption").textContent = data.imageCaption;

    document.getElementById("proj-problema").textContent = data.problema;

    const procesoList = document.getElementById("proj-proceso-list");
    procesoList.innerHTML = data.procesoSteps.map((step) => `<li>${step}</li>`).join("");

    document.getElementById("proj-code-lang").textContent = data.codeLang;
    document.getElementById("proj-code").textContent = data.codeSnippet;

    const resultList = document.getElementById("proj-resultado-list");
    resultList.innerHTML = data.resultadosBullets.map((item) => `<li>${item}</li>`).join("");

    const metricsBody = document.getElementById("proj-metrics-body");
    metricsBody.innerHTML = data.metrics
      .map(
        (row) =>
          `<tr><td><strong>${row[0]}</strong></td><td>${row[1]}</td><td>${row[2]}</td><td><span class="badge-level">${row[3]}</span></td></tr>`
      )
      .join("");

    document.getElementById("ficha-herramientas").textContent = data.ficha.herramientas;
    document.getElementById("ficha-fuente").textContent = data.ficha.fuente;
    document.getElementById("ficha-tipo").textContent = data.ficha.tipo;
    document.getElementById("ficha-tecnicas").textContent = data.ficha.tecnicas;

    document.querySelectorAll(".tab-btn").forEach((btn) => {
      const isActive = btn.getAttribute("data-project-id") === id;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-pressed", String(isActive));
    });
  };

  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-project-id");
      renderProject(id);
      const url = new URL(window.location);
      url.searchParams.set("id", id);
      window.history.replaceState({}, "", url);
    });
  });

  renderProject(initialId);
}

function initContactForm() {
  const form = document.getElementById("contact-form");
  const statusBox = document.getElementById("form-status");
  if (!form || !statusBox) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const nombre = document.getElementById("nombre").value.trim();
    const correo = document.getElementById("correo").value.trim();
    const mensaje = document.getElementById("mensaje").value.trim();

    if (!nombre || !correo || !mensaje) {
      statusBox.className = "form-status error";
      statusBox.textContent = "Por favor, completa tu nombre, correo electrónico y mensaje antes de enviar.";
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(correo)) {
      statusBox.className = "form-status error";
      statusBox.textContent = "Ingresa una dirección de correo electrónico válida (por ejemplo, nombre@dominio.com).";
      return;
    }

    statusBox.className = "form-status success";
    statusBox.innerHTML =
      `Gracias, <strong>${escapeHtml(nombre)}</strong>. Tu mensaje fue validado correctamente en este sitio estático. Para una respuesta directa, también puedes escribirme por <a href="https://www.linkedin.com/in/juansaenz-data/" target="_blank" rel="noopener noreferrer">LinkedIn</a> o revisar mi <a href="https://github.com/JuanYanaya88" target="_blank" rel="noopener noreferrer">GitHub</a>.`;
    form.reset();
  });
}

function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}
