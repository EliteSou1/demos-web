const WHATSAPP_PHONE = "529985330030"; // shortcut: demo placeholder without client number; set 52998... on client handoff

const MENU = [
  {
    id: "pastor",
    cat: "tacos",
    name: "Taco al Pastor del Trompo",
    tag: "Más pedido",
    desc: "Cerdo marinado en achiote con piña asada, cilantro y cebolla en doble tortilla.",
    price: 26,
  },
  {
    id: "suadero",
    cat: "tacos",
    name: "Taco de Suadero Confitado",
    desc: "Corte suave cocinado en cazo de cobre y sellado al momento en plancha.",
    price: 28,
  },
  {
    id: "bistec",
    cat: "tacos",
    name: "Taco de Bistec de Res",
    desc: "Diezmillo asado al carbón picado fino con toque de limón y sal de grano.",
    price: 30,
  },
  {
    id: "campechano",
    cat: "tacos",
    name: "Taco Campechano",
    desc: "Mezcla de suadero confitado, longaniza artesanal y chicharrón crujiente.",
    price: 32,
  },
  {
    id: "sirloin",
    cat: "tacos",
    name: "Taco de Sirloin al Carbón",
    tag: "Favorito",
    desc: "Corte jugoso asado sobre brasas de mezquite en tortilla hecha a mano.",
    price: 42,
  },
  {
    id: "gringa-pastor",
    cat: "especiales",
    name: "Gringa de Pastor",
    desc: "Dos tortillas de harina con queso Oaxaca fundido, pastor de trompo y piña.",
    price: 78,
  },
  {
    id: "costra-sirloin",
    cat: "especiales",
    name: "Costra de Sirloin",
    tag: "Especialidad",
    desc: "Queso dorado crujiente envuelto con sirloin asado y aguacate fresco.",
    price: 92,
  },
  {
    id: "volcan",
    cat: "especiales",
    name: "Volcán de Pastor o Bistec",
    desc: "Tostada dorada a las brasas con queso gratinado y carne al gusto.",
    price: 48,
  },
  {
    id: "paq-personal",
    cat: "paquetes",
    name: "Combo 4 Tacos + Agua Natural",
    tag: "Ahorro",
    desc: "Elige entre pastor, suadero o bistec más un agua fresca de 500 ml.",
    price: 128,
  },
  {
    id: "paq-pareja",
    cat: "paquetes",
    name: "Paquete Pareja (8 Tacos + 1 Gringa + 2 Aguas)",
    desc: "Incluye orden completa de salsas de la casa, guacamole chico y limones.",
    price: 295,
  },
  {
    id: "horchata",
    cat: "aguas",
    name: "Agua de Horchata Natural (500 ml)",
    desc: "Preparada cada mañana con arroz tostado, leche evaporada y canela.",
    price: 38,
  },
  {
    id: "jamaica",
    cat: "aguas",
    name: "Agua de Jamaica con Jengibre (500 ml)",
    desc: "Infusión natural de flor de jamaica mexicana ligeramente endulzada.",
    price: 36,
  },
];

let activeCat = "all";
let orderMode = "barra";
const cart = new Map();

const menuMount = document.getElementById("menuMount");
const orderItemsEl = document.getElementById("orderItems");
const orderTotalEl = document.getElementById("orderTotal");
const topCountEl = document.getElementById("topCount");
const topTotalEl = document.getElementById("topTotal");
const mobileCountEl = document.getElementById("mobileBarCount");
const mobileTotalEl = document.getElementById("mobileBarTotal");
const btnSendOrder = document.getElementById("btnSendOrder");
const orderFeedback = document.getElementById("orderFeedback");
const orderCustomer = document.getElementById("orderCustomer");
const orderAddress = document.getElementById("orderAddress");
const addressWrap = document.getElementById("addressWrap");

function getUrlState() {
  const p = new URLSearchParams(window.location.search).get("estado");
  return ["loading", "empty", "error"].includes(p) ? p : "ready";
}

function renderMenu() {
  const state = getUrlState();
  if (state === "loading") {
    menuMount.innerHTML = `
      <div class="skeleton-stack" aria-label="Cargando menú">
        <div class="skeleton-row"></div>
        <div class="skeleton-row"></div>
        <div class="skeleton-row"></div>
      </div>`;
    return;
  }

  if (state === "error") {
    menuMount.innerHTML = `
      <div class="state-panel">
        <h3>No pudimos cargar el menú en este momento</h3>
        <p>Intenta recargar la carta o mándanos tu pedido directo por WhatsApp.</p>
        <div class="state-actions">
          <button type="button" class="btn btn-guajillo" id="menuRetryBtn">Reintentar</button>
          <a href="https://wa.me/${WHATSAPP_PHONE}" target="_blank" rel="noopener noreferrer" class="btn btn-outline">Escribir por WhatsApp</a>
        </div>
      </div>`;
    document.getElementById("menuRetryBtn")?.addEventListener("click", () => {
      window.location.search = "";
    });
    return;
  }

  const list = activeCat === "all" ? MENU : MENU.filter((item) => item.cat === activeCat);
  if (state === "empty" || list.length === 0) {
    menuMount.innerHTML = `
      <div class="state-panel">
        <h3>No hay platillos disponibles en esta sección</h3>
        <p>Vuelve a la carta completa para ver todos los tacos, costras y paquetes de hoy.</p>
        <button type="button" class="btn btn-guajillo" id="menuResetBtn">Ver toda la carta</button>
      </div>`;
    document.getElementById("menuResetBtn")?.addEventListener("click", () => {
      if (state === "empty") window.location.search = "";
      else setCategory("all");
    });
    return;
  }

  menuMount.innerHTML = `<div class="menu-grid">${list.map((item) => {
    const qty = cart.get(item.id) || 0;
    return `
      <article class="menu-item">
        <div>
          <div class="item-meta">
            <h3>${item.name}</h3>
            ${item.tag ? `<span class="item-tag">${item.tag}</span>` : ""}
          </div>
          <p class="item-desc">${item.desc}</p>
        </div>

        <div class="item-controls">
          <span class="item-price">$${item.price} MXN</span>
          <div class="qty-stepper">
            <button type="button" data-act="dec" data-id="${item.id}" aria-label="Quitar ${item.name}">-</button>
            <span>${qty}</span>
            <button type="button" data-act="inc" data-id="${item.id}" aria-label="Agregar ${item.name}">+</button>
          </div>
        </div>
      </article>`;
  }).join("")}</div>`;

  menuMount.querySelectorAll("button[data-act]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.id;
      const cur = cart.get(id) || 0;
      const next = btn.dataset.act === "inc" ? Math.min(30, cur + 1) : Math.max(0, cur - 1);
      if (next === 0) cart.delete(id);
      else cart.set(id, next);
      renderMenu();
      renderComanda(true);
    });
  });
}

function setCategory(cat, scroll = false) {
  activeCat = cat;
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    const active = btn.dataset.cat === cat;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-selected", active ? "true" : "false");
  });
  renderMenu();
  if (scroll) {
    document.getElementById("carta").scrollIntoView({ behavior: "smooth" });
  }
}

function setMode(mode, scroll = false) {
  orderMode = mode;
  document.querySelectorAll(".mode-btn").forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.mode === mode);
  });
  addressWrap.hidden = mode !== "domicilio";
  renderComanda(false);
  if (scroll) {
    document.getElementById("carta").scrollIntoView({ behavior: "smooth" });
  }
}

function buildOrderMessage(total, count) {
  if (count === 0) return "";
  const lines = [];
  MENU.forEach((item) => {
    const qty = cart.get(item.id) || 0;
    if (qty > 0) lines.push(`${qty}x ${item.name} ($${qty * item.price} MXN)`);
  });

  const salsas = Array.from(document.querySelectorAll('input[name="salsa"]:checked')).map((el) => el.value);
  const customer = orderCustomer.value.trim() || "Cliente";
  const deliveryText = orderMode === "domicilio"
    ? `Envío a domicilio (${orderAddress.value.trim() || "por confirmar dirección"})`
    : "Recoger en barra";

  return (
    `Hola Los Fogones, soy ${customer}. Quiero hacer este pedido (${deliveryText}):\n` +
    `${lines.join("\n")}\n` +
    `${salsas.length ? `Salsas/guarnición: ${salsas.join(", ")}\n` : ""}` +
    `Total estimado: $${total} MXN`
  );
}

function renderComanda(pulseTotal = false) {
  let count = 0;
  let total = 0;
  const rows = [];

  MENU.forEach((item) => {
    const qty = cart.get(item.id) || 0;
    if (qty > 0) {
      count += qty;
      const lineTotal = qty * item.price;
      total += lineTotal;
      rows.push(`<div class="order-line"><span>${qty}x ${item.name}</span><strong>$${lineTotal} MXN</strong></div>`);
    }
  });

  orderItemsEl.innerHTML = rows.length
    ? rows.join("")
    : `<p class="order-empty">Agrega tacos o paquetes de la carta para armar tu comanda.</p>`;

  const totalText = `$${total.toLocaleString("es-MX")} MXN`;
  orderTotalEl.textContent = totalText;
  topCountEl.textContent = String(count);
  topTotalEl.textContent = totalText;
  mobileCountEl.textContent = count === 1 ? "1 producto" : `${count} productos`;
  mobileTotalEl.textContent = totalText;

  if (pulseTotal && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    orderTotalEl.classList.remove("is-bumped");
    void orderTotalEl.offsetWidth;
    orderTotalEl.classList.add("is-bumped");
    setTimeout(() => orderTotalEl.classList.remove("is-bumped"), 260);
  }

  if (count === 0) {
    btnSendOrder.classList.add("is-disabled");
    btnSendOrder.setAttribute("aria-disabled", "true");
    btnSendOrder.href = "#comanda";
  } else {
    btnSendOrder.classList.remove("is-disabled");
    btnSendOrder.setAttribute("aria-disabled", "false");
    btnSendOrder.href = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent("[PRUEBA DE DEMO] " + buildOrderMessage(total, count))}`;
  }
}

document.addEventListener("DOMContentLoaded", () => {
  renderMenu();
  renderComanda(false);

  document.getElementById("ctaPickup").addEventListener("click", () => setMode("barra", true));
  document.getElementById("ctaDelivery").addEventListener("click", () => setMode("domicilio", true));

  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => setCategory(btn.dataset.cat));
  });

  document.querySelectorAll(".mode-btn").forEach((btn) => {
    btn.addEventListener("click", () => setMode(btn.dataset.mode));
  });

  document.getElementById("btnClearOrder").addEventListener("click", () => {
    cart.clear();
    renderMenu();
    renderComanda(false);
    orderFeedback.textContent = "";
  });

  document.querySelectorAll('input[name="salsa"]').forEach((el) => {
    el.addEventListener("change", () => renderComanda(false));
  });

  [orderCustomer, orderAddress].forEach((el) => {
    el.addEventListener("input", () => renderComanda(false));
  });

  document.getElementById("btnCopyOrder").addEventListener("click", async () => {
    let count = 0;
    let total = 0;
    MENU.forEach((item) => {
      const q = cart.get(item.id) || 0;
      count += q;
      total += q * item.price;
    });
    if (count === 0) {
      orderFeedback.textContent = "Primero agrega al menos un producto.";
      return;
    }
    try {
      await navigator.clipboard.writeText("[PRUEBA DE DEMO] " + buildOrderMessage(total, count));
      orderFeedback.textContent = "Pedido copiado al portapapeles.";
    } catch {
      orderFeedback.textContent = "Usa Ctrl+C para copiar el pedido.";
    }
  });
});

const deliveryProgress=document.getElementById("deliveryProgress");const deliveryCopy=document.getElementById("deliveryCopy");if(deliveryProgress&&deliveryCopy){const updateDelivery=()=>{const raw=document.getElementById("topTotal")?.textContent||"$0";const total=Number(raw.replace(/[^0-9.]/g,""))||0;deliveryProgress.value=Math.min(total,380);deliveryCopy.textContent=total>=380?"¡Listo! Tu envío va por cuenta de la casa":"Te faltan $"+Math.max(0,380-total)+" MXN para envío gratis"};new MutationObserver(updateDelivery).observe(document.getElementById("topTotal"),{childList:true,subtree:true,characterData:true});updateDelivery()}
