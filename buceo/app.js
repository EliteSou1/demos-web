const WHATSAPP_PHONE = ""; // shortcut: demo mode without client number; set 52998... on client handoff
const CERT_RANK = { none: 0, ow: 1, adv: 2 };
const CERT_LABELS = {
  es: { none: "Sin certificación", ow: "Open Water", adv: "Avanzado / Rescue" },
  en: { none: "No certification", ow: "Open Water", adv: "Advanced / Rescue" },
};

const SITES = {
  musa: {
    id: "musa",
    folio: "AS-MUSA-09",
    depthLabel: "-9m · 30 FT",
    depthShort: "-9M",
    priceUsd: 125,
    minCert: "none",
    image: "img/musa-sculptures.jpg",
    title: { es: "MUSA Museo Subacuático", en: "MUSA Underwater Museum" },
    level: { es: "SIN CERTIFICACIÓN PREVIA · DISCOVER SCUBA", en: "NO CERTIFICATION NEEDED · DISCOVER SCUBA" },
    desc: {
      es: "Galería subacuática de esculturas colonizadas por coral vivo. Incluye clase breve de seguridad, práctica en agua tranquila y recorrido guiado en grupo reducido.",
      en: "Underwater sculpture gallery colonized by living coral. Includes a short safety briefing, shallow-water skills, and a guided small-group dive.",
    },
    fauna: { es: "Peces ángel, sargento, coral cerebro y tortugas", en: "Angelfish, sergeant majors, brain coral & sea turtles" },
    vis: { es: "22 – 28 metros", en: "72 – 90 ft" },
    dur: { es: "3.5 horas totales", en: "3.5 hours total" },
    inc: { es: "Instructor PADI, tanque, lastre y agua/fruta", en: "PADI instructor, tank, weights, water & fruit" },
  },
  cenote: {
    id: "cenote",
    folio: "AS-CEN-14",
    depthLabel: "-14m · 46 FT",
    depthShort: "-14M",
    priceUsd: 215,
    minCert: "ow",
    image: "img/cenote-dive.jpg",
    title: { es: "Cenote Dos Ojos (2 Tanques)", en: "Cenote Dos Ojos (2 Tanks)" },
    level: { es: "OPEN WATER · CAVERNAS RIVIERA MAYA", en: "OPEN WATER · RIVIERA MAYA CAVERNS" },
    desc: {
      es: "Dos inmersiones en caverna de agua dulce cristalina con haces de luz natural, haloclina y estalactitas milenarias en ruta guiada con línea permanente.",
      en: "Two cavern dives in crystal-clear freshwater featuring natural sunbeams, haloclines, and ancient formations along a permanent cavern line.",
    },
    fauna: { es: "Formaciones kársticas y haces de luz", en: "Limestone formations & sunlit haloclines" },
    vis: { es: "45 – 50 metros", en: "150+ ft" },
    dur: { es: "Día completo (6.5 h)", en: "Full day (6.5 h)" },
    inc: { es: "Transporte redondo, entradas, linternas y lunch", en: "Round-trip transfer, park fees, dive lights & lunch" },
  },
  manchones: {
    id: "manchones",
    folio: "AS-MAN-18",
    depthLabel: "-18m · 60 FT",
    depthShort: "-18M",
    priceUsd: 110,
    minCert: "ow",
    image: "img/musa-reef.jpg",
    title: { es: "Arrecife Manchones (2 Tanques)", en: "Manchones Reef (2 Tanks)" },
    level: { es: "BUZOS CERTIFICADOS · CANCÚN", en: "CERTIFIED DIVERS · CANCUN" },
    desc: {
      es: "Dos inmersiones de hasta 60 minutos recorriendo arrecifes someros de Cancún e Isla Mujeres en lancha bimotor y máximo 4 buzos por guía.",
      en: "Two relaxed 60-minute dives exploring shallow Cancun & Isla Mujeres coral gardens on a twin-engine boat with max 4 divers per guide.",
    },
    fauna: { es: "Tortugas verdes, rayas látigo y bancos de roncos", en: "Green sea turtles, stingrays & grunts" },
    vis: { es: "25 – 30 metros", en: "80 – 100 ft" },
    dur: { es: "4 horas (salida 08:30)", en: "4 hours (08:30 departure)" },
    inc: { es: "2 tanques, lastre, guía PADI y valet a bordo", en: "2 tanks, weights, PADI guide & boat valet" },
  },
  palancar: {
    id: "palancar",
    folio: "AS-PAL-28",
    depthLabel: "-28m · 92 FT",
    depthShort: "-28M",
    priceUsd: 225,
    minCert: "adv",
    image: "img/palancar-wall.jpg",
    title: { es: "Pared Palancar · Cozumel", en: "Palancar Wall · Cozumel" },
    level: { es: "AVANZADOS · DRIFT DIVE", en: "ADVANCED · DRIFT DIVE" },
    desc: {
      es: "Buceo en corriente a lo largo de cañones y paredes verticales del Parque Marino de Cozumel con esponjas gigantes y paso frecuente de rayas águila.",
      en: "Drift diving along Cozumel Marine Park vertical walls and coral swim-throughs with giant sponges and eagle ray sightings.",
    },
    fauna: { es: "Raya águila pinta, barracudas y esponjas tubo", en: "Spotted eagle rays, barracudas & tube sponges" },
    vis: { es: "35 – 40 metros", en: "115 – 130 ft" },
    dur: { es: "Día completo (Cancún–Cozumel)", en: "Full day (Cancun–Cozumel)" },
    inc: { es: "Ferry, 2 tanques, guía local y box lunch", en: "Ferry tickets, 2 tanks, local guide & box lunch" },
  },
};

const I18N = {
  es: {
    navProfile: "Perfil de inmersión",
    navGallery: "Galería",
    navMarina: "Marina y seguridad",
    navPass: "Pase de abordaje",
    navCta: "Armar salida",
    heroTag: "PADI 5-STAR · MARINA ZONA HOTELERA KM 8.5 · CANCÚN",
    heroTitle: "EXPLORA EL CARIBE BAJO EL AGUA",
    heroPrimaryCta: "Emitir pase por WhatsApp",
    heroSecondaryCta: "Explorar sitios por profundidad",
    tel1L: "AGUA",
    tel2L: "VISIBILIDAD",
    tel3L: "PUERTO",
    tel3V: "ABIERTO",
    tel4L: "CUPO",
    tel4V: "MÁX. 4 BUZOS",
    profEyebrow: "PERFIL DE INMERSIÓN · CORTE SUBMARINO INTERACTIVO",
    profTitle: "Elige la profundidad de tu próxima expedición",
    profNote: "Haz clic en cualquier cota del corte marino para inspeccionar fauna, visibilidad, nivel recomendado y tarifa directa.",
    stMusaSub: "Principiantes · Discover Scuba",
    stCenoteSub: "Cavernas Riviera Maya · 2 Tanques",
    stManchonesSub: "Buzos Certificados · Cancún",
    stPalancarSub: "Avanzados · Drift Dive",
    spFaunaL: "FAUNA Y ENTORNO",
    spVisL: "VISIBILIDAD",
    spDurL: "DURACIÓN",
    spIncL: "INCLUYE",
    btnChooseSite: "Elegir este sitio para mi pase",
    galEyebrow: "REGISTRO REAL DE EXPEDICIONES",
    galTitle: "La flota, el arrecife y los cenotes",
    gal1: "01 · LANCHA BIMOTOR Y TANQUES LISTOS EN MARINA",
    gal2: "02 · MUSA CANCÚN · ARRECIFE ARTIFICIAL (-9M)",
    gal3: "03 · CENOTE DOS OJOS · VISIBILIDAD 50M (-14M)",
    gal4: "04 · PARED PALANCAR COZUMEL · RAYA ÁGUILA (-28M)",
    gal5: "05 · TORTUGAS VERDES EN MANCHONES (-18M)",
    gal6: "06 · GRUPOS MÁXIMO 4 BUZOS POR INSTRUCTOR",
    marEyebrow: "SEGURIDAD Y LOGÍSTICA EN MUELLE",
    marTitle: "Sin caminatas con equipo pesado ni lanchas saturadas",
    mapLink: "Abrir ubicación en Google Maps",
    g1T: "Máximo 4 buzos por guía",
    g1D: "Grupos privados por nivel de certificación para cuidar tu consumo de aire y flotabilidad.",
    g2T: "60 minutos reales de fondo",
    g2D: "Inmersiones tranquilas hasta 700 psi con parada de seguridad supervisada a 5 metros.",
    g3T: "Valet Scubapro incluido",
    g3D: "Lavamos, almacenamos y armamos tu equipo en la lancha antes de que abordes.",
    g4T: "Reembolso por puerto cerrado",
    g4D: "Oxígeno DAN a bordo y devolución del 100% si Capitanía suspende navegación.",
    rev1Text: "“Mi pareja nunca había buceado y en MUSA se sintió tranquila desde la práctica previa hasta nadar junto a tortugas.”",
    rev2Text: "“Puntuales en Cenote Dos Ojos antes de los autobuses turísticos. La visibilidad de 50 metros fue irreal.”",
    passEyebrow: "CONFIGURADOR DE SALIDA",
    passTitle: "Arma tu pase de abordaje y confírmalo por WhatsApp",
    passSub: "Calcula tu tarifa exacta al instante y genera tu folio listo para confirmar horario en muelle sin comisiones de agencias.",
    lblSite: "Sitio o expedición",
    lblCert: "Nivel de certificación",
    lvlNone: "Sin certificación",
    lvlAdv: "Avanzado",
    lblDate: "Fecha deseada",
    lblDivers: "Número de buzos",
    lblAddons: "Equipo y extras (por salida)",
    extGearT: "Renta equipo Scubapro",
    extGearS: "+$15 USD / buzo",
    extNitroxS: "+$12 USD / buzo",
    extGoproT: "Video GoPro 4K",
    extGoproS: "+$35 USD grupo",
    lblGuest: "Nombre del responsable",
    bpSiteL: "SITIO SELECCIONADO",
    bpDepL: "ABORDAR EN MUELLE",
    bpDateL: "FECHA",
    bpDiversL: "BUZOS",
    bpLevelL: "NIVEL",
    bpGuestL: "TITULAR",
    bpTotalL: "TOTAL ESTIMADO",
    bpSend: "Confirmar cupo por WhatsApp",
    bpCopy: "Copiar",
    bpNote: "Demo comercial personalizable: al entregarse al centro de buceo, este pase conecta directo con su WhatsApp oficial.",
    faqEyebrow: "PREGUNTAS FRECUENTES",
    faqTitle: "Antes de subir al bote",
    faq1Q: "¿Necesito licencia previa para bucear en MUSA?",
    faq1A: "No. Con Discover Scuba recibes clase breve, práctica en agua tranquila y un buceo guiado hasta 9–12 metros de profundidad.",
    faq2Q: "¿Qué debo llevar el día de la expedición?",
    faq2A: "Traje de baño, camiseta UV o bloqueador biodegradable, toalla ligera y tu credencial digital PADI/SSI si ya estás certificado.",
    faq3Q: "¿Qué pasa si Capitanía cierra el puerto por viento?",
    faq3A: "Reprogramamos sin costo, cambiamos la expedición a Cenote Dos Ojos en Riviera Maya o devolvemos el 100% de tu apartado.",
    footerAddr: "Marina Zona Hotelera Km 8.5, Cancún, Quintana Roo · Salidas 08:30 y 13:00 h",
    backCatalog: "Catálogo de muestras",
    floatWa: "Reservar",
  },
  en: {
    navProfile: "Depth Profile",
    navGallery: "Gallery",
    navMarina: "Marina & Safety",
    navPass: "Boarding Pass",
    navCta: "Build Dive",
    heroTag: "PADI 5-STAR · HOTEL ZONE MARINA KM 8.5 · CANCUN",
    heroTitle: "EXPLORE THE UNDERWATER CARIBBEAN",
    heroPrimaryCta: "Issue WhatsApp pass",
    heroSecondaryCta: "Explore sites by depth",
    tel1L: "WATER",
    tel2L: "VISIBILITY",
    tel3L: "PORT",
    tel3V: "OPEN",
    tel4L: "GROUP",
    tel4V: "MAX 4 DIVERS",
    profEyebrow: "DIVE PROFILE · INTERACTIVE DEPTH EXPLORER",
    profTitle: "Choose the depth of your next expedition",
    profNote: "Click any depth marker to inspect marine life, visibility, recommended certification, and direct marina rate.",
    stMusaSub: "Beginners · Discover Scuba",
    stCenoteSub: "Riviera Maya Caverns · 2 Tanks",
    stManchonesSub: "Certified Divers · Cancun",
    stPalancarSub: "Advanced · Drift Dive",
    spFaunaL: "MARINE LIFE & SITE",
    spVisL: "VISIBILITY",
    spDurL: "DURATION",
    spIncL: "INCLUDED",
    btnChooseSite: "Select this site for my pass",
    galEyebrow: "REAL EXPEDITION LOG",
    galTitle: "The fleet, the reefs, and the cenotes",
    gal1: "01 · TWIN-ENGINE DIVE BOAT & VALET TANKS",
    gal2: "02 · MUSA CANCUN · UNDERWATER MUSEUM (-9M)",
    gal3: "03 · CENOTE DOS OJOS · 150FT VISIBILITY (-14M)",
    gal4: "04 · PALANCAR WALL COZUMEL · EAGLE RAY (-28M)",
    gal5: "05 · GREEN TURTLES AT MANCHONES REEF (-18M)",
    gal6: "06 · SMALL GROUPS MAX 4 DIVERS PER GUIDE",
    marEyebrow: "DOCK LOGISTICS & SAFETY",
    marTitle: "No hauling heavy gear or crowded cattle boats",
    mapLink: "Open location in Google Maps",
    g1T: "Max 4 divers per guide",
    g1D: "Small groups matched by certification level for relaxed air consumption and buoyancy.",
    g2T: "60 full minutes underwater",
    g2D: "Unhurried dives down to 700 psi with a supervised 15 ft safety stop.",
    g3T: "Scubapro valet included",
    g3D: "We rinse, store, and set up your scuba unit on the boat before you step aboard.",
    g4T: "Weather protection refund",
    g4D: "DAN emergency oxygen onboard and 100% refund if Harbor Master closes the port.",
    rev1Text: "“My partner had never dived before and felt completely safe at MUSA from pool skills to swimming beside sea turtles.”",
    rev2Text: "“Right on time at Cenote Dos Ojos ahead of tour buses. The 150 ft freshwater visibility was unreal.”",
    passEyebrow: "EXPEDITION CONFIGURATOR",
    passTitle: "Build your boarding pass & confirm on WhatsApp",
    passSub: "Calculate your exact marina total live and issue a direct boarding folio with zero OTA middleman fees.",
    lblSite: "Dive site or expedition",
    lblCert: "Certification level",
    lvlNone: "No certification",
    lvlAdv: "Advanced",
    lblDate: "Preferred date",
    lblDivers: "Number of divers",
    lblAddons: "Gear & add-ons",
    extGearT: "Full Scubapro gear",
    extGearS: "+$15 USD / diver",
    extNitroxS: "+$12 USD / diver",
    extGoproT: "4K GoPro Video",
    extGoproS: "+$35 USD group",
    lblGuest: "Lead diver name",
    bpSiteL: "SELECTED SITE",
    bpDepL: "DOCK BOARDING",
    bpDateL: "DATE",
    bpDiversL: "DIVERS",
    bpLevelL: "LEVEL",
    bpGuestL: "LEAD DIVER",
    bpTotalL: "ESTIMATED TOTAL",
    bpSend: "Confirm spot via WhatsApp",
    bpCopy: "Copy",
    bpNote: "Customizable commercial demo: when delivered to your dive shop, this pass connects straight to your official WhatsApp.",
    faqEyebrow: "FREQUENTLY ASKED QUESTIONS",
    faqTitle: "Before stepping aboard",
    faq1Q: "Do I need a scuba license to dive MUSA?",
    faq1A: "No. Discover Scuba includes a concise briefing, shallow-water skills, and a guided reef dive up to 30–40 ft.",
    faq2Q: "What should I bring on expedition day?",
    faq2A: "Swimwear, UV rashguard or reef-safe sunscreen, light towel, and your digital PADI/SSI card if certified.",
    faq3Q: "What happens if wind closes the port?",
    faq3A: "Free rescheduling, switching to Cenote Dos Ojos in Riviera Maya, or a 100% refund of your reservation.",
    footerAddr: "Hotel Zone Marina Km 8.5, Cancun, Mexico · Departures 08:30 & 13:00",
    backCatalog: "Sample catalog",
    floatWa: "Book",
  },
};

let currentLang = "es";
let activeSiteId = "musa";
let divers = 2;
let certLevel = "none";

const passSiteSelect = document.getElementById("passSiteSelect");
const passDate = document.getElementById("passDate");
const diverVal = document.getElementById("diverVal");
const extGear = document.getElementById("extGear");
const extNitrox = document.getElementById("extNitrox");
const extGopro = document.getElementById("extGopro");
const passName = document.getElementById("passName");
const btnConfirmWa = document.getElementById("btnConfirmWa");
const passFeedback = document.getElementById("passFeedback");
const certNotice = document.getElementById("certNotice");

function syncDepthMarker() {
  const activeBtn = document.querySelector(".station-btn.is-active");
  const track = document.getElementById("depthTrack");
  const marker = document.getElementById("depthMarker");
  if (!activeBtn || !track || !marker) return;
  const centerY = Math.round(
    activeBtn.getBoundingClientRect().top - track.getBoundingClientRect().top + activeBtn.offsetHeight / 2 - 7
  );
  marker.style.setProperty("--marker-y", `${centerY}px`);
}

function syncCertForSite(site, fromUserClick = false) {
  const minCert = site.minCert || "none";
  if (CERT_RANK[certLevel] < CERT_RANK[minCert]) {
    certLevel = minCert;
    document.querySelectorAll(".seg-btn").forEach((b) => {
      b.classList.toggle("is-active", b.dataset.level === certLevel);
    });
    if (certNotice) {
      const reqLabel = CERT_LABELS[currentLang][minCert];
      certNotice.textContent = fromUserClick
        ? (currentLang === "es"
            ? `${site.title.es} requiere mínimo ${reqLabel}. Para bucear sin licencia elige MUSA (-9m).`
            : `${site.title.en} requires at least ${reqLabel}. Choose MUSA (-9m) for beginners without a license.`)
        : (currentLang === "es"
            ? `Requisito mínimo para este sitio: ${reqLabel} (ajustado automáticamente).`
            : `Minimum required for this site: ${reqLabel} (auto-adjusted).`);
    }
  } else if (certNotice) {
    certNotice.textContent = "";
  }
}

function renderActiveSite(siteId) {
  activeSiteId = siteId;
  const s = SITES[siteId] || SITES.musa;

  document.querySelectorAll(".station-btn").forEach((btn) => {
    const active = btn.dataset.site === siteId;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-selected", active ? "true" : "false");
  });
  requestAnimationFrame(syncDepthMarker);

  const imgEl = document.getElementById("siteImg");
  imgEl.src = s.image;
  imgEl.alt = s.title[currentLang];
  document.getElementById("siteDepthBadge").textContent = s.depthLabel;
  document.getElementById("siteLevel").textContent = s.level[currentLang];
  document.getElementById("siteTitle").textContent = s.title[currentLang];
  document.getElementById("sitePrice").textContent = `$${s.priceUsd} USD`;
  document.getElementById("sitePriceMxn").textContent = `≈ $${(s.priceUsd * 20).toLocaleString("es-MX")} MXN`;
  document.getElementById("siteDesc").textContent = s.desc[currentLang];
  document.getElementById("siteFauna").textContent = s.fauna[currentLang];
  document.getElementById("siteVis").textContent = s.vis[currentLang];
  document.getElementById("siteDur").textContent = s.dur[currentLang];
  document.getElementById("siteInc").textContent = s.inc[currentLang];

  if (passSiteSelect.value !== siteId) {
    passSiteSelect.value = siteId;
  }
  syncCertForSite(s, false);
  updateBoardingPass();
}

function populateSiteSelect() {
  passSiteSelect.innerHTML = Object.values(SITES)
    .map((s) => `<option value="${s.id}">${s.depthShort} · ${s.title[currentLang]} ($${s.priceUsd} USD)</option>`)
    .join("");
  passSiteSelect.value = activeSiteId;
}

function buildPassWhatsAppText(totalUsd) {
  const s = SITES[activeSiteId] || SITES.musa;
  const guest = passName.value.trim() || (currentLang === "es" ? "Visitante" : "Guest");
  const certLabel = CERT_LABELS[currentLang][certLevel];
  const extras = [
    extGear.checked ? (currentLang === "es" ? "Equipo Scubapro" : "Scubapro gear") : null,
    extNitrox.checked ? "Nitrox 32%" : null,
    extGopro.checked ? "Video GoPro 4K" : null,
  ].filter(Boolean);

  if (currentLang === "es") {
    return (
      `Hola, soy ${guest} (Folio ${s.folio}). Quiero confirmar disponibilidad para "${s.title.es}" (${s.depthShort}) ` +
      `el ${passDate.value} para ${divers} buzo(s) [${certLabel}].` +
      `${extras.length ? ` Extras: ${extras.join(", ")}.` : ""} Total pase: $${totalUsd} USD.`
    );
  }
  return (
    `Hi! I'm ${guest} (Ref ${s.folio}). I'd like to confirm "${s.title.en}" (${s.depthShort}) ` +
    `on ${passDate.value} for ${divers} diver(s) [${certLabel}].` +
    `${extras.length ? ` Add-ons: ${extras.join(", ")}.` : ""} Pass total: $${totalUsd} USD.`
  );
}

function updateBoardingPass() {
  const s = SITES[passSiteSelect.value || activeSiteId] || SITES.musa;
  activeSiteId = s.id;

  const baseTotal = s.priceUsd * divers;
  const gearTotal = extGear.checked ? 15 * divers : 0;
  const nitroxTotal = extNitrox.checked ? 12 * divers : 0;
  const goproTotal = extGopro.checked ? 35 : 0;
  const totalUsd = baseTotal + gearTotal + nitroxTotal + goproTotal;

  document.getElementById("bpFolio").textContent = s.folio;
  document.getElementById("bpDepth").textContent = s.depthShort;
  document.getElementById("bpSiteName").textContent = s.title[currentLang];
  document.getElementById("bpDate").textContent = passDate.value || "--";
  document.getElementById("bpDivers").textContent = String(divers);
  document.getElementById("bpLevel").textContent = CERT_LABELS[currentLang][certLevel];
  document.getElementById("bpGuest").textContent = passName.value.trim() || (currentLang === "es" ? "Visitante" : "Guest");
  document.getElementById("bpTotalUsd").textContent = `$${totalUsd} USD`;
  document.getElementById("bpTotalMxn").textContent = `≈ $${(totalUsd * 20).toLocaleString("es-MX")} MXN`;

  const rows = [`${divers}x ${s.title[currentLang]}: $${baseTotal} USD`];
  if (gearTotal) rows.push(`Scubapro (${divers}x): +$${gearTotal} USD`);
  if (nitroxTotal) rows.push(`Nitrox 32% (${divers}x): +$${nitroxTotal} USD`);
  if (goproTotal) rows.push(`GoPro 4K: +$${goproTotal} USD`);
  document.getElementById("bpBreakdown").innerHTML = rows.map((r) => `<div>${r}</div>`).join("");

  btnConfirmWa.href = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(buildPassWhatsAppText(totalUsd))}`;
}

function applyLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;
  document.getElementById("langLabel").textContent = lang === "es" ? "ES / EN" : "EN / ES";
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (I18N[lang][key]) {
      const icon = el.querySelector("i");
      if (icon) {
        const clone = icon.cloneNode(true);
        el.textContent = `${I18N[lang][key]} `;
        el.appendChild(clone);
      } else {
        el.textContent = I18N[lang][key];
      }
    }
  });
  Object.entries(SITES).forEach(([id, site]) => {
    const nameEl = document.querySelector(`[data-site-name="${id}"]`);
    if (nameEl) nameEl.textContent = site.title[lang];
  });
  if (certNotice) certNotice.textContent = "";
  populateSiteSelect();
  renderActiveSite(activeSiteId);
}

document.addEventListener("DOMContentLoaded", () => {
  passDate.value = new Date(Date.now() + 86400000).toISOString().slice(0, 10);
  populateSiteSelect();
  renderActiveSite("musa");
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(syncDepthMarker);
  }
  window.addEventListener("resize", syncDepthMarker, { passive: true });

  window.addEventListener("scroll", () => {
    document.getElementById("topNav").classList.toggle("is-solid", window.scrollY > 40);
  }, { passive: true });

  document.getElementById("langToggle").addEventListener("click", () => {
    applyLanguage(currentLang === "es" ? "en" : "es");
  });

  document.querySelectorAll(".station-btn").forEach((btn) => {
    btn.addEventListener("click", () => renderActiveSite(btn.dataset.site));
  });

  document.getElementById("btnChooseSite").addEventListener("click", () => {
    passSiteSelect.value = activeSiteId;
    syncCertForSite(SITES[activeSiteId] || SITES.musa, false);
    updateBoardingPass();
    document.getElementById("pase").scrollIntoView({ behavior: "smooth" });
  });

  passSiteSelect.addEventListener("change", () => {
    renderActiveSite(passSiteSelect.value);
  });

  document.querySelectorAll(".seg-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      certLevel = btn.dataset.level;
      document.querySelectorAll(".seg-btn").forEach((b) => b.classList.toggle("is-active", b === btn));
      syncCertForSite(SITES[activeSiteId] || SITES.musa, true);
      updateBoardingPass();
    });
  });

  document.getElementById("diverDec").addEventListener("click", () => {
    divers = Math.max(1, divers - 1);
    diverVal.textContent = String(divers);
    updateBoardingPass();
  });

  document.getElementById("diverInc").addEventListener("click", () => {
    divers = Math.min(6, divers + 1);
    diverVal.textContent = String(divers);
    updateBoardingPass();
  });

  [passDate, extGear, extNitrox, extGopro, passName].forEach((el) => {
    el.addEventListener("input", updateBoardingPass);
    el.addEventListener("change", updateBoardingPass);
  });

  document.getElementById("btnCopyPass").addEventListener("click", async () => {
    const s = SITES[activeSiteId];
    const total = s.priceUsd * divers + (extGear.checked ? 15 * divers : 0) + (extNitrox.checked ? 12 * divers : 0) + (extGopro.checked ? 35 : 0);
    try {
      await navigator.clipboard.writeText(buildPassWhatsAppText(total));
      passFeedback.textContent = currentLang === "es" ? "Resumen copiado al portapapeles." : "Pass summary copied.";
    } catch {
      passFeedback.textContent = currentLang === "es" ? "Usa Ctrl+C para copiar." : "Press Ctrl+C to copy.";
    }
  });

  const galTrack = document.getElementById("galleryTrack");
  document.getElementById("galPrev").addEventListener("click", () => {
    galTrack.scrollBy({ left: -420, behavior: "smooth" });
  });
  document.getElementById("galNext").addEventListener("click", () => {
    galTrack.scrollBy({ left: 420, behavior: "smooth" });
  });
});
