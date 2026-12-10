const WHATSAPP_PHONE = "529985330030"; // shortcut: demo placeholder without client number; set 52998... on client handoff

const SERVICES = [
  {
    id: "overhaul",
    cat: "mechanical",
    name: "Servicio completo de calibre (Overhaul)",
    time: "10 a 15 días hábiles",
    warranty: "Garantía 24 meses",
    priceMxn: 4800,
    desc: "Desmontaje total del movimiento, lavado ultrasónico, sustitución de empaques, aceitado sintético suizo y ajuste en cinco posiciones.",
  },
  {
    id: "battery",
    cat: "quartz",
    name: "Batería suiza y prueba de hermeticidad en seco",
    time: "24 a 48 horas",
    warranty: "Garantía 12 meses",
    priceMxn: 750,
    desc: "Pila de óxido de plata libre de mercurio, lectura de consumo eléctrico del circuito, empaque de tapa y prueba de presión.",
  },
  {
    id: "polish",
    cat: "aesthetic",
    name: "Pulido y satinado de caja y brazalete",
    time: "4 a 6 días hábiles",
    warranty: "Acabado original",
    priceMxn: 2200,
    desc: "Recuperación estética de acero u oro respetando biseles y cepillados de fábrica más limpieza ultrasónica profunda de eslabones.",
  },
  {
    id: "regulation",
    cat: "mechanical",
    name: "Ajuste de marcha y desmagnetización",
    time: "2 a 3 días hábiles",
    warranty: "Garantía 12 meses",
    priceMxn: 950,
    desc: "Corrección de adelanto o atraso por magnetización, lectura en cronocomparador y verificación de amplitud sin desmontaje completo.",
  },
  {
    id: "crystal",
    cat: "quartz",
    name: "Cambio de cristal zafiro y juntas",
    time: "3 a 7 días hábiles",
    warranty: "Garantía 12 meses",
    priceMxn: 2900,
    desc: "Sustitución de cristal rayado o estrellado por zafiro o mineral equivalente, limpieza de carátula y prueba de estanqueidad.",
  },
  {
    id: "vintage",
    cat: "aesthetic",
    name: "Restauración conservadora vintage",
    time: "Según evaluación en banco",
    warranty: "Garantía 24 meses",
    priceMxn: 5600,
    desc: "Mantenimiento respetuoso de calibres de cuerda manual y cronógrafos clásicos preservando esfera, agujas y pátina originales.",
  },
];

let activeFilter = "all";

const servicesMount = document.getElementById("servicesMount");
const watchForm = document.getElementById("watchForm");
const watchBrand = document.getElementById("watchBrand");
const watchMovement = document.getElementById("watchMovement");
const watchService = document.getElementById("watchService");
const watchClient = document.getElementById("watchClient");
const watchNotes = document.getElementById("watchNotes");
const watchPreview = document.getElementById("watchPreview");
const btnSendWatch = document.getElementById("btnSendWatch");
const watchFeedback = document.getElementById("watchFeedback");

function getUrlState() {
  const p = new URLSearchParams(window.location.search).get("estado");
  return ["loading", "empty", "error"].includes(p) ? p : "ready";
}

function populateServiceSelect() {
  watchService.innerHTML = [
    ...SERVICES.map((s) => `<option value="${s.name}">${s.name}</option>`),
    `<option value="Diagnóstico por falla o atraso">Diagnóstico por falla o atraso</option>`,
  ].join("");
}

function renderServices() {
  const state = getUrlState();
  if (state === "loading") {
    servicesMount.innerHTML = `
      <div class="skeleton-stack" aria-label="Cargando servicios">
        <div class="skeleton-row"></div>
        <div class="skeleton-row"></div>
        <div class="skeleton-row"></div>
      </div>`;
    return;
  }

  if (state === "error") {
    servicesMount.innerHTML = `
      <div class="state-panel">
        <h3>No pudimos cargar los servicios en este momento</h3>
        <p>Recarga la lista o envíanos los datos de tu reloj directamente por WhatsApp.</p>
        <div class="state-actions">
          <button type="button" class="btn btn-sapphire" id="srvRetryBtn">Reintentar</button>
          <a href="#diagnostico" class="btn btn-outline">Ir a cotización</a>
        </div>
      </div>`;
    document.getElementById("srvRetryBtn")?.addEventListener("click", () => {
      window.location.search = "";
    });
    return;
  }

  const list = activeFilter === "all" ? SERVICES : SERVICES.filter((s) => s.cat === activeFilter);
  if (state === "empty" || list.length === 0) {
    servicesMount.innerHTML = `
      <div class="state-panel">
        <h3>Sin servicios visibles en esta categoría</h3>
        <p>Consulta la lista completa de mantenimiento mecánico, cuarzo y restauración.</p>
        <button type="button" class="btn btn-sapphire" id="srvResetBtn">Ver todos los servicios</button>
      </div>`;
    document.getElementById("srvResetBtn")?.addEventListener("click", () => {
      if (state === "empty") window.location.search = "";
      else setFilter("all");
    });
    return;
  }

  servicesMount.innerHTML = `<div class="services-grid">${list.map((s) => `
    <article class="service-row">
      <div class="service-info">
        <div class="service-meta">
          <span>${s.time}</span>
          <span>${s.warranty}</span>
        </div>
        <h3>${s.name}</h3>
        <p>${s.desc}</p>
      </div>
      <div class="service-action">
        <div class="service-price">
          <span>Desde</span>
          <strong>$${s.priceMxn.toLocaleString("es-MX")} MXN</strong>
        </div>
        <button type="button" class="btn btn-outline" data-quote-service="${s.name}">Cotizar</button>
      </div>
    </article>`).join("")}</div>`;

  servicesMount.querySelectorAll("[data-quote-service]").forEach((btn) => {
    btn.addEventListener("click", () => {
      watchService.value = btn.dataset.quoteService;
      updateWatchMessage();
      document.getElementById("diagnostico").scrollIntoView({ behavior: "smooth" });
      if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        watchForm.classList.remove("is-highlighted");
        void watchForm.offsetWidth;
        watchForm.classList.add("is-highlighted");
        setTimeout(() => watchForm.classList.remove("is-highlighted"), 1200);
      }
      watchBrand.focus({ preventScroll: true });
    });
  });
}

function setFilter(filterKey) {
  activeFilter = filterKey;
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    const active = btn.dataset.filter === filterKey;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-selected", active ? "true" : "false");
  });
  renderServices();
}

function buildWatchMessage() {
  const brand = watchBrand.value.trim() || "Reloj sin especificar";
  const movement = watchMovement.value;
  const service = watchService.value;
  const client = watchClient.value.trim() || "Cliente";
  const notes = watchNotes.value.trim();

  return (
    `Hola Atelier Horológico, soy ${client}.\n` +
    `Solicito valoración para: ${brand} (${movement}).\n` +
    `Servicio de interés: ${service}.` +
    `${notes ? `\nDetalle: ${notes}` : ""}`
  );
}

function updateWatchMessage() {
  const msg = "[PRUEBA DE DEMO] " + buildWatchMessage();
  watchPreview.value = msg;
  btnSendWatch.href = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(msg)}`;
}

document.addEventListener("DOMContentLoaded", () => {
  populateServiceSelect();
  renderServices();
  updateWatchMessage();

  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => setFilter(btn.dataset.filter));
  });

  [watchBrand, watchMovement, watchService, watchClient, watchNotes].forEach((el) => {
    el.addEventListener("input", updateWatchMessage);
    el.addEventListener("change", updateWatchMessage);
  });

  watchPreview.addEventListener("input", () => {
    btnSendWatch.href = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent("[PRUEBA DE DEMO] " + watchPreview.value)}`;
  });

  document.getElementById("btnCopyWatch").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(watchPreview.value);
      watchFeedback.textContent = "Ficha copiada al portapapeles.";
    } catch {
      watchFeedback.textContent = "Usa Ctrl+C para copiar el texto.";
    }
  });
});

const compareRange=document.getElementById("compareRange");compareRange?.addEventListener("input",()=>document.getElementById("compareAfter").style.clipPath=`inset(0 ${100-compareRange.value}% 0 0)`);
