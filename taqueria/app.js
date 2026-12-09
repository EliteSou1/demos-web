const MENU = {
  tacos: [
    { id: "pastor", name: "Taco al Pastor", price: 28, tag: "Clásico", desc: "Carne de trompo al carbón, piña asada, cilantro y cebolla en tortilla hecha a mano." },
    { id: "suadero", name: "Taco de Suadero", price: 32, tag: "Favorito", desc: "Suadero confitado suave picado al momento con toque de limón." },
    { id: "bistec", name: "Taco de Sirloin Asado", price: 38, tag: "", desc: "Corte de sirloin a la plancha sazonado con sal de grano." },
    { id: "campechano", name: "Taco Campechano", price: 36, tag: "Favorito", desc: "Combinación de sirloin con longaniza artesanal y chicharrón crujiente." },
  ],
  especiales: [
    { id: "gringa", name: "Gringa de Pastor", price: 85, tag: "Favorito", desc: "Dos tortillas de harina con abundante queso fundido, pastor y piña." },
    { id: "costra", name: "Costra de Sirloin", price: 95, tag: "Clásico", desc: "Queso gouda dorado a la plancha relleno de sirloin y aguacate." },
    { id: "volcan", name: "Volcán Especial", price: 48, tag: "", desc: "Tostada de maíz con queso gratinado y carne a elegir." },
    { id: "alambre", name: "Alambre Fogones (para 2)", price: 185, tag: "Para compartir", desc: "Pastor, sirloin, pimiento, cebolla, tocino y queso fundido con tortillas." },
  ],
  bebidas: [
    { id: "horchata", name: "Agua de Horchata 500 ml", price: 38, tag: "Hecha en casa", desc: "Arroz natural molido con canela y vainilla." },
    { id: "jamaica", name: "Agua de Jamaica Jengibre 500 ml", price: 38, tag: "", desc: "Infusión natural de flor de jamaica con toque fresco de jengibre." },
    { id: "refresco", name: "Refresco de Vidrio", price: 35, tag: "", desc: "Coca-Cola o sabores mexicanos bien fríos." },
  ],
  paquetes: [
    { id: "combo1", name: "Orden 5 Tacos al Pastor + Agua", price: 165, tag: "Individual", desc: "5 tacos al pastor completos más agua fresca de 500 ml." },
    { id: "combo2", name: "Charola Taquera (12 Tacos)", price: 290, tag: "Para compartir", desc: "12 tacos surtidos (pastor, suadero, campechano), cebollitas y 3 salsas." },
  ],
};

const ALL_DISHES = Object.values(MENU).flat();
const cart = new Map([["pastor", 3], ["horchata", 1]]);
let activeCat = "tacos";
let deliveryMode = "barra";

const menuGrid = document.getElementById("menuGrid");
const orderItems = document.getElementById("orderItems");
const orderTotal = document.getElementById("orderTotal");
const btnSendOrder = document.getElementById("btnSendOrder");
const btnCopyOrder = document.getElementById("btnCopyOrder");
const orderCustomer = document.getElementById("orderCustomer");
const orderAddress = document.getElementById("orderAddress");
const addressWrap = document.getElementById("addressWrap");
const orderFeedback = document.getElementById("orderFeedback");

function renderMenu() {
  const items = MENU[activeCat] || [];
  menuGrid.innerHTML = items.map((dish) => {
    const qty = cart.get(dish.id) || 0;
    return `
      <article class="dish-card">
        <div>
          <div class="dish-meta">
            <h3 class="dish-name">${dish.name}</h3>
            ${dish.tag ? `<span class="dish-tag">${dish.tag}</span>` : ""}
          </div>
          <p class="dish-desc">${dish.desc}</p>
        </div>
        <div class="dish-right">
          <span class="dish-price">$${dish.price} MXN</span>
          <button type="button" class="btn btn-red add-dish-btn" data-id="${dish.id}">
            + Agregar${qty ? ` (${qty})` : ""}
          </button>
        </div>
      </article>
    `;
  }).join("");

  menuGrid.querySelectorAll(".add-dish-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.id;
      cart.set(id, (cart.get(id) || 0) + 1);
      renderMenu();
      renderOrder();
    });
  });
}

function buildOrderMessage(totalMxn) {
  const lines = [];
  cart.forEach((qty, id) => {
    const dish = ALL_DISHES.find((d) => d.id === id);
    if (dish && qty > 0) lines.push(`- ${qty}x ${dish.name} ($${dish.price * qty} MXN)`);
  });
  const salsas = Array.from(document.querySelectorAll('input[name="salsa"]:checked')).map((el) => el.value);
  const customer = orderCustomer.value.trim() || "Cliente";
  const modeLabel = deliveryMode === "domicilio"
    ? `Envío a domicilio (${orderAddress.value.trim() || "dirección por confirmar"})`
    : "Recoger en barra";

  return [
    `Hola, soy ${customer}. Quiero hacer este pedido en Taquería Los Fogones:`,
    "",
    ...lines,
    "",
    `Salsas: ${salsas.length ? salsas.join(", ") : "Sin salsas"}`,
    `Entrega: ${modeLabel}`,
    `Total estimado: $${totalMxn} MXN`,
  ].join("\n");
}

function renderOrder() {
  let total = 0;
  let totalCount = 0;
  const rows = [];

  cart.forEach((qty, id) => {
    const dish = ALL_DISHES.find((d) => d.id === id);
    if (!dish || qty <= 0) return;
    total += dish.price * qty;
    totalCount += qty;
    rows.push(`
      <div class="order-line">
        <div>
          <div class="order-line-name">${dish.name}</div>
          <small>$${dish.price * qty} MXN</small>
        </div>
        <div class="qty-box">
          <button type="button" class="qty-btn" data-op="dec" data-id="${id}" aria-label="Quitar uno">-</button>
          <span>${qty}</span>
          <button type="button" class="qty-btn" data-op="inc" data-id="${id}" aria-label="Agregar uno">+</button>
        </div>
      </div>
    `);
  });

  orderItems.innerHTML = rows.length ? rows.join("") : `<p class="order-empty">Tu comanda está vacía. Agrega tacos o paquetes del menú.</p>`;
  orderTotal.textContent = `$${total} MXN`;
  document.getElementById("topCount").textContent = String(totalCount);

  const mobileBar = document.getElementById("mobileBar");
  mobileBar.hidden = totalCount === 0;
  document.getElementById("mobileBarCount").textContent = `${totalCount} producto${totalCount === 1 ? "" : "s"}`;
  document.getElementById("mobileBarTotal").textContent = `$${total} MXN`;

  if (totalCount > 0) {
    btnSendOrder.classList.remove("is-disabled");
    btnSendOrder.removeAttribute("aria-disabled");
    btnSendOrder.href = `https://wa.me/?text=${encodeURIComponent(buildOrderMessage(total))}`;
  } else {
    btnSendOrder.classList.add("is-disabled");
    btnSendOrder.setAttribute("aria-disabled", "true");
    btnSendOrder.href = "#comanda";
  }

  orderItems.querySelectorAll(".qty-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.id;
      const cur = cart.get(id) || 0;
      const next = btn.dataset.op === "inc" ? cur + 1 : cur - 1;
      if (next <= 0) cart.delete(id);
      else cart.set(id, next);
      renderMenu();
      renderOrder();
    });
  });
}

document.querySelectorAll(".tab-btn").forEach((tab) => {
  tab.addEventListener("click", () => {
    activeCat = tab.dataset.cat;
    document.querySelectorAll(".tab-btn").forEach((t) => {
      const active = t === tab;
      t.classList.toggle("is-active", active);
      t.setAttribute("aria-selected", active ? "true" : "false");
    });
    renderMenu();
  });
});

document.querySelectorAll(".mode-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    deliveryMode = btn.dataset.mode;
    document.querySelectorAll(".mode-btn").forEach((b) => b.classList.toggle("is-active", b === btn));
    addressWrap.hidden = deliveryMode !== "domicilio";
    renderOrder();
  });
});

document.querySelectorAll('input[name="salsa"]').forEach((el) => el.addEventListener("change", renderOrder));
orderCustomer.addEventListener("input", renderOrder);
orderAddress.addEventListener("input", renderOrder);

document.getElementById("btnClearOrder").addEventListener("click", () => {
  cart.clear();
  renderMenu();
  renderOrder();
});

btnCopyOrder.addEventListener("click", async () => {
  if (cart.size === 0) {
    orderFeedback.textContent = "Agrega al menos un platillo primero.";
    return;
  }
  const total = Array.from(cart.entries()).reduce((acc, [id, qty]) => {
    const dish = ALL_DISHES.find((d) => d.id === id);
    return acc + (dish ? dish.price * qty : 0);
  }, 0);
  try {
    await navigator.clipboard.writeText(buildOrderMessage(total));
    orderFeedback.textContent = "Comanda copiada al portapapeles.";
  } catch {
    orderFeedback.textContent = "No se pudo copiar automáticamente.";
  }
});

renderMenu();
renderOrder();
