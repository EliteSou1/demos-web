const PACKAGES = [
  {
    id: "discover",
    code: "01 · -12M · PRINCIPIANTES",
    priceUsd: 125,
    image: "img/musa-reef.jpg",
    name: { es: "Discover Scuba Diving", en: "Discover Scuba Diving" },
    meta: { es: "3.5 h · Prof. máx. 12 m · MUSA o Arrecife", en: "3.5 h · Max 40 ft · MUSA or Reef" },
    desc: {
      es: "Inducción teórica breve, práctica en agua tranquila y 1 inmersión guiada junto a tu instructor PADI sin necesidad de licencia previa.",
      en: "Short theory briefing, shallow-water skills, and 1 guided ocean dive with a PADI pro—no certification required.",
    },
  },
  {
    id: "certified2tank",
    code: "02 · -18M · CERTIFICADOS",
    priceUsd: 110,
    image: "img/hero-reef.jpg",
    name: { es: "Arrecife & MUSA (2 Tanques)", en: "2-Tank Reef & MUSA Dive" },
    meta: { es: "4 h · 2 inmersiones · Máx. 4 buzos", en: "4 h · 2 dives · Max 4 divers" },
    desc: {
      es: "Dos inmersiones relajadas de hasta 60 minutos en arrecifes vivos de Cancún y esculturas subacuáticas en grupos reducidos.",
      en: "Two unhurried 60-minute dives across living Cancún coral reefs and underwater sculptures in small groups.",
    },
  },
  {
    id: "cenote",
    code: "03 · -14M · RIVIERA MAYA",
    priceUsd: 215,
    image: "img/cenote-dive.jpg",
    name: { es: "Cenotes Cavern Dive (Dos Ojos)", en: "Cenotes Cavern Dive (Dos Ojos)" },
    meta: { es: "Día completo · 2 tanques · Transporte incluido", en: "Full day · 2 tanks · Transport included" },
    desc: {
      es: "Cavernas de agua dulce con visibilidad de 50 metros, estalactitas y haces de luz natural con guía certificado Full Cave.",
      en: "Freshwater caverns with 150 ft visibility, ancient formations, and natural light beams guided by a cavern specialist.",
    },
  },
  {
    id: "openwater",
    code: "04 · -18M · CERTIFICACIÓN",
    priceUsd: 480,
    image: "img/musa-reef.jpg",
    name: { es: "Curso PADI Open Water (3 días)", en: "PADI Open Water Course (3 days)" },
    meta: { es: "3 días · 4 buceos en mar · Equipo incluido", en: "3 days · 4 ocean dives · Gear included" },
    desc: {
      es: "Licencia internacional de por vida hasta 18 metros con instrucción 100% privada y equipo Scubapro completo incluido.",
      en: "Lifetime international scuba certification to 60 ft with 100% private instruction and full Scubapro gear.",
    },
  },
];

const I18N = {
  es: {
    navDives: "Inmersiones",
    navStandards: "Bitácora operativa",
    navReviews: "Reseñas",
    navFaq: "FAQ",
    navBook: "Reservar",
    heroKicker: "MARINA ZONA HOTELERA KM 8.5 · CANCÚN",
    heroTitle: "Buceo en grupos pequeños por el Caribe y Cenotes",
    heroLead: "Salidas directas en lanchas bimotor hacia arrecifes de Cancún, Museo Subacuático (MUSA) y cavernas de Riviera Maya. Máximo 4 buzos por instructor PADI.",
    heroCta: "Reservar inmersión",
    heroExplore: "Explorar inmersiones",
    spec1L: "CERTIFICACIÓN",
    spec2L: "CUPO POR GUÍA",
    spec2V: "MÁX. 4 BUZOS",
    spec3L: "TIEMPO DE FONDO",
    expEyebrow: "PLIEGOS DE INMERSIÓN · TARIFAS DIRECTAS",
    expTitle: "Cuatro rutas según tu nivel y profundidad",
    selectPkg: "Apartar esta inmersión",
    whyEyebrow: "BITÁCORA OPERATIVA",
    whyTitle: "Estándares reales en muelle y bajo el agua",
    std1T: "Máximo 4 buzos certificados por guía",
    std1D: "Sin botes masivos. Los cursos Open Water y Discover Scuba se imparten en formato privado.",
    std2T: "Inmersiones de 50 a 60 minutos",
    std2D: "Ritmo relajado hasta 700 psi o límite de no-descompresión, con parada de seguridad supervisada.",
    std3T: "Equipo revisado, enjuague y armado",
    std3D: "Subimos y conectamos tu equipo a la lancha antes de que llegues al muelle.",
    std4T: "Oxígeno de emergencia y puerto seguro",
    std4D: "Lanchas bimotor, protocolo DAN a bordo y reembolso total si Capitanía cierra puerto.",
    revEyebrow: "BITÁCORA DE VIAJEROS",
    revTitle: "Opiniones verificadas en marina",
    rev1Text: "“Mi pareja nunca había buceado y en Discover Scuba se sintió tranquila desde la práctica en agua somera hasta ver tortugas en Manchones.”",
    rev2Text: "“Logística puntual hacia Cenote Dos Ojos. Entramos antes de los grupos turísticos y los haces de luz fueron espectaculares.”",
    rev3Text: "“Servicio de valet impecable y grupos de solo 3 buzos certificados. Cero prisas al salir del arrecife.”",
    faqEyebrow: "DUDAS FRECUENTES",
    faqTitle: "Antes de embarcar",
    faq1Q: "¿Necesito licencia previa para bucear en Cancún?",
    faq1A: "No. Con Discover Scuba recibes inducción teórica, práctica en agua tranquila y un buceo guiado hasta 12 metros en MUSA o arrecife somero.",
    faq2Q: "¿Qué debo llevar el día de la salida?",
    faq2A: "Traje de baño, camiseta UV o bloqueador biodegradable y tu credencial PADI/SSI digital si ya eres buzo certificado.",
    faq3Q: "¿Qué ocurre si hay mal clima o bandera roja?",
    faq3A: "Reprogramamos sin costo, cambiamos la salida a Cenotes en Riviera Maya o devolvemos el 100% de tu anticipo.",
    footerAddr: "Marina Zona Hotelera Km 8.5, Cancún, Q.R. · Salidas 08:30 y 13:00 h",
    backCatalog: "Catálogo de muestras",
    bookEyebrow: "COTIZADOR Y RESERVA DIRECTA",
    bookTitle: "Aparta tu salida por WhatsApp",
    lblPackage: "Paquete o curso",
    lblDate: "Fecha",
    lblDivers: "Buzos (1–6)",
    lblExtras: "Extras opcionales (por buzo)",
    optGear: "Renta de equipo completo Scubapro (+$15 USD)",
    optNitrox: "Tanques Nitrox Enriched Air (+$12 USD)",
    lblName: "Tu nombre",
    lblTotal: "Total estimado",
    lblPreview: "Mensaje listo para WhatsApp",
    btnSendWa: "Enviar solicitud por WhatsApp",
    btnCopy: "Copiar",
    demoNote: "Muestra comercial: al entregarse al negocio, este botón conecta con el WhatsApp oficial de su marina.",
  },
  en: {
    navDives: "Dive Routes",
    navStandards: "Operating Log",
    navReviews: "Reviews",
    navFaq: "FAQ",
    navBook: "Book Dive",
    heroKicker: "HOTEL ZONE MARINA KM 8.5 · CANCUN",
    heroTitle: "Small-Group Reef & Cenote Diving in Cancun",
    heroLead: "Direct departures on twin-engine boats to Cancun reefs, MUSA Underwater Museum, and Riviera Maya caverns. Max 4 divers per PADI instructor.",
    heroCta: "Book a dive",
    heroExplore: "Explore dive routes",
    spec1L: "CERTIFICATION",
    spec2L: "MAX PER GUIDE",
    spec2V: "4 DIVERS MAX",
    spec3L: "BOTTOM TIME",
    expEyebrow: "DIVE ROUTES · DIRECT RATES",
    expTitle: "Four expeditions by level and depth",
    selectPkg: "Reserve this dive",
    whyEyebrow: "OPERATING LOG",
    whyTitle: "Real standards at the dock and underwater",
    std1T: "Max 4 certified divers per guide",
    std1D: "No crowded boats. Open Water and Discover Scuba courses are run 100% privately.",
    std2T: "Relaxed 50 to 60 minute dives",
    std2D: "Unhurried pace to 700 psi or NDL with a supervised safety stop.",
    std3T: "Serviced gear, rinse & boat setup",
    std3D: "We rinse, store, and set up your scuba unit on the boat before you arrive.",
    std4T: "Emergency O2 & weather protection",
    std4D: "Twin-engine dive boats, DAN protocols onboard, and full refund if port closes.",
    revEyebrow: "DIVER LOGBOOK",
    revTitle: "Verified marina reviews",
    rev1Text: "“My partner had never dived before and felt completely safe from shallow-water skills to swimming beside sea turtles at Manchones.”",
    rev2Text: "“Punctual logistics to Cenote Dos Ojos. We arrived ahead of large tour buses and the light beams were unforgettable.”",
    rev3Text: "“Spotless valet service and a small group of just 3 certified divers. Zero rush underwater.”",
    faqEyebrow: "FREQUENTLY ASKED QUESTIONS",
    faqTitle: "Before stepping aboard",
    faq1Q: "Do I need a scuba license to dive in Cancun?",
    faq1A: "No. Discover Scuba includes a short briefing, shallow-water skills, and a guided ocean dive to 40 ft (12 m) at MUSA or shallow reef.",
    faq2Q: "What should I bring on dive day?",
    faq2A: "Swimwear, a UV rashguard or reef-safe sunscreen, and your digital PADI/SSI card if certified.",
    faq3Q: "What happens if weather closes the port?",
    faq3A: "Free rescheduling, switching to freshwater Cenotes in Riviera Maya, or a 100% deposit refund.",
    footerAddr: "Hotel Zone Marina Km 8.5, Cancun, Mexico · Departures 08:30 & 13:00",
    backCatalog: "Sample catalog",
    bookEyebrow: "LIVE QUOTE & DIRECT BOOKING",
    bookTitle: "Reserve your dive via WhatsApp",
    lblPackage: "Package or course",
    lblDate: "Date",
    lblDivers: "Divers (1–6)",
    lblExtras: "Optional add-ons (per diver)",
    optGear: "Full Scubapro gear rental (+$15 USD)",
    optNitrox: "Nitrox Enriched Air tanks (+$12 USD)",
    lblName: "Your name",
    lblTotal: "Estimated total",
    lblPreview: "Ready-to-send WhatsApp message",
    btnSendWa: "Send request on WhatsApp",
    btnCopy: "Copy",
    demoNote: "Commercial showcase: when delivered to a dive shop, this button links straight to their official WhatsApp.",
  },
};

let currentLang = "es";
let selectedPkgId = "certified2tank";

const spreadsContainer = document.getElementById("spreadsContainer");
const drawer = document.getElementById("bookingDrawer");
const pkgSelect = document.getElementById("pkgSelect");
const diveDate = document.getElementById("diveDate");
const diversCount = document.getElementById("diversCount");
const extraGear = document.getElementById("extraGear");
const extraNitrox = document.getElementById("extraNitrox");
const guestName = document.getElementById("guestName");
const totalUsdEl = document.getElementById("totalUsd");
const totalMxnEl = document.getElementById("totalMxn");
const waPreview = document.getElementById("waPreview");
const btnBookWa = document.getElementById("btnBookWa");
const copyFeedback = document.getElementById("copyFeedback");

function openBookingDrawer(pkgId) {
  if (pkgId) {
    selectedPkgId = pkgId;
    pkgSelect.value = pkgId;
    updateBookingQuote();
  }
  drawer.showModal();
}

function renderSpreads() {
  spreadsContainer.innerHTML = PACKAGES.map((pkg, idx) => `
    <article class="dive-spread ${idx % 2 === 1 ? "is-reversed" : ""}">
      <div class="spread-media">
        <img src="${pkg.image}" alt="${pkg.name[currentLang]}">
      </div>
      <div class="spread-body">
        <div class="spread-top">
          <span>${pkg.code}</span>
          <span class="spread-price">$${pkg.priceUsd} USD</span>
        </div>
        <h3>${pkg.name[currentLang]}</h3>
        <p class="spread-desc">${pkg.desc[currentLang]}</p>
        <div class="spread-facts">
          <span><i class="ph ph-clock" aria-hidden="true"></i> ${pkg.meta[currentLang]}</span>
        </div>
        <div>
          <button type="button" class="btn btn-coral open-pkg-drawer" data-pkg="${pkg.id}">
            ${I18N[currentLang].selectPkg}
            <i class="ph ph-arrow-right" aria-hidden="true"></i>
          </button>
        </div>
      </div>
    </article>
  `).join("");

  spreadsContainer.querySelectorAll(".open-pkg-drawer").forEach((btn) => {
    btn.addEventListener("click", () => openBookingDrawer(btn.dataset.pkg));
  });
}

function populateSelect() {
  pkgSelect.innerHTML = PACKAGES.map(
    (pkg) => `<option value="${pkg.id}">${pkg.name[currentLang]} — $${pkg.priceUsd} USD</option>`
  ).join("");
  pkgSelect.value = selectedPkgId;
}

function updateBookingQuote() {
  selectedPkgId = pkgSelect.value || "certified2tank";
  const pkg = PACKAGES.find((p) => p.id === selectedPkgId) || PACKAGES[1];
  const divers = Math.min(6, Math.max(1, Number(diversCount.value) || 1));
  const addPerDiver = (extraGear.checked ? 15 : 0) + (extraNitrox.checked ? 12 : 0);
  const totalUsd = (pkg.priceUsd + addPerDiver) * divers;
  const totalMxn = totalUsd * 20;

  totalUsdEl.textContent = `$${totalUsd} USD`;
  totalMxnEl.textContent = `≈ $${totalMxn.toLocaleString("es-MX")} MXN`;

  const name = guestName.value.trim() || (currentLang === "es" ? "Visitante" : "Guest");
  const dateStr = diveDate.value || "Por confirmar";
  const extras = [
    extraGear.checked ? (currentLang === "es" ? "Equipo Scubapro" : "Scubapro gear") : null,
    extraNitrox.checked ? "Nitrox" : null,
  ].filter(Boolean);

  const msg =
    currentLang === "es"
      ? `Hola, soy ${name}. Quiero apartar "${pkg.name.es}" para ${divers} buzo(s) el ${dateStr}.${extras.length ? ` Extras: ${extras.join(", ")}.` : ""} Estimado en sitio: $${totalUsd} USD.`
      : `Hi! I'm ${name}. I'd like to reserve "${pkg.name.en}" for ${divers} diver(s) on ${dateStr}.${extras.length ? ` Add-ons: ${extras.join(", ")}.` : ""} Estimate: $${totalUsd} USD.`;

  waPreview.value = msg;
  btnBookWa.href = `https://wa.me/?text=${encodeURIComponent(msg)}`;
}

function applyLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;
  document.getElementById("langLabel").textContent = lang === "es" ? "ES / EN" : "EN / ES";
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (I18N[lang][key]) el.textContent = I18N[lang][key];
  });
  renderSpreads();
  populateSelect();
  updateBookingQuote();
}

document.addEventListener("DOMContentLoaded", () => {
  const tomorrow = new Date(Date.now() + 86400000);
  diveDate.value = tomorrow.toISOString().slice(0, 10);
  applyLanguage("es");

  document.getElementById("langToggle").addEventListener("click", () => {
    applyLanguage(currentLang === "es" ? "en" : "es");
  });

  ["btnOpenDrawer", "btnHeroBook", "btnFooterBook"].forEach((id) => {
    document.getElementById(id)?.addEventListener("click", () => openBookingDrawer());
  });
  document.getElementById("btnCloseDrawer").addEventListener("click", () => drawer.close());
  drawer.addEventListener("click", (ev) => {
    if (ev.target === drawer) drawer.close();
  });

  [pkgSelect, diveDate, diversCount, extraGear, extraNitrox, guestName].forEach((el) => {
    el.addEventListener("input", updateBookingQuote);
    el.addEventListener("change", updateBookingQuote);
  });

  document.getElementById("btnCopyWa").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(waPreview.value);
      copyFeedback.textContent = currentLang === "es" ? "Mensaje copiado." : "Message copied.";
    } catch {
      copyFeedback.textContent = currentLang === "es" ? "Usa Ctrl+C para copiar." : "Press Ctrl+C to copy.";
    }
  });

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduceMotion && window.Lenis) {
    const lenis = new Lenis({ duration: 1.05, smoothWheel: true });
    if (window.gsap && window.ScrollTrigger) {
      lenis.on("scroll", ScrollTrigger.update);
    }
    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
  }

  if (!reduceMotion && window.gsap) {
    gsap.from(".hero-copy > *, .hero-media", {
      y: 16,
      opacity: 0,
      duration: 0.55,
      stagger: 0.06,
      ease: "power2.out",
      clearProps: "all",
    });

    if (window.ScrollTrigger) {
      gsap.registerPlugin(ScrollTrigger);
      const depthFill = document.getElementById("depthFill");
      const depthReadout = document.getElementById("depthReadout");
      ScrollTrigger.create({
        trigger: document.body,
        start: "top top",
        end: "bottom bottom",
        onUpdate: (self) => {
          const p = Math.round(self.progress * 100);
          const meters = Math.round(self.progress * 25);
          if (depthFill) depthFill.style.height = `${p}%`;
          if (depthReadout) depthReadout.textContent = meters === 0 ? "0m" : `-${meters}m`;
        },
      });
    }
  }
});
