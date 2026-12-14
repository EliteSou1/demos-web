const WHATSAPP_PHONE = "529985330030";
const BASE_PRICE = 4900;

function formatMXN(amount) {
  return "$" + amount.toLocaleString("es-MX") + " MXN";
}

// 1. COTIZADOR INTERACTIVO + ESTIMADO EN VIVO + EXTRAS (+$500 DOMINIO, ETC.)
const form = document.getElementById("contactForm");
const needEl = document.getElementById("cNeed");
const refEl = document.getElementById("cRef");
const bizEl = document.getElementById("cBusiness");
const nameEl = document.getElementById("cName");
const textEl = document.getElementById("cText");
const resetTextBtn = document.getElementById("btnResetText");
const feedbackEl = document.getElementById("cFeedback");
const addonsFieldset = document.getElementById("addonsFieldset");
const estimateTotalEl = document.getElementById("estimateTotal");
const estimateSplitEl = document.getElementById("estimateSplit");
const addonCheckboxes = Array.from(document.querySelectorAll('input[name="addon"]'));
const styleFieldset = document.getElementById("styleFieldset");
const styleCheckboxes = Array.from(document.querySelectorAll('input[name="stylePiece"]'));
const addonSectionButtons = Array.from(document.querySelectorAll("[data-addon-trigger]"));
const sectorButtons = Array.from(document.querySelectorAll(".chip-btn"));

form.action = `https://wa.me/${WHATSAPP_PHONE}`;

let manualEdit = false;
let selectedSector = "";
const legoCatalog = {
  "thermal-ticket": { ref: "Taquería" },
  "before-after": { ref: "Taller de relojes" },
  "underwater-depth": { ref: "Centro de buceo" },
  "glaze-booking": { ref: "Nails Nancy · Uñas" },
  "liquid-glass-triaje": { ref: "Clínica Dental Alba" }
};
const requestedStyle = new URLSearchParams(window.location.search).get("lego");
if (requestedStyle && legoCatalog[requestedStyle]) {
  refEl.value = legoCatalog[requestedStyle].ref;
  const selectedStyle = styleCheckboxes.find((checkbox) => checkbox.value === requestedStyle);
  if (selectedStyle) selectedStyle.checked = true;
  needEl.value = "nueva";
}

textEl.addEventListener("input", () => {
  manualEdit = textEl.value.trim().length > 0;
  resetTextBtn.hidden = !manualEdit;
});

resetTextBtn.addEventListener("click", () => {
  manualEdit = false;
  resetTextBtn.hidden = true;
  syncQuote();
});

function syncAddonButtonsUI() {
  addonSectionButtons.forEach((btn) => {
    const addonKey = btn.getAttribute("data-addon-trigger");
    const box = addonCheckboxes.find((cb) => cb.value === addonKey);
    const checked = Boolean(box && box.checked);
    btn.classList.toggle("is-selected", checked);
    const defaultLabels = {
      dominio: "Incluir cotización de dirección propia",
      agenda: "Agregar agenda o pedido calculado (+$800 MXN)",
      bilingue: "Sumar página en español e inglés (+$900 MXN)",
      maps: "Sumar actualización de Google Maps (+$450 MXN)"
    };
    const activeLabels = {
      dominio: "Cotización de dirección propia incluida ✓",
      agenda: "Agenda o pedido calculado (+$800 MXN) agregado ✓",
      bilingue: "Página en español e inglés (+$900 MXN) agregada ✓",
      maps: "Google Maps (+$450 MXN) agregado ✓"
    };
    btn.textContent = checked ? activeLabels[addonKey] : defaultLabels[addonKey];
  });
}

function syncQuote() {
  const mode = needEl.value;
  const isNewSite = mode === "nueva";
  addonsFieldset.hidden = !isNewSite;
  styleFieldset.hidden = !isNewSite;

  const activeAddons = isNewSite
    ? addonCheckboxes.filter((cb) => cb.checked)
    : [];
  const activeStyles = isNewSite
    ? styleCheckboxes.filter((cb) => cb.checked).map((cb) => cb.getAttribute("data-label"))
    : [];

  let total = BASE_PRICE;
  const wantsDomainQuote = activeAddons.some((cb) => cb.value === "dominio");
  activeAddons.forEach((cb) => {
    total += Number(cb.getAttribute("data-price") || 0);
  });

  if (isNewSite) {
    const half = Math.round(total / 2);
    estimateTotalEl.textContent = wantsDomainQuote ? `${formatMXN(total)} + dominio` : formatMXN(total);
    estimateSplitEl.textContent = wantsDomainQuote
      ? `50 % al iniciar ($${half.toLocaleString("es-MX")}) · 50 % al aprobar ($${(total - half).toLocaleString("es-MX")}) · dominio según cotización`
      : `50 % al iniciar ($${half.toLocaleString("es-MX")}) · 50 % al aprobar ($${(total - half).toLocaleString("es-MX")})`;
  } else if (mode === "rescate") {
    estimateTotalEl.textContent = "Diagnóstico previo";
    estimateSplitEl.textContent = "Auditamos tu sitio actual y te damos precio cerrado antes de mover nada";
  } else {
    estimateTotalEl.textContent = "Cotización a medida";
    estimateSplitEl.textContent = "Platicamos 15 minutos con el equipo de NKO IT para darte un diagnóstico claro.";
  }

  syncAddonButtonsUI();

  if (manualEdit) return;

  const who = nameEl.value.trim();
  const biz = bizEl.value.trim();
  const ref = refEl.value;

  const intro = who ? `Hola equipo de NKO PyMEs, soy ${who}.` : "Hola equipo de NKO PyMEs.";
  let needPhrase = "";
  if (isNewSite) {
    const extrasList = activeAddons.map((cb) => cb.getAttribute("data-label")).join(", ");
    const estLabel = wantsDomainQuote ? `${formatMXN(total)} + dominio por cotizar` : formatMXN(total);
    needPhrase = `Me interesa una página web comercial nueva${extrasList ? ` con ${extrasList}` : ""} (estimado ${estLabel})`;
  } else if (mode === "rescate") {
    needPhrase = "Quiero rescatar o actualizar la página web actual";
  } else {
    needPhrase = "Me interesa una solución a la medida o automatización con NKO IT";
  }

  const bizPart = biz
    ? ` para ${biz}`
    : selectedSector
      ? ` para mi negocio (${selectedSector})`
      : " para mi negocio";
  const refPart = ref ? `, tomando como referencia "${ref}"` : "";
  const stylePart = activeStyles.length ? `; me gustaría combinar estas ideas: ${activeStyles.join("; ")}` : "";

  textEl.value = `${intro} ${needPhrase}${bizPart}${refPart}${stylePart}. ¿Podemos platicar por aquí?`;
}

[needEl, refEl, bizEl, nameEl].forEach((el) => {
  el.addEventListener("input", syncQuote);
  el.addEventListener("change", syncQuote);
});
addonCheckboxes.forEach((cb) => cb.addEventListener("change", syncQuote));
styleCheckboxes.forEach((cb) => cb.addEventListener("change", () => {
  if (cb.checked && styleCheckboxes.filter((option) => option.checked).length > 4) {
    cb.checked = false;
    feedbackEl.textContent = "Puedes combinar hasta cuatro piezas de diseño e interacción.";
  }
  syncQuote();
}));

// Botones de tarjetas de complementos (#extras -> marcan checkbox y actualizan cotizador)
addonSectionButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const addonKey = btn.getAttribute("data-addon-trigger");
    const box = addonCheckboxes.find((cb) => cb.value === addonKey);
    if (!box) return;
    needEl.value = "nueva";
    box.checked = !box.checked;
    manualEdit = false;
    resetTextBtn.hidden = true;
    syncQuote();
    if (box.checked) {
      feedbackEl.textContent = `Se agregó a tu cotización (${estimateTotalEl.textContent}).`;
    }
  });
});

// Chips de giro (1 clic)
sectorButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const sector = btn.getAttribute("data-sector") || "";
    const ref = btn.getAttribute("data-ref") || "";
    const alreadyActive = btn.classList.contains("is-active");

    sectorButtons.forEach((b) => b.classList.remove("is-active"));
    if (alreadyActive) {
      selectedSector = "";
    } else {
      btn.classList.add("is-active");
      selectedSector = sector;
      needEl.value = "nueva";
      refEl.value = ref;
    }
    manualEdit = false;
    resetTextBtn.hidden = true;
    syncQuote();
  });
});

// Copiar mensaje al portapapeles
document.getElementById("btnCopy").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(textEl.value);
    feedbackEl.textContent = "Mensaje copiado al portapapeles.";
  } catch {
    feedbackEl.textContent = "No se pudo copiar automáticamente; selecciona el texto y presiona Ctrl+C.";
  }
});

// 2. MENÚ MÓVIL (<details> funciona sin JS; cerramos al navegar o con Escape)
const menu = document.querySelector(".menu");
if (menu) {
  menu.addEventListener("click", (e) => {
    if (e.target.closest("a")) menu.open = false;
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menu.open) {
      menu.open = false;
      const summary = menu.querySelector("summary");
      if (summary) summary.focus();
    }
  });
}

// 3. REVELADO ARQUITECTÓNICO AL HACER SCROLL + DOCK MÓVIL INTELIGENTE
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const revealItems = document.querySelectorAll(".reveal");

if (!prefersReducedMotion && "IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -32px 0px" }
  );
  revealItems.forEach((el) => revealObserver.observe(el));
} else {
  revealItems.forEach((el) => el.classList.add("is-in"));
}

const mobileDock = document.querySelector(".mobile-dock");
const contactSection = document.getElementById("contacto");
let contactVisible = false;

function updateMobileDock() {
  if (!mobileDock) return;
  const pastHeroTop = window.scrollY > 340;
  mobileDock.classList.toggle("is-hidden", !pastHeroTop || contactVisible);
}

if (mobileDock) {
  mobileDock.classList.add("is-hidden");
  window.addEventListener("scroll", updateMobileDock, { passive: true });
  if (contactSection && "IntersectionObserver" in window) {
    const dockObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          contactVisible = entry.isIntersecting;
          updateMobileDock();
        });
      },
      { threshold: 0.12 }
    );
    dockObserver.observe(contactSection);
  }
}

syncQuote();
