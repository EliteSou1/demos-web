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
      dominio: "Sumar dominio (+$500 MXN) a mi cotización",
      agenda: "Sumar agenda/calculadora (+$800 MXN)",
      bilingue: "Sumar versión ES/EN (+$900 MXN)",
      maps: "Sumar Google Maps (+$450 MXN)"
    };
    const activeLabels = {
      dominio: "Dominio (+$500 MXN) agregado ✓",
      agenda: "Agenda/calculadora (+$800 MXN) agregada ✓",
      bilingue: "Versión ES/EN (+$900 MXN) agregada ✓",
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
  activeAddons.forEach((cb) => {
    total += Number(cb.getAttribute("data-price") || 0);
  });

  if (isNewSite) {
    const half = Math.round(total / 2);
    estimateTotalEl.textContent = formatMXN(total);
    estimateSplitEl.textContent = `50 % al iniciar ($${half.toLocaleString("es-MX")}) · 50 % al aprobar ($${(total - half).toLocaleString("es-MX")})`;
  } else if (mode === "rescate") {
    estimateTotalEl.textContent = "Diagnóstico previo";
    estimateSplitEl.textContent = "Reviso tu sitio actual y te doy precio cerrado antes de mover nada";
  } else {
    estimateTotalEl.textContent = "Cotización a medida";
    estimateSplitEl.textContent = "Definimos alcance técnico en una llamada de 15 minutos";
  }

  syncAddonButtonsUI();

  if (manualEdit) return;

  const who = nameEl.value.trim();
  const biz = bizEl.value.trim();
  const ref = refEl.value;

  const intro = who ? `Hola Saúl, soy ${who}.` : "Hola Saúl.";
  let needPhrase = "";
  if (isNewSite) {
    const extrasList = activeAddons.map((cb) => cb.getAttribute("data-label")).join(", ");
    needPhrase = `Me interesa una página web nueva${extrasList ? ` con ${extrasList}` : ""} (estimado ${formatMXN(total)})`;
  } else if (mode === "rescate") {
    needPhrase = "Necesito revisar y rescatar/optimizar mi página web actual";
  } else {
    needPhrase = "Me interesa cotizar un sistema o automatización a la medida";
  }

  const bizPart = biz
    ? ` para ${biz}`
    : selectedSector
      ? ` para mi negocio (${selectedSector})`
      : " para mi negocio en Cancún";
  const refPart = ref ? `, tomando como referencia "${ref}"` : "";
  const stylePart = activeStyles.length ? `; quiero combinar estas piezas visuales e interactivas: ${activeStyles.join("; ")}` : "";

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
      feedbackEl.textContent = `Complemento actualizado en tu cotización (${estimateTotalEl.textContent}).`;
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
