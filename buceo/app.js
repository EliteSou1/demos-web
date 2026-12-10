const WHATSAPP_PHONE = "529985330030"; // shortcut: demo placeholder without client number; set 52998... on client handoff

const EXPERIENCES = [
  {
    id: "musa",
    category: "beginner",
    minCert: "none",
    priceUsd: 125,
    image: "img/musa-sculptures.jpg",
    title: {
      es: "MUSA Museo Subacuático para Principiantes",
      en: "MUSA Underwater Museum for Beginners",
    },
    level: { es: "Sin certificación previa", en: "No certification needed" },
    duration: { es: "3.5 horas con práctica en alberca", en: "3.5 hours with pool lesson" },
    desc: {
      es: "Ideal para tu primer buceo: clase breve, respiración en agua poco profunda y recorrido guiado entre esculturas de coral vivo.",
      en: "Designed for first-timers: clear safety briefing, shallow-water skills, and a guided reef dive over coral-covered sculptures.",
    },
    includes: {
      es: "Incluye instructor PADI, alberca, equipo completo, tanque y fruta.",
      en: "Includes PADI instructor, pool training, full scuba gear, tank, and fruit.",
    },
  },
  {
    id: "snorkel",
    category: "beginner",
    minCert: "none",
    priceUsd: 75,
    image: "img/musa-reef.jpg",
    title: {
      es: "Tour de Snorkel en Arrecife y Tortugas",
      en: "Reef & Sea Turtle Snorkel Tour",
    },
    level: { es: "Toda la familia", en: "All ages & swimmers" },
    duration: { es: "2.5 horas desde marina", en: "2.5 hours from marina" },
    desc: {
      es: "Navegación corta hacia aguas claras de Cancún para nadar en superficie junto a tortugas verdes y bancos de peces tropicales.",
      en: "Short boat ride to calm Cancun reef waters to snorkel beside green sea turtles and schools of colorful reef fish.",
    },
    includes: {
      es: "Incluye guía, visor, tubo nuevo, aletas, chaleco y bebidas.",
      en: "Includes guide, mask, new snorkel, fins, life vest, and cold drinks.",
    },
  },
  {
    id: "manchones",
    category: "certified",
    minCert: "ow",
    priceUsd: 110,
    image: "img/hero-reef.jpg",
    title: {
      es: "Arrecife Manchones (2 Tanques)",
      en: "Manchones Reef (2 Tanks)",
    },
    level: { es: "Open Water o superior", en: "Open Water or higher" },
    duration: { es: "4 horas (salida 08:30 h)", en: "4 hours (08:30 departure)" },
    desc: {
      es: "Dos inmersiones tranquilas de hasta 60 minutos en arrecifes someros con tortugas, rayas látigo y jardines de coral entre Cancún e Isla Mujeres.",
      en: "Two relaxed 60-minute dives exploring shallow Cancun and Isla Mujeres coral reefs with turtles and stingrays.",
    },
    includes: {
      es: "Incluye 2 tanques, lastre, guía PADI (máx. 4 buzos) y servicio valet.",
      en: "Includes 2 tanks, weights, PADI guide (max 4 divers), and boat valet.",
    },
  },
  {
    id: "cenote",
    category: "certified",
    minCert: "ow",
    priceUsd: 215,
    image: "img/cenote-dive.jpg",
    title: {
      es: "Cenote Dos Ojos (2 Tanques)",
      en: "Cenote Dos Ojos (2 Tanks)",
    },
    level: { es: "Open Water o superior", en: "Open Water or higher" },
    duration: { es: "6.5 horas día completo", en: "6.5 hours full day" },
    desc: {
      es: "Cavernas de agua dulce con 50 metros de visibilidad, haces de sol naturales y estalactitas milenarias guiado por línea permanente.",
      en: "Freshwater caverns with 150+ ft visibility, sunbeams, and limestone formations guided along a permanent line.",
    },
    includes: {
      es: "Incluye transporte redondo desde Cancún, entradas, linternas y almuerzo.",
      en: "Includes round-trip Cancun transfer, park fees, dive lights, and lunch.",
    },
  },
  {
    id: "palancar",
    category: "certified",
    minCert: "adv",
    priceUsd: 225,
    image: "img/palancar-wall.jpg",
    title: {
      es: "Pared Palancar en Cozumel",
      en: "Palancar Wall in Cozumel",
    },
    level: { es: "Avanzado o +20 inmersiones", en: "Advanced or 20+ dives" },
    duration: { es: "Día completo Cancún-Cozumel", en: "Full day Cancun-Cozumel" },
    desc: {
      es: "Buceo en corriente a lo largo de cañones y paredes verticales del Parque Marino con esponjas gigantes y paso frecuente de rayas águila.",
      en: "Drift diving along Cozumel Marine Park vertical walls and swim-throughs with giant sponges and eagle rays.",
    },
    includes: {
      es: "Incluye boletos de ferry, lancha local, 2 tanques, guía y box lunch.",
      en: "Includes ferry tickets, local boat, 2 tanks, guide, and box lunch.",
    },
  },
  {
    id: "openwater",
    category: "courses",
    minCert: "none",
    priceUsd: 460,
    image: "img/pool-training.jpg",
    title: {
      es: "Curso PADI Open Water Diver",
      en: "PADI Open Water Diver Course",
    },
    level: { es: "Sin experiencia previa", en: "No prior experience" },
    duration: { es: "3 días con 4 buceos en mar", en: "3 days with 4 ocean dives" },
    desc: {
      es: "Obtén tu certificación internacional válida de por vida hasta 18 metros: eLearning a tu ritmo, sesiones en alberca y 4 inmersiones en arrecife.",
      en: "Earn your lifelong international certification down to 60 ft with flexible eLearning, pool sessions, and 4 reef dives.",
    },
    includes: {
      es: "Incluye manual digital PADI, certificación oficial, alberca, lancha y equipo.",
      en: "Includes PADI eLearning, official certification fee, pool, boat, and full gear.",
    },
  },
  {
    id: "pack3",
    category: "packages",
    minCert: "ow",
    priceUsd: 465,
    image: "img/dive-boat-marina.jpg",
    title: {
      es: "Paquete 3 Días Caribe (Arrecife, Cenote y Cozumel)",
      en: "3-Day Caribbean Dive Package (Reef, Cenote & Cozumel)",
    },
    level: { es: "Buzos certificados", en: "Certified divers" },
    duration: { es: "6 inmersiones en 3 días", en: "6 dives across 3 days" },
    desc: {
      es: "Ahorra armando tus vacaciones completas: 2 tanques en Manchones, expedición a Cenote Dos Ojos y día completo en Cozumel.",
      en: "Bundle your full dive week and save: 2 tanks at Manchones Reef, Cenote Dos Ojos, and full-day Cozumel drift diving.",
    },
    includes: {
      es: "Incluye 6 tanques, traslados a cenote y ferry a Cozumel.",
      en: "Includes 6 tanks, cenote round-trip transfer, and Cozumel ferry.",
    },
  },
];

const I18N = {
  es: {
    skip: "Saltar al contenido",
    navExperiences: "Experiencias",
    navTeam: "Equipo y seguridad",
    navLocation: "Ubicación",
    navFaq: "Preguntas",
    navBook: "Reservar",
    heroKicker: "PADI 5-Star Dive Center en Cancún",
    heroTitle: "Bucea en Cancún sin prisas ni grupos saturados",
    heroLead: "Salimos de Marina Zona Hotelera Km 8.5 con máximo 4 buzos por instructor, equipo Scubapro incluido y salidas diarias a MUSA, cenotes y Cozumel.",
    ctaBeginner: "Nunca he buceado",
    ctaCertified: "Ya estoy certificado",
    trust1: "Grupos pequeños con guía certificado",
    trust2: "Equipo Scubapro incluido",
    trust3: "Reembolso 100% por clima",
    catTitle: "Elige tu salida o curso",
    catSub: "Tarifas directas de marina sin comisiones de agencias ni cobros sorpresa en muelle.",
    fAll: "Todas",
    fBeginner: "Sin experiencia",
    fCertified: "Certificados",
    fCourses: "Cursos PADI",
    fPackages: "Paquetes",
    featuredBadge: "Recomendado",
    bookSpot: "Apartar lugar",
    story1Title: "Instructores con nombre y apellido, no lanchas saturadas",
    story1P1: "Mientras otras agencias mezclan a 14 turistas en un solo bote, nosotros armamos tu equipo Scubapro antes de que llegues y salimos en grupos de máximo 4 personas por nivel.",
    story1P2: "Nuestro capitán y guías bilingües llevan oxígeno DAN a bordo, agua fría, fruta fresca y 60 minutos reales de fondo sin apresurarte.",
    story2Title: "Si es tu primera vez, empezamos en alberca tranquila",
    story2P1: "Para el programa Discover Scuba en MUSA dedicamos la mañana primero a explicar cómo respirar, compensar oídos y vaciar el visor en agua poco profunda hasta que te sientas cómodo.",
    story2P2: "Solo entramos al arrecife cuando tú das el visto bueno, acompañado siempre a distancia de brazo por tu instructor PADI.",
    prepTitle: "Briefing antes de entrar al agua",
    prepDesc: "Revisa equipo, señales y recorrido con el guía.",
    availabilityTitle: "Cupo por confirmar",
    availabilityDesc: "Envía fecha y número de buzos para validar la salida.",
    locTitle: "Punto de encuentro y transparencia en muelle",
    locAddress: "Marina Zona Hotelera Km 8.5, Cancún, Quintana Roo. Salidas diarias 08:30 y 13:00 h.",
    locMapBtn: "Abrir en Google Maps",
    locCallBtn: "Llamar a marina",
    incTitle: "Incluido en cada salida",
    inc1: "Instructor o divemaster PADI (máximo 4 buzos)",
    inc2: "Tanques llenos, lastre, agua embotellada y fruta",
    inc3: "Servicio valet: armamos y enjuagamos el equipo por ti",
    extTitle: "Cargos oficiales aclarados",
    ext1: "Brazalete Parque Marino CONANP ($15 USD en efectivo en muelle cuando aplica)",
    ext2: "Renta completa de equipo Scubapro ($15 USD/día) solo si no traes el tuyo",
    ext3: "5% de ahorro al confirmar directo por WhatsApp",
    faqTitle: "Preguntas antes de reservar",
    faq1Q: "¿Puedo bucear en MUSA sin tener certificación?",
    faq1A: "Sí. Con el programa Discover Scuba recibes clase teórica breve, práctica en agua tranquila y un buceo guiado hasta 9–12 metros de profundidad.",
    faq2Q: "¿Qué pasa si Capitanía cierra el puerto por viento?",
    faq2A: "Puedes reprogramar sin cargo, cambiar el día a Cenote Dos Ojos en agua dulce protegida o recibir el reembolso del 100% de tu apartado.",
    faq3Q: "¿Puedo tomar un vuelo el mismo día después de bucear?",
    faq3A: "Por seguridad descompresiva recomendamos esperar al menos 18 horas antes de volar tras hacer dos inmersiones. Te ayudamos a agendar tus primeros días de viaje.",
    faq4Q: "¿Cómo confirmo mi lugar sin pagar comisiones de agencias?",
    faq4A: "Elige tu salida o paquete, selecciona tu fecha en el botón Reservar y envía el resumen directo a nuestro WhatsApp de marina para verificar cupo al instante.",
    footerMeta: "Marina Zona Hotelera Km 8.5, Cancún, Q.R. | Abierto todos los días 08:00 – 18:00 h | Tel. 998 000 0000",
    backCatalog: "Catálogo de muestras",
    mobCall: "Llamar",
    mobBook: "Reservar salida",
    drTitle: "Apartar tu salida",
    drSub: "Tarifa directa de marina sin intermediarios.",
    drExp: "Experiencia o curso",
    drDate: "Fecha deseada",
    drDivers: "Personas",
    drExtras: "Opcionales",
    drGearT: "Renta equipo Scubapro",
    drGearS: "+$15 USD por persona",
    drNitroxS: "+$12 USD por persona",
    drPhotoT: "Fotos y video submarino",
    drPhotoS: "+$35 USD por grupo",
    drName: "Tu nombre",
    drHotel: "Hotel o zona (opcional)",
    drTotalLbl: "Total estimado",
    drDirectNote: "Reserva directa en marina: incluye confirmación inmediata y 5% de ahorro sobre agencias.",
    drWaBtn: "Confirmar por WhatsApp",
    drCopyBtn: "Copiar resumen",
    drDemoNote: "Muestra comercial personalizable con el WhatsApp oficial de tu centro de buceo.",
    emptyTitle: "No hay salidas disponibles en esta categoría hoy",
    emptyDesc: "Prueba ver todas nuestras salidas o escríbenos para armar una fecha privada.",
    emptyBtn: "Ver todas las experiencias",
    errTitle: "No pudimos cargar los horarios en este momento",
    errDesc: "Intenta recargar la lista o confírmanos tu fecha directamente por WhatsApp.",
    errBtn: "Reintentar",
  },
  en: {
    skip: "Skip to content",
    navExperiences: "Experiences",
    navTeam: "Team & safety",
    navLocation: "Location",
    navFaq: "FAQ",
    navBook: "Book dive",
    heroKicker: "PADI 5-Star Dive Center in Cancun",
    heroTitle: "Scuba dive Cancun without crowds or rushed boats",
    heroLead: "Departing Hotel Zone Marina Km 8.5 with max 4 divers per instructor, Scubapro gear included, and daily trips to MUSA, cenotes, and Cozumel.",
    ctaBeginner: "Never dived before",
    ctaCertified: "Already certified",
    trust1: "Small groups with certified guides",
    trust2: "Scubapro equipment included",
    trust3: "100% weather refund",
    catTitle: "Choose your dive trip or course",
    catSub: "Direct marina rates with zero OTA commissions and clear dock fee details upfront.",
    fAll: "All",
    fBeginner: "First-timers",
    fCertified: "Certified divers",
    fCourses: "PADI Courses",
    fPackages: "Packages",
    featuredBadge: "Popular pick",
    bookSpot: "Reserve spot",
    story1Title: "Instructors who know your name, never crowded cattle boats",
    story1P1: "While big tour desks pack 14 guests onto one boat, we set up your Scubapro unit before arrival and keep groups to 4 divers per guide matched by experience.",
    story1P2: "Our captain and bilingual guides carry DAN oxygen onboard, chilled water, fresh fruit, and unhurried 60-minute bottom times.",
    story2Title: "If it is your first time, we start in a calm resort pool",
    story2P1: "On our Discover Scuba morning at MUSA, you practice breathing, ear equalizing, and mask clearing in waist-deep clear water at your own pace.",
    story2P2: "We head out to the shallow reef only once you feel completely relaxed, staying within arm's reach of your PADI instructor.",
    prepTitle: "Briefing before entering the water",
    prepDesc: "Review gear, hand signals, and the route with your guide.",
    availabilityTitle: "Availability to confirm",
    availabilityDesc: "Send your date and group size to check the departure.",
    locTitle: "Marina meeting point & transparent pricing",
    locAddress: "Hotel Zone Marina Km 8.5, Cancun, Mexico. Daily departures 08:30 and 13:00.",
    locMapBtn: "Open in Google Maps",
    locCallBtn: "Call marina desk",
    incTitle: "Included on every boat trip",
    inc1: "PADI instructor or divemaster (max 4 divers)",
    inc2: "Full tanks, weights, bottled water, and fruit",
    inc3: "Boat valet: we assemble and rinse all gear for you",
    extTitle: "Official dock fees explained",
    ext1: "CONANP Marine Park bracelet ($15 USD cash at dock where applicable)",
    ext2: "Full Scubapro gear rental ($15 USD/day) only if you do not bring your own",
    ext3: "5% savings when confirming directly on WhatsApp",
    faqTitle: "Before stepping aboard",
    faq1Q: "Can I dive MUSA without a scuba certification?",
    faq1A: "Yes. Discover Scuba includes a concise briefing, shallow pool practice, and a guided reef dive up to 30–40 ft.",
    faq2Q: "What happens if wind closes the port?",
    faq2A: "You can reschedule free of charge, switch to sheltered freshwater dives at Cenote Dos Ojos, or receive a 100% refund.",
    faq3Q: "Can I fly home the same day after scuba diving?",
    faq3A: "For decompression safety we recommend waiting at least 18 hours before flying after two dives. Book early in your trip so you have full surface time.",
    faq4Q: "How do I lock in my spot with zero agency fees?",
    faq4A: "Pick your experience, choose your date inside Book dive, and send the pre-filled summary straight to our marina WhatsApp.",
    footerMeta: "Hotel Zone Marina Km 8.5, Cancun, Mexico | Open daily 08:00 – 18:00 | Tel. 998 000 0000",
    backCatalog: "Sample catalog",
    mobCall: "Call",
    mobBook: "Reserve spot",
    drTitle: "Reserve your dive",
    drSub: "Direct marina pricing with no agency markup.",
    drExp: "Experience or course",
    drDate: "Preferred date",
    drDivers: "Guests",
    drExtras: "Add-ons",
    drGearT: "Full Scubapro rental",
    drGearS: "+$15 USD per person",
    drNitroxS: "+$12 USD per person",
    drPhotoT: "Underwater photos & video",
    drPhotoS: "+$35 USD per group",
    drName: "Your name",
    drHotel: "Hotel or area (optional)",
    drTotalLbl: "Estimated total",
    drDirectNote: "Direct marina booking: instant confirmation and 5% savings over third-party agencies.",
    drWaBtn: "Confirm via WhatsApp",
    drCopyBtn: "Copy summary",
    drDemoNote: "Customizable commercial sample wired directly to your dive shop's official WhatsApp.",
    emptyTitle: "No departures available under this filter today",
    emptyDesc: "Try viewing all experiences or message us directly for custom private dates.",
    emptyBtn: "Show all experiences",
    errTitle: "Unable to load schedule right now",
    errDesc: "Retry loading the catalog or check open dates straight on WhatsApp.",
    errBtn: "Retry",
  },
};

let currentLang = "es";
let activeFilter = "all";
let selectedExpId = "musa";
let divers = 2;
let lastTriggerEl = null;

const catalogMount = document.getElementById("catalogMount");
const drawerBackdrop = document.getElementById("drawerBackdrop");
const bookingDrawer = document.getElementById("bookingDrawer");
const bkExp = document.getElementById("bkExp");
const bkNotice = document.getElementById("bkNotice");
const bkDate = document.getElementById("bkDate");
const bkVal = document.getElementById("bkVal");
const bkGear = document.getElementById("bkGear");
const bkNitrox = document.getElementById("bkNitrox");
const bkPhoto = document.getElementById("bkPhoto");
const bkName = document.getElementById("bkName");
const bkHotel = document.getElementById("bkHotel");
const bkFeedback = document.getElementById("bkFeedback");
const bkWaBtn = document.getElementById("bkWaBtn");

function getUrlState() {
  const param = new URLSearchParams(window.location.search).get("estado");
  return ["loading", "empty", "error"].includes(param) ? param : "ready";
}

function renderCatalog() {
  const t = I18N[currentLang];
  const state = getUrlState();

  if (state === "loading") {
    catalogMount.innerHTML = `
      <div class="skeleton-stack" aria-label="Cargando experiencias">
        <div class="skeleton-row"></div>
        <div class="skeleton-row"></div>
        <div class="skeleton-row"></div>
      </div>`;
    return;
  }

  if (state === "error") {
    catalogMount.innerHTML = `
      <div class="state-panel">
        <h3>${t.errTitle}</h3>
        <p>${t.errDesc}</p>
        <div class="state-actions">
          <button type="button" class="btn btn-coral" id="stateRetryBtn">${t.errBtn}</button>
          <a href="https://wa.me/${WHATSAPP_PHONE}" target="_blank" rel="noopener noreferrer" class="btn btn-outline">${t.drWaBtn}</a>
        </div>
      </div>`;
    document.getElementById("stateRetryBtn")?.addEventListener("click", () => {
      window.location.search = "";
    });
    return;
  }

  const items = activeFilter === "all"
    ? EXPERIENCES
    : EXPERIENCES.filter((e) => e.category === activeFilter);

  if (state === "empty" || items.length === 0) {
    catalogMount.innerHTML = `
      <div class="state-panel">
        <h3>${t.emptyTitle}</h3>
        <p>${t.emptyDesc}</p>
        <button type="button" class="btn btn-coral" id="stateResetBtn">${t.emptyBtn}</button>
      </div>`;
    document.getElementById("stateResetBtn")?.addEventListener("click", () => {
      if (state === "empty") {
        window.location.search = "";
      } else {
        setFilter("all");
      }
    });
    return;
  }

  const [lead, ...rest] = items;
  const mxnLead = (lead.priceUsd * 20).toLocaleString("es-MX");

  const leadHtml = `
    <article class="featured-exp">
      <div class="featured-media">
        <img src="${lead.image}" alt="${lead.title[currentLang]}" width="1344" height="756" loading="lazy" decoding="async">
      </div>
      <div class="featured-body">
        <div class="exp-meta-line">
          <span>${t.featuredBadge}</span>
          <span>${lead.level[currentLang]}</span>
          <span>${lead.duration[currentLang]}</span>
        </div>
        <h3>${lead.title[currentLang]}</h3>
        <p class="featured-desc">${lead.desc[currentLang]}</p>
        <p class="exp-includes">${lead.includes[currentLang]}</p>
        <div class="featured-foot">
          <div class="price-box">
            <strong>$${lead.priceUsd} USD</strong>
            <span>Aprox. $${mxnLead} MXN</span>
          </div>
          <button type="button" class="btn btn-coral" data-book-id="${lead.id}">${t.bookSpot}</button>
        </div>
      </div>
    </article>`;

  const rowsHtml = rest.length
    ? `<div class="exp-ledger">${rest.map((item) => {
        const mxn = (item.priceUsd * 20).toLocaleString("es-MX");
        return `
          <article class="exp-row">
            <img src="${item.image}" alt="${item.title[currentLang]}" class="exp-thumb" width="1344" height="756" loading="lazy" decoding="async">
            <div class="exp-info">
              <div class="exp-meta-line">
                <span>${item.level[currentLang]}</span>
                <span>${item.duration[currentLang]}</span>
              </div>
              <h3>${item.title[currentLang]}</h3>
              <p>${item.desc[currentLang]} ${item.includes[currentLang]}</p>
            </div>
            <div class="exp-action">
              <div class="price-box">
                <strong>$${item.priceUsd} USD</strong>
                <span>$${mxn} MXN</span>
              </div>
              <button type="button" class="btn btn-outline" data-book-id="${item.id}">${t.bookSpot}</button>
            </div>
          </article>`;
      }).join("")}</div>`
    : "";

  catalogMount.innerHTML = leadHtml + rowsHtml;

  catalogMount.querySelectorAll("[data-book-id]").forEach((btn) => {
    btn.addEventListener("click", (ev) => {
      openDrawer(btn.dataset.bookId, ev.currentTarget);
    });
  });
}

function setFilter(filterKey, scrollToSection = false) {
  activeFilter = filterKey;
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    const active = btn.dataset.filter === filterKey;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-selected", active ? "true" : "false");
  });
  renderCatalog();
  if (scrollToSection) {
    document.getElementById("experiencias").scrollIntoView({ behavior: "smooth" });
  }
}

function populateDrawerSelect() {
  bkExp.innerHTML = EXPERIENCES
    .map((e) => `<option value="${e.id}">${e.title[currentLang]} ($${e.priceUsd} USD)</option>`)
    .join("");
  bkExp.value = selectedExpId;
}

function updateCertNotice(exp) {
  if (exp.minCert === "adv") {
    bkNotice.textContent = currentLang === "es"
      ? "Requiere certificación Advanced Open Water o +20 inmersiones registradas."
      : "Requires Advanced Open Water certification or 20+ logged dives.";
  } else if (exp.minCert === "ow") {
    bkNotice.textContent = currentLang === "es"
      ? "Requiere credencial Open Water o equivalente (PADI, SSI, NAUI)."
      : "Requires Open Water certification or equivalent (PADI, SSI, NAUI).";
  } else {
    bkNotice.textContent = currentLang === "es"
      ? "Apto para principiantes: no requiere licencia previa."
      : "Beginner friendly: no prior scuba license required.";
  }
}

function buildWhatsAppMessage(totalUsd) {
  const exp = EXPERIENCES.find((e) => e.id === selectedExpId) || EXPERIENCES[0];
  const guest = bkName.value.trim() || (currentLang === "es" ? "Visitante" : "Guest");
  const hotel = bkHotel.value.trim();
  const extras = [
    bkGear.checked ? (currentLang === "es" ? "Equipo Scubapro" : "Scubapro rental") : null,
    bkNitrox.checked ? "Nitrox 32%" : null,
    bkPhoto.checked ? (currentLang === "es" ? "Fotos y video" : "Underwater photos & video") : null,
  ].filter(Boolean);

  if (currentLang === "es") {
    return (
      `Hola Arrecife Sur, soy ${guest}. Quiero apartar "${exp.title.es}" para ${divers} persona(s) el ${bkDate.value}.` +
      `${extras.length ? ` Extras: ${extras.join(", ")}.` : ""}` +
      `${hotel ? ` Hotel/Zona: ${hotel}.` : ""} Total estimado: $${totalUsd} USD.`
    );
  }
  return (
    `Hi Arrecife Sur, I'm ${guest}. I'd like to reserve "${exp.title.en}" for ${divers} guest(s) on ${bkDate.value}.` +
    `${extras.length ? ` Add-ons: ${extras.join(", ")}.` : ""}` +
    `${hotel ? ` Hotel/Area: ${hotel}.` : ""} Estimated total: $${totalUsd} USD.`
  );
}

function updateDrawerTotals() {
  const exp = EXPERIENCES.find((e) => e.id === bkExp.value) || EXPERIENCES[0];
  selectedExpId = exp.id;
  updateCertNotice(exp);

  const base = exp.priceUsd * divers;
  const gear = bkGear.checked ? 15 * divers : 0;
  const nitrox = bkNitrox.checked ? 12 * divers : 0;
  const photo = bkPhoto.checked ? 35 : 0;
  const totalUsd = base + gear + nitrox + photo;

  const lines = [`${divers}x ${exp.title[currentLang]}: $${base} USD`];
  if (gear) lines.push(`Scubapro (${divers}x): +$${gear} USD`);
  if (nitrox) lines.push(`Nitrox 32% (${divers}x): +$${nitrox} USD`);
  if (photo) lines.push(`${currentLang === "es" ? "Fotos/Video" : "Photos/Video"}: +$${photo} USD`);

  document.getElementById("bkBreakdown").innerHTML = lines.map((l) => `<div>${l}</div>`).join("");
  document.getElementById("bkTotalUsd").textContent = `$${totalUsd} USD`;
  document.getElementById("bkTotalMxn").textContent = `${currentLang === "es" ? "Aprox." : "Approx."} $${(totalUsd * 20).toLocaleString("es-MX")} MXN`;
  bkWaBtn.href = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent("[PRUEBA DE DEMO] " + buildWhatsAppMessage(totalUsd))}`;
}

function openDrawer(expId, triggerEl = null) {
  if (expId) selectedExpId = expId;
  lastTriggerEl = triggerEl || document.activeElement;
  populateDrawerSelect();
  updateDrawerTotals();
  bkFeedback.textContent = "";

  drawerBackdrop.hidden = false;
  bookingDrawer.hidden = false;
  requestAnimationFrame(() => {
    drawerBackdrop.classList.add("is-open");
    bookingDrawer.classList.add("is-open");
    bkExp.focus();
  });
}

function closeDrawer() {
  drawerBackdrop.classList.remove("is-open");
  bookingDrawer.classList.remove("is-open");
  const delay = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 260;
  setTimeout(() => {
    drawerBackdrop.hidden = true;
    bookingDrawer.hidden = true;
    if (lastTriggerEl && typeof lastTriggerEl.focus === "function") {
      lastTriggerEl.focus();
    }
  }, delay);
}

function applyLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;
  document.getElementById("langLabel").textContent = lang === "es" ? "ES / EN" : "EN / ES";
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (I18N[lang][key]) {
      el.textContent = I18N[lang][key];
    }
  });
  renderCatalog();
  populateDrawerSelect();
  updateDrawerTotals();
}

document.addEventListener("DOMContentLoaded", () => {
  bkDate.value = new Date(Date.now() + 86400000).toISOString().slice(0, 10);
  renderCatalog();
  populateDrawerSelect();
  updateDrawerTotals();

  document.getElementById("langToggle").addEventListener("click", () => {
    applyLanguage(currentLang === "es" ? "en" : "es");
  });

  document.getElementById("ctaBeginner").addEventListener("click", () => {
    setFilter("beginner", true);
  });

  document.getElementById("ctaCertified").addEventListener("click", () => {
    setFilter("certified", true);
  });

  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => setFilter(btn.dataset.filter));
  });

  document.getElementById("openDrawerBtn").addEventListener("click", (ev) => {
    openDrawer(selectedExpId, ev.currentTarget);
  });

  document.getElementById("mobileBookBtn").addEventListener("click", (ev) => {
    openDrawer(selectedExpId, ev.currentTarget);
  });

  document.getElementById("closeDrawerBtn").addEventListener("click", closeDrawer);
  drawerBackdrop.addEventListener("click", closeDrawer);

  document.addEventListener("keydown", (ev) => {
    if (ev.key === "Escape" && !bookingDrawer.hidden) {
      closeDrawer();
    }
  });

  bkExp.addEventListener("change", updateDrawerTotals);

  document.getElementById("bkDec").addEventListener("click", () => {
    divers = Math.max(1, divers - 1);
    bkVal.textContent = String(divers);
    updateDrawerTotals();
  });

  document.getElementById("bkInc").addEventListener("click", () => {
    divers = Math.min(8, divers + 1);
    bkVal.textContent = String(divers);
    updateDrawerTotals();
  });

  [bkDate, bkGear, bkNitrox, bkPhoto, bkName, bkHotel].forEach((el) => {
    el.addEventListener("input", updateDrawerTotals);
    el.addEventListener("change", updateDrawerTotals);
  });

  document.getElementById("bkCopyBtn").addEventListener("click", async () => {
    const exp = EXPERIENCES.find((e) => e.id === selectedExpId) || EXPERIENCES[0];
    const total = exp.priceUsd * divers + (bkGear.checked ? 15 * divers : 0) + (bkNitrox.checked ? 12 * divers : 0) + (bkPhoto.checked ? 35 : 0);
    try {
      await navigator.clipboard.writeText(buildWhatsAppMessage(total));
      bkFeedback.textContent = currentLang === "es" ? "Resumen copiado al portapapeles." : "Summary copied to clipboard.";
    } catch {
      bkFeedback.textContent = currentLang === "es" ? "Usa Ctrl+C para copiar." : "Press Ctrl+C to copy.";
    }
  });
});

const depthGauge=document.querySelector(".depth-gauge");const depthValue=document.getElementById("depthValue");if(depthGauge&&depthValue){let depthFrame=0;const updateDepth=()=>{depthFrame=0;const max=document.documentElement.scrollHeight-innerHeight;const depth=Math.min(30,Math.max(0,Math.round((scrollY/Math.max(1,max))*30)));depthValue.textContent=String(depth).padStart(2,"0");depthGauge.setAttribute("aria-valuenow",String(depth));depthGauge.style.setProperty("--depth-progress",`${(depth/30)*100}%`);const stopAt=document.getElementById("ubicacion");depthGauge.classList.toggle("is-ended",Boolean(stopAt&&scrollY>=stopAt.offsetTop-24))};addEventListener("scroll",()=>{if(!depthFrame)depthFrame=requestAnimationFrame(updateDepth)},{passive:true});addEventListener("resize",()=>{if(!depthFrame)depthFrame=requestAnimationFrame(updateDepth)});updateDepth()}
