const PACKAGES = [
  {
    id: "discover",
    priceUsd: 125,
    image: "img/musa-reef.jpg",
    badge: { es: "Sin certificación", en: "No certification needed" },
    name: { es: "Discover Scuba (Principiantes)", en: "Discover Scuba (Beginners)" },
    meta: { es: "3.5 horas · Prof. máx. 12 m · MUSA o Arrecife", en: "3.5 hours · Max 40 ft · MUSA or Reef" },
    desc: {
      es: "Clase teórica breve, práctica en aguas tranquilas y 1 inmersión supervisada junto a tu instructor PADI.",
      en: "Short theory briefing, shallow water practice, and 1 guided ocean dive with your PADI instructor.",
    },
  },
  {
    id: "certified2tank",
    priceUsd: 110,
    image: "img/hero-reef.jpg",
    badge: { es: "Más reservado", en: "Most popular" },
    name: { es: "Buceo Certificado 2 Tanques", en: "2-Tank Certified Reef & MUSA" },
    meta: { es: "4 horas · 2 sitios distintos · Cancún / Manchones", en: "4 hours · 2 dive sites · Cancun / Manchones" },
    desc: {
      es: "Dos inmersiones de hasta 60 minutos en arrecifes de coral y Museo Subacuático en grupos de máximo 4 buzos.",
      en: "Two relaxed 60-minute dives at Cancun reefs and the Underwater Museum in groups of max 4 divers.",
    },
  },
  {
    id: "cenote",
    priceUsd: 215,
    image: "img/cenote-dive.jpg",
    badge: { es: "Riviera Maya", en: "Riviera Maya" },
    name: { es: "Cenotes Cavern Dive (Dos Ojos)", en: "Cenotes Cavern Dive (Dos Ojos)" },
    meta: { es: "Día completo · 2 tanques · Transporte incluido", en: "Full day · 2 tanks · Round-trip transport" },
    desc: {
      es: "Explora cavernas de agua dulce con visibilidad de 50 metros, estalactitas y haces de luz natural con guía certificado.",
      en: "Dive crystal-clear freshwater caverns with 150 ft visibility, stalactites, and dramatic light beams.",
    },
  },
  {
    id: "openwater",
    priceUsd: 480,
    image: "img/musa-reef.jpg",
    badge: { es: "Certificación internacional", en: "Lifetime license" },
    name: { es: "Curso PADI Open Water (3 días)", en: "PADI Open Water Course (3 days)" },
    meta: { es: "3 días · 4 inmersiones en mar · Equipo completo", en: "3 days · 4 ocean dives · Full gear included" },
    desc: {
      es: "Obtén tu licencia internacional PADI hasta 18 metros con instrucción 100% privada y equipo completo incluido.",
      en: "Earn your lifetime PADI certification to 60 ft with private instruction and full scuba gear included.",
    },
  },
];

const I18N = {
  es: {
    topLocation: "Marina Zona Hotelera Km 8.5 · Cancún, Q.R.",
    topHours: "Salidas diarias · 07:30 – 18:00",
    brandTag: "PADI 5-STAR DIVE CENTER",
    navExperiences: "Experiencias",
    navWhy: "Por qué elegirnos",
    navReviews: "Reseñas",
    navFaq: "FAQ",
    navBook: "Reservar salida",
    heroKicker: "PADI 5-STAR · GRUPOS MÁX. 4 BUZOS · 4.9★ EN RESEÑAS",
    heroTitle: "Bucea los arrecifes de Cancún, MUSA y Cenotes con guías certificados",
    heroLead: "Salidas directas desde nuestra marina en lanchas bimotor. Inmersiones sin prisas de hasta 60 minutos, equipo Scubapro y atención personalizada para principiantes y certificados.",
    heroPrimaryCta: "Reservar por WhatsApp",
    heroSecondaryCta: "Ver paquetes y precios",
    stat1Label: "Máximo por guía",
    stat1Val: "4 buzos",
    stat2Label: "Tiempo de fondo",
    stat2Val: "50–60 min",
    expEyebrow: "PAQUETES Y SALIDAS DIARIAS",
    expTitle: "Elige tu inmersión en el Caribe Mexicano",
    expSub: "Tarifas transparentes en USD con tanques, lastre, agua purificada, fruta fresca y guía bilingüe incluidos.",
    selectPkg: "Seleccionar este paquete",
    bookEyebrow: "COTIZADOR Y RESERVA DIRECTA",
    bookTitle: "Calcula tu salida y aparta cupo por WhatsApp",
    bookLead: "Selecciona el tour, fecha y número de buzos. Confirmamos disponibilidad en el muelle en menos de 15 minutos, sin intermediarios ni comisiones ocultas.",
    inc1: "Cancelación sin costo por mal clima o puerto cerrado",
    inc2: "Servicio de valet: lavamos, armamos y subimos tu equipo a bordo",
    inc3: "Fruta de temporada, hidratación, toallas y cortavientos en lancha",
    demoNote: "Sitio de demostración comercial: al entregarse a tu escuela, el botón conecta directo con el WhatsApp oficial de tu marina.",
    lblPackage: "Paquete o curso",
    lblDate: "Fecha deseada",
    lblDivers: "Buzos (1–6)",
    lblExtras: "Extras opcionales (por buzo)",
    optGear: "Renta de equipo completo Scubapro (+$15 USD)",
    optNitrox: "Tanques Nitrox Enriched Air (+$12 USD)",
    lblName: "Tu nombre",
    lblTotal: "Total estimado",
    lblPreview: "Mensaje listo para WhatsApp",
    btnSendWa: "Enviar solicitud por WhatsApp",
    btnCopy: "Copiar mensaje",
    whyEyebrow: "ESTÁNDAR OPERATIVO",
    whyTitle: "Por qué buzos certificados y principiantes repiten con nosotros",
    std1T: "Máximo 4 buzos por instructor",
    std1D: "Sin aglomeraciones bajo el agua. Los cursos de certificación son 100% privados para avanzar a tu ritmo.",
    std2T: "Inmersiones largas y seguras",
    std2D: "Aprovechamos hasta 60 minutos o 700 psi según consumo, con parada de seguridad supervisada.",
    std3T: "Lanchas bimotor en marina privada",
    std3D: "Traslados rápidos a MUSA, Manchones y arrecifes profundos sin largas caminatas con equipo pesado.",
    std4T: "Equipo Scubapro & Valet",
    std4D: "Reguladores revisados periódicamente, trajes limpios y servicio completo de enjuague y resguardo.",
    std5T: "Confort real a bordo",
    std5D: "Fruta fresca, agua purificada, isotónicos, toallas y sombra en cubierta entre cada inmersión.",
    std6T: "100% AWARE & Miembro DAN",
    std6D: "Protocolos de seguridad con oxígeno de emergencia a bordo y respeto estricto al Parque Marino.",
    revEyebrow: "EXPERIENCIAS REALES",
    revTitle: "Lo que dicen nuestros viajeros",
    rev1Text: "“Mi pareja nunca había buceado y en Discover Scuba se sintió segura desde la práctica en alberca hasta ver tortugas en Manchones.”",
    rev2Text: "“Excelente logística hacia Cenote Dos Ojos. Llegamos temprano antes de los grupos grandes y las fotos bajo los rayos de luz fueron increíbles.”",
    rev3Text: "“Llevo años buceando en el Caribe y el servicio de valet con grupos de solo 3 personas marcó la diferencia. Cero prisas.”",
    faqEyebrow: "PREGUNTAS FRECUENTES",
    faqTitle: "Antes de subir al bote",
    faq1Q: "¿Necesito certificación previa para hacer mi primer buceo?",
    faq1A: "No. Con el programa Discover Scuba Diving recibes teoría breve, práctica en agua confinada y un buceo guiado en arrecife somero o MUSA hasta 12 metros (40 ft).",
    faq2Q: "¿Qué debo llevar el día de la salida?",
    faq2A: "Traje de baño, toalla adicional si gustas, bloqueador biodegradable (o camiseta UV) y tu tarjeta de certificación PADI/SSI si eres buzo certificado.",
    faq3Q: "¿Qué pasa si Capitanía cierra el puerto por viento?",
    faq3A: "Reprogramamos tu salida para el siguiente día disponible o reembolsamos el 100% de tu anticipo sin penalización. También podemos cambiar a buceo en Cenotes.",
    footerAddr: "Marina Zona Hotelera Km 8.5, Cancún, Quintana Roo · Salidas 08:30 y 13:00 h",
  },
  en: {
    topLocation: "Hotel Zone Marina Km 8.5 · Cancun, Mexico",
    topHours: "Daily boat departures · 07:30 – 18:00",
    brandTag: "PADI 5-STAR DIVE CENTER",
    navExperiences: "Dive Packages",
    navWhy: "Why Choose Us",
    navReviews: "Reviews",
    navFaq: "FAQ",
    navBook: "Book a Dive",
    heroKicker: "PADI 5-STAR · MAX 4 DIVERS PER GUIDE · 4.9★ RATED",
    heroTitle: "Dive Cancun Reefs, MUSA & Cenotes with Certified PADI Pros",
    heroLead: "Direct departures from our private marina on twin-engine dive boats. Relaxed 60-minute dives, full Scubapro rental valet, and small-group attention.",
    heroPrimaryCta: "Book via WhatsApp",
    heroSecondaryCta: "Explore packages & rates",
    stat1Label: "Max per guide",
    stat1Val: "4 divers",
    stat2Label: "Bottom time",
    stat2Val: "50–60 min",
    expEyebrow: "PACKAGES & DAILY CHARTERS",
    expTitle: "Choose your underwater experience in Cancun",
    expSub: "Transparent USD rates including tanks, weights, purified water, fresh fruit, and bilingual PADI guide.",
    selectPkg: "Select this package",
    bookEyebrow: "LIVE QUOTE & DIRECT BOOKING",
    bookTitle: "Estimate your trip and reserve via WhatsApp",
    bookLead: "Choose your dive package, date, and number of divers. We confirm dock availability in under 15 minutes with zero middleman fees.",
    inc1: "Free rescheduling or full refund if port closes due to weather",
    inc2: "Full gear valet: we rinse, store, and set up your gear on board",
    inc3: "Fresh seasonal fruit, hydration, towels, and boat jackets included",
    demoNote: "Commercial showcase site: when delivered to your dive shop, the button connects directly to your official WhatsApp.",
    lblPackage: "Package or course",
    lblDate: "Preferred date",
    lblDivers: "Divers (1–6)",
    lblExtras: "Optional add-ons (per diver)",
    optGear: "Full Scubapro gear rental (+$15 USD)",
    optNitrox: "Nitrox Enriched Air tanks (+$12 USD)",
    lblName: "Your name",
    lblTotal: "Estimated total",
    lblPreview: "Ready-to-send WhatsApp message",
    btnSendWa: "Send booking request on WhatsApp",
    btnCopy: "Copy message",
    whyEyebrow: "OPERATING STANDARD",
    whyTitle: "Why certified divers and first-timers come back to us",
    std1T: "Max 4 divers per PADI pro",
    std1D: "No crowded cattle boats. All PADI certification courses are 100% private at your own pace.",
    std2T: "Longer, unhurried dives",
    std2D: "Up to 60 minutes or 700 psi bottom time with supervised safety stops.",
    std3T: "Twin-engine boats at private marina",
    std3D: "Fast transfers to MUSA, Manchones, and outer reefs without hauling heavy gear.",
    std4T: "Scubapro Gear & Valet",
    std4D: "Regularly serviced regulators, clean wetsuits, and full rinse and storage service.",
    std5T: "Onboard comfort included",
    std5D: "Fresh fruit, purified water, sports drinks, towels, and shaded deck between dives.",
    std6T: "100% AWARE & DAN Member",
    std6D: "Emergency oxygen protocols onboard and strict marine park conservation standards.",
    revEyebrow: "TRAVELER REVIEWS",
    revTitle: "What our divers say",
    rev1Text: "“My partner had never dived before and felt completely safe from the pool briefing to seeing sea turtles at Manchones Reef.”",
    rev2Text: "“Seamless logistics to Cenote Dos Ojos. We arrived early ahead of big tour buses and the light beams were unforgettable.”",
    rev3Text: "“After years diving the Caribbean, the gear valet service and small 3-diver group really set this shop apart.”",
    faqEyebrow: "FREQUENTLY ASKED QUESTIONS",
    faqTitle: "Before stepping on the boat",
    faq1Q: "Do I need a certification for my first ocean dive?",
    faq1A: "No. Discover Scuba Diving includes a short briefing, shallow-water skills, and a guided ocean dive at MUSA or shallow reef up to 40 ft (12 m).",
    faq2Q: "What should I bring on dive day?",
    faq2A: "Swimwear, an extra towel if desired, reef-safe sunscreen or UV rashguard, and your PADI/SSI certification card if certified.",
    faq3Q: "What happens if the Harbor Master closes the port?",
    faq3A: "We reschedule for your next available morning or refund 100% of your deposit, or switch your trip to freshwater Cenote diving.",
    footerAddr: "Hotel Zone Marina Km 8.5, Cancun, Mexico · Departures 08:30 & 13:00",
  },
};

let currentLang = "es";
let selectedPkgId = "certified2tank";

const packagesGrid = document.getElementById("packagesGrid");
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
const btnCopyWa = document.getElementById("btnCopyWa");
const copyFeedback = document.getElementById("copyFeedback");

function initDefaultDate() {
  const tomorrow = new Date(Date.now() + 86400000);
  diveDate.value = tomorrow.toISOString().slice(0, 10);
}

function renderPackages() {
  packagesGrid.innerHTML = PACKAGES.map((pkg) => `
    <article class="pkg-card">
      <div class="pkg-media">
        <img src="${pkg.image}" alt="${pkg.name[currentLang]}">
        <span class="pkg-badge">${pkg.badge[currentLang]}</span>
      </div>
      <div class="pkg-body">
        <div>
          <div class="pkg-top">
            <h3>${pkg.name[currentLang]}</h3>
            <span class="pkg-price">$${pkg.priceUsd} USD</span>
          </div>
          <div class="pkg-meta">${pkg.meta[currentLang]}</div>
          <p class="pkg-desc">${pkg.desc[currentLang]}</p>
        </div>
        <button type="button" class="btn btn-navy select-pkg-btn" data-pkg="${pkg.id}">
          ${I18N[currentLang].selectPkg}
        </button>
      </div>
    </article>
  `).join("");

  packagesGrid.querySelectorAll(".select-pkg-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      selectedPkgId = btn.dataset.pkg;
      pkgSelect.value = selectedPkgId;
      updateBookingQuote();
      document.getElementById("reservar").scrollIntoView({ behavior: "smooth" });
    });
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
    extraGear.checked ? (currentLang === "es" ? "Renta de equipo Scubapro" : "Full Scubapro gear rental") : null,
    extraNitrox.checked ? "Nitrox" : null,
  ].filter(Boolean);

  const msg =
    currentLang === "es"
      ? `Hola, soy ${name}. Me interesa reservar "${pkg.name.es}" para ${divers} buzo(s) el ${dateStr}.${extras.length ? ` Extras: ${extras.join(", ")}.` : ""} Total estimado en sitio: $${totalUsd} USD.`
      : `Hi! I'm ${name}. I'd like to book "${pkg.name.en}" for ${divers} diver(s) on ${dateStr}.${extras.length ? ` Add-ons: ${extras.join(", ")}.` : ""} Website estimate: $${totalUsd} USD.`;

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
  renderPackages();
  populateSelect();
  updateBookingQuote();
}

document.getElementById("langToggle").addEventListener("click", () => {
  applyLanguage(currentLang === "es" ? "en" : "es");
});

[pkgSelect, diveDate, diversCount, extraGear, extraNitrox, guestName].forEach((el) => {
  el.addEventListener("input", updateBookingQuote);
  el.addEventListener("change", updateBookingQuote);
});

btnCopyWa.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(waPreview.value);
    copyFeedback.textContent = currentLang === "es" ? "Mensaje copiado al portapapeles." : "Message copied to clipboard.";
  } catch {
    copyFeedback.textContent = currentLang === "es" ? "Selecciona el texto y usa Ctrl+C." : "Select the text and press Ctrl+C.";
  }
});

initDefaultDate();
applyLanguage("es");
