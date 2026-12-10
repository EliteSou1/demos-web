const WHATSAPP_PHONE = "529985330030";
const BASE_PRICE = 4900;

const PROJECTS = {
  nko: {
    isReal: true,
    url: "nkoit.com",
    badge: "Proyecto real en producción",
    badgeClass: "tag tag-real",
    title: "NKO IT Consulting",
    price: "Producción real",
    desc: "Sitio corporativo B2B en producción, desarrollado junto con mi socio en NKO IT.",
    img1280: "img/preview-nkoit-1280.jpg",
    img480: "img/preview-nkoit-480.jpg",
    alt: "Captura real de nkoit.com, sitio corporativo de NKO IT Consulting",
    href: "https://nkoit.com/",
    external: true,
    openLabel: "Abrir nkoit.com",
    quoteRef: "NKO IT Consulting",
    chips: ["Arquitectura a medida", "SEO técnico", "Carga inmediata"]
  },
  nails: {
    isReal: false,
    url: "demos-web/nails-nancy",
    badge: "Demo comercial · Estudio de uñas",
    badgeClass: "tag tag-demo",
    title: "Nails Nancy · Uñas",
    price: "Desde $4,900 MXN",
    desc: "Lookbook editorial, menú modular con precios/duración y agenda directa a WhatsApp.",
    img1280: "img/preview-nails-nancy-1280.jpg",
    img480: "img/preview-nails-nancy-480.jpg",
    alt: "Captura real de la demo Nails Nancy, estudio de uñas",
    href: "nails-nancy/",
    external: false,
    openLabel: "Abrir demo en vivo",
    quoteRef: "Nails Nancy · Uñas",
    chips: ["Lookbook interactivo", "Citas sin login", "WhatsApp prellenado"]
  },
  buceo: {
    isReal: false,
    url: "demos-web/buceo",
    badge: "Demo comercial · Turismo y buceo",
    badgeClass: "tag tag-demo",
    title: "Centro de buceo",
    price: "Desde $4,900 MXN",
    desc: "Salidas filtradas por profundidad/certificación y configurador de pase a WhatsApp.",
    img1280: "img/preview-buceo-1280.jpg",
    img480: "img/preview-buceo-480.jpg",
    alt: "Captura real de la demo de centro de buceo en Cancún",
    href: "buceo/",
    external: false,
    openLabel: "Abrir demo en vivo",
    quoteRef: "Centro de buceo",
    chips: ["Selector ES / EN", "Filtro por nivel", "0 % comisión agencias"]
  },
  taqueria: {
    isReal: false,
    url: "demos-web/taqueria",
    badge: "Demo comercial · Restaurante",
    badgeClass: "tag tag-demo",
    title: "Taquería",
    price: "Desde $4,900 MXN",
    desc: "Menú vivo con precios netos y comanda calculada directo a WhatsApp sin pagar 30 % a apps.",
    img1280: "img/preview-taqueria-1280.jpg",
    img480: "img/preview-taqueria-480.jpg",
    alt: "Captura real de la demo de taquería en Cancún",
    href: "taqueria/",
    external: false,
    openLabel: "Abrir demo en vivo",
    quoteRef: "Taquería",
    chips: ["Comanda rápida", "Sin comisión de apps", "Móvil primero"]
  },
  taller: {
    isReal: false,
    url: "demos-web/taller-relojes",
    badge: "Demo comercial · Servicio técnico",
    badgeClass: "tag tag-demo",
    title: "Taller de relojes",
    price: "Desde $4,900 MXN",
    desc: "Catálogo claro de reparaciones, garantías y solicitud inmediata de diagnóstico por WhatsApp.",
    img1280: "img/preview-taller-1280.jpg",
    img480: "img/preview-taller-480.jpg",
    alt: "Captura real de la demo de taller de relojería",
    href: "taller-relojes/",
    external: false,
    openLabel: "Abrir demo en vivo",
    quoteRef: "Taller de relojes",
    chips: ["Tarifario transparente", "Solicitud diagnóstico", "Confianza local"]
  }
};

function formatMXN(amount) {
  return "$" + amount.toLocaleString("es-MX") + " MXN";
}

// 1. MESA DE TRABAJO INTERACTIVA (Visor 16:10 + Índice 00..04)
const stageUrl = document.getElementById("stageUrl");
const stageBadge = document.getElementById("stageBadge");
const stageViewportLink = document.getElementById("stageViewportLink");
const stageImg = document.getElementById("stageImg");
const stageShutter = document.getElementById("stageShutter");
const stageTitle = document.getElementById("stageTitle");
const stagePrice = document.getElementById("stagePrice");
const stageDesc = document.getElementById("stageDesc");
const stageChips = document.getElementById("stageChips");
const stageOpenBtn = document.getElementById("stageOpenBtn");
const stageOpenLabel = document.getElementById("stageOpenLabel");
const stageQuoteBtn = document.getElementById("stageQuoteBtn");

let currentProjectKey = "nko";

function selectProject(key) {
  const proj = PROJECTS[key];
  if (!proj || key === currentProjectKey) return;
  currentProjectKey = key;

  if (stageShutter) {
    stageShutter.classList.remove("is-switching");
    void stageShutter.offsetWidth;
    stageShutter.classList.add("is-switching");
  }

  stageUrl.textContent = proj.url;
  stageBadge.textContent = proj.badge;
  stageBadge.className = proj.badgeClass;
  stageTitle.textContent = proj.title;
  stagePrice.textContent = proj.price;
  stageDesc.textContent = proj.desc;

  stageImg.src = proj.img1280;
  stageImg.srcset = `${proj.img480} 480w, ${proj.img1280} 1280w`;
  stageImg.alt = proj.alt;

  stageChips.innerHTML = "";
  proj.chips.forEach((chipText) => {
    const li = document.createElement("li");
    li.textContent = chipText;
    stageChips.appendChild(li);
  });

  [stageViewportLink, stageOpenBtn].forEach((anchor) => {
    anchor.href = proj.href;
    if (proj.external) {
      anchor.setAttribute("target", "_blank");
      anchor.setAttribute("rel", "noopener noreferrer");
    } else {
      anchor.removeAttribute("target");
      anchor.removeAttribute("rel");
    }
  });
  stageViewportLink.setAttribute("aria-label", `Abrir sitio activo en vivo: ${proj.title}`);
  stageOpenLabel.textContent = proj.openLabel;
  const arrEl = stageOpenBtn.querySelector(".arr");
  if (arrEl) arrEl.textContent = proj.external ? "↗" : "→";
  stageQuoteBtn.setAttribute("data-quote-ref", proj.quoteRef);

  document.querySelectorAll("[data-project-row]").forEach((row) => {
    const isMatch = row.getAttribute("data-project-row") === key;
    row.classList.toggle("is-active", isMatch);
    const trigger = row.querySelector("[data-select-project]");
    if (trigger) trigger.setAttribute("aria-pressed", isMatch ? "true" : "false");
  });
}

document.querySelectorAll("[data-select-project]").forEach((trigger) => {
  const key = trigger.getAttribute("data-select-project");
  trigger.addEventListener("click", () => {
    selectProject(key);
    if (window.innerWidth < 960) {
      const stageEl = document.getElementById("liveStage");
      if (stageEl) stageEl.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  });
  trigger.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      selectProject(key);
    }
  });
});

// 2. COTIZADOR INTERACTIVO + ESTIMADO EN VIVO + EXTRAS (+$500 DOMINIO, ETC.)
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
const addonSectionButtons = Array.from(document.querySelectorAll("[data-addon-trigger]"));
const sectorButtons = Array.from(document.querySelectorAll(".chip-btn"));

form.action = `https://wa.me/${WHATSAPP_PHONE}`;

let manualEdit = false;
let selectedSector = "";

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

  const activeAddons = isNewSite
    ? addonCheckboxes.filter((cb) => cb.checked)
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

  textEl.value = `${intro} ${needPhrase}${bizPart}${refPart}. ¿Podemos platicar por aquí?`;
}

[needEl, refEl, bizEl, nameEl].forEach((el) => {
  el.addEventListener("input", syncQuote);
  el.addEventListener("change", syncQuote);
});
addonCheckboxes.forEach((cb) => cb.addEventListener("change", syncQuote));

// Botón "Cotizar algo similar" en el visor principal
stageQuoteBtn.addEventListener("click", () => {
  const quoteRef = stageQuoteBtn.getAttribute("data-quote-ref") || "";
  needEl.value = "nueva";
  refEl.value = quoteRef;
  manualEdit = false;
  resetTextBtn.hidden = true;
  syncQuote();
  document.getElementById("contacto").scrollIntoView({ behavior: "smooth" });
});

// Botones de tarjetas de complementos (#extras -> marcan checkbox y bajan o actualizan)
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

// 3. MENÚ MÓVIL (<details> funciona sin JS; cerramos al navegar o con Escape)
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

// 4. REVELADO ARQUITECTÓNICO AL HACER SCROLL + OCULTAR DOCK MÓVIL EN CONTACTO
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
