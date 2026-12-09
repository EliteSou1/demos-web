/**
 * Taquería Los Fogones - Lógica de Comanda y Pedidos por WhatsApp
 * Vanilla JS sin dependencias externas
 */

// Teléfono de la taquería para pedidos por WhatsApp (formato internacional sin signos)
const TELEFONO_WHATSAPP = "525548190291";

// Catálogo del día: Trompo, Cazuelas y Bebidas
const MENU_DEL_DIA = [
  {
    id: "trompo-pastor",
    categoria: "trompo",
    nombre: "Tacos al Pastor Tradicional",
    precio: 22,
    descripcion: "Marinado en achiote de la casa, asado al carbón con piña asada y cilantro fresco.",
    disponibilidad: "Hirviendo en el trompo",
    dispClase: "disp-caliente",
    opcionesPermitidas: ["Con todo", "Sin verdura", "Con piña", "Con copia"]
  },
  {
    id: "cazuela-suadero",
    categoria: "cazuelas",
    nombre: "Suadero en Cazuela Confitado",
    precio: 25,
    descripcion: "Cocción lenta de 6 horas en manteca aromática, picado fino al momento de servir.",
    disponibilidad: "Cazuela recién montada",
    dispClase: "disp-caliente",
    opcionesPermitidas: ["Con todo", "Sin verdura", "Bien dorado", "Con copia"]
  },
  {
    id: "cazuela-chicharron",
    categoria: "cazuelas",
    nombre: "Chicharrón Prensado en Salsa Verde",
    precio: 24,
    descripcion: "Guisado casero en salsa verde cocida con tomatillo milpero, cilantro y epazote.",
    disponibilidad: "Últimas 10 porciones",
    dispClase: "disp-pocas",
    opcionesPermitidas: ["Con todo", "Sin cebolla", "Con copia", "Poco picante"]
  },
  {
    id: "cazuela-tinga",
    categoria: "cazuelas",
    nombre: "Tinga de Res de la Abuela",
    precio: 26,
    descripcion: "Falda de res deshebrada en caldillo de jitomate asado y un toque sutil de chipotle.",
    disponibilidad: "Cazuela humeante",
    dispClase: "disp-caliente",
    opcionesPermitidas: ["Con todo", "Sin cebolla", "Con crema", "Con copia"]
  },
  {
    id: "cazuela-rajas",
    categoria: "cazuelas",
    nombre: "Rajas Poblanas con Crema y Elote",
    precio: 23,
    descripcion: "Chiles poblanos tatemados al carbón, granos tiernos de elote y crema de rancho.",
    disponibilidad: "Disponible",
    dispClase: "disp-caliente",
    opcionesPermitidas: ["Con copia", "Sin crema", "Con queso"]
  },
  {
    id: "asador-bistec",
    categoria: "trompo",
    nombre: "Bistec al Carbón de Mezquite",
    precio: 26,
    descripcion: "Corte de res suave asado al momento a fuego vivo, acompañado de cebollita cambray.",
    disponibilidad: "Al momento",
    dispClase: "disp-caliente",
    opcionesPermitidas: ["Con todo", "Sin verdura", "Con queso", "Con copia"]
  },
  {
    id: "bebida-horchata",
    categoria: "bebidas",
    nombre: "Agua de Horchata Artesanal 1L",
    precio: 35,
    descripcion: "Elaborada con arroz, canela de Ceilán y leche condensada. Servida bien helada.",
    disponibilidad: "En vitrolero con hielo",
    dispClase: "disp-fria",
    opcionesPermitidas: ["Con hielo", "Sin hielo"]
  },
  {
    id: "bebida-boing",
    categoria: "bebidas",
    nombre: "Boing de Vidrio 355ml (Mango / Guayaba)",
    precio: 25,
    descripcion: "El clásico refresco de pulpa de fruta en botella de vidrio retornable.",
    disponibilidad: "Nevera a 2°C",
    dispClase: "disp-fria",
    opcionesPermitidas: ["Sabor Mango", "Sabor Guayaba"]
  },
  {
    id: "bebida-coca",
    categoria: "bebidas",
    nombre: "Coca-Cola Mexicana de Vidrio 500ml",
    precio: 30,
    descripcion: "Endulzada con azúcar de caña en presentación de botella de medio litro.",
    disponibilidad: "Nevera a 2°C",
    dispClase: "disp-fria",
    opcionesPermitidas: ["Bien fría"]
  }
];

// Estado global de la comanda
const estadoApp = {
  filtroActual: "todos",
  partidasComanda: [], // { id, itemId, nombre, precio, cantidad, opciones: [] }
  tipoEntrega: "domicilio", // "domicilio" | "recoger"
  estadoSimulado: null // "loading" | "empty" | "error" | "success" | null
};

// ==========================================================================
// INICIALIZACIÓN
// ==========================================================================

document.addEventListener("DOMContentLoaded", () => {
  inicializarReloj();
  detectarParametrosURL();
  configurarEventos();
  renderizarMenu();
  actualizarVistaComanda();
});

// Reloj continuo de comanda
function inicializarReloj() {
  const elReloj = document.getElementById("reloj-comanda");
  const elFolio = document.getElementById("folio-display");
  
  function actualizar() {
    const ahora = new Date();
    const horas = String(ahora.getHours()).padStart(2, "0");
    const minutos = String(ahora.getMinutes()).padStart(2, "0");
    if (elReloj) elReloj.textContent = `${horas}:${minutos} HRS`;
  }
  
  // Folio basado en la fecha del día
  const fecha = new Date();
  const diaMes = String(fecha.getDate()).padStart(2, "0");
  const numRandom = Math.floor(100 + Math.random() * 900);
  if (elFolio) elFolio.textContent = `FOLIO: #CF-${diaMes}${numRandom.toString().slice(-2)}`;
  
  actualizar();
  setInterval(actualizar, 30000);
}

// Detección de ?estado=... en la URL
function detectarParametrosURL() {
  const params = new URLSearchParams(window.location.search);
  const estadoParam = params.get("estado");
  if (estadoParam && ["loading", "empty", "error", "success"].includes(estadoParam.toLowerCase())) {
    aplicarModoEstado(estadoParam.toLowerCase());
  }
}

// Configuración de escuchadores de eventos
function configurarEventos() {
  // Filtros de categoría
  const botonesFiltro = document.querySelectorAll(".btn-filtro");
  botonesFiltro.forEach(btn => {
    btn.addEventListener("click", () => {
      botonesFiltro.forEach(b => {
        b.classList.remove("activo");
        b.setAttribute("aria-pressed", "false");
      });
      btn.classList.add("activo");
      btn.setAttribute("aria-pressed", "true");
      estadoApp.filtroActual = btn.getAttribute("data-filtro");
      renderizarMenu();
    });
  });

  // Selector de tipo de entrega (Domicilio vs Recoger)
  const radioDomicilio = document.getElementById("radio-domicilio");
  const radioRecoger = document.getElementById("radio-recoger");
  const bloqueDireccion = document.getElementById("bloque-direccion");
  const inputDireccion = document.getElementById("cliente-direccion");

  function actualizarEntrega() {
    if (radioDomicilio.checked) {
      estadoApp.tipoEntrega = "domicilio";
      bloqueDireccion.classList.remove("vista-oculta");
      inputDireccion.setAttribute("required", "required");
    } else {
      estadoApp.tipoEntrega = "recoger";
      bloqueDireccion.classList.add("vista-oculta");
      inputDireccion.removeAttribute("required");
    }
  }

  if (radioDomicilio && radioRecoger) {
    radioDomicilio.addEventListener("change", actualizarEntrega);
    radioRecoger.addEventListener("change", actualizarEntrega);
  }

  // Formulario principal de pedido
  const formPedido = document.getElementById("formulario-pedido");
  if (formPedido) {
    formPedido.addEventListener("submit", manejarEnvioComanda);
  }

  // Botón reintentar en estado de error
  const btnReintentar = document.getElementById("btn-reintentar-menu");
  if (btnReintentar) {
    btnReintentar.addEventListener("click", () => {
      aplicarModoEstado("normal");
    });
  }

  // Botón armar otra comanda tras éxito
  const btnReset = document.getElementById("btn-nueva-comanda");
  if (btnReset) {
    btnReset.addEventListener("click", () => {
      estadoApp.partidasComanda = [];
      aplicarModoEstado("normal");
      actualizarVistaComanda();
    });
  }

  // Barra de pruebas rápidas en el pie de página
  const botonesPrueba = document.querySelectorAll("[data-set-estado]");
  botonesPrueba.forEach(btn => {
    btn.addEventListener("click", () => {
      const estado = btn.getAttribute("data-set-estado");
      const url = new URL(window.location);
      if (estado === "normal") {
        url.searchParams.delete("estado");
      } else {
        url.searchParams.set("estado", estado);
      }
      window.history.replaceState({}, "", url);
      aplicarModoEstado(estado);
    });
  });
}

// ==========================================================================
// RENDERIZADO DEL MENÚ DE ESPECIALIDADES
// ==========================================================================

function renderizarMenu() {
  const contenedorGrid = document.getElementById("grid-platillos");
  if (!contenedorGrid) return;

  contenedorGrid.innerHTML = "";

  const platillosFiltrados = estadoApp.filtroActual === "todos"
    ? MENU_DEL_DIA
    : MENU_DEL_DIA.filter(p => p.categoria === estadoApp.filtroActual);

  platillosFiltrados.forEach(platillo => {
    const tarjeta = document.createElement("article");
    tarjeta.className = "tarjeta-platillo";
    tarjeta.setAttribute("data-id", platillo.id);

    // Opciones iniciales por defecto: la primera opción está marcada
    const opcionesHTML = platillo.opcionesPermitidas.map((opc, idx) => `
      <button type="button" 
              class="btn-opcion-tag ${idx === 0 ? 'seleccionada' : ''}" 
              data-opcion="${opc}"
              aria-pressed="${idx === 0 ? 'true' : 'false'}">
        ${opc}
      </button>
    `).join("");

    tarjeta.innerHTML = `
      <div>
        <div class="tarjeta-cabecera">
          <div>
            <h3 class="platillo-nombre">${platillo.nombre}</h3>
            <span class="etiqueta-disponibilidad ${platillo.dispClase}">${platillo.disponibilidad}</span>
          </div>
          <span class="platillo-precio">$${platillo.precio.toFixed(2)}</span>
        </div>
        <p class="platillo-descripcion mt-2">${platillo.descripcion}</p>
        <div class="mt-2">
          <span style="font-size: 0.7rem; color: #8C7F72; font-family: var(--fuente-comanda);">PREPARACIÓN:</span>
          <div class="opciones-preparacion" role="group" aria-label="Opciones de preparación para ${platillo.nombre}">
            ${opcionesHTML}
          </div>
        </div>
      </div>
      
      <button type="button" class="btn-agregar" data-agregar-id="${platillo.id}">
        <span aria-hidden="true">+</span> AGREGAR A LA COMANDA
      </button>
    `;

    // Interacción de etiquetas de opción (toggle selección múltiple ligera)
    const botonesOpciones = tarjeta.querySelectorAll(".btn-opcion-tag");
    botonesOpciones.forEach(btnOpc => {
      btnOpc.addEventListener("click", () => {
        btnOpc.classList.toggle("seleccionada");
        const estaSeleccionada = btnOpc.classList.contains("seleccionada");
        btnOpc.setAttribute("aria-pressed", estaSeleccionada ? "true" : "false");
      });
    });

    // Botón agregar al talonario
    const btnAgregar = tarjeta.querySelector(".btn-agregar");
    btnAgregar.addEventListener("click", () => {
      const opcionesSeleccionadas = Array.from(tarjeta.querySelectorAll(".btn-opcion-tag.seleccionada"))
        .map(b => b.getAttribute("data-opcion"));
      
      agregarAComanda(platillo, opcionesSeleccionadas);
    });

    contenedorGrid.appendChild(tarjeta);
  });
}

// ==========================================================================
// GESTIÓN DEL TALONARIO DE COMANDA (ELEMENTO PROTAGONISTA)
// ==========================================================================

function agregarAComanda(platillo, opciones) {
  // Llave única para agrupar partidas idénticas (mismo taco + mismas opciones)
  const llaveOpciones = [...opciones].sort().join(", ");
  const partidaExistente = estadoApp.partidasComanda.find(p => 
    p.itemId === platillo.id && p.llaveOpciones === llaveOpciones
  );

  let esNuevo = false;

  if (partidaExistente) {
    partidaExistente.cantidad += 1;
  } else {
    esNuevo = true;
    estadoApp.partidasComanda.push({
      id: "p_" + Date.now() + "_" + Math.random().toString(36).substr(2, 4),
      itemId: platillo.id,
      nombre: platillo.nombre,
      precio: platillo.precio,
      cantidad: 1,
      opciones: opciones,
      llaveOpciones: llaveOpciones,
      esReciente: true
    });
  }

  // Si estábamos en un modo de estado artificial, volvemos a la vista normal
  const estadoExito = document.getElementById("estado-exito-pedido");
  if (estadoExito && !estadoExito.classList.contains("vista-oculta")) {
    estadoExito.classList.add("vista-oculta");
  }

  actualizarVistaComanda(esNuevo);
}

function cambiarCantidad(partidaId, delta) {
  const idx = estadoApp.partidasComanda.findIndex(p => p.id === partidaId);
  if (idx === -1) return;

  estadoApp.partidasComanda[idx].cantidad += delta;

  if (estadoApp.partidasComanda[idx].cantidad <= 0) {
    estadoApp.partidasComanda.splice(idx, 1);
  }

  actualizarVistaComanda(false);
}

function actualizarVistaComanda(conAnimacion = false) {
  const panelVacio = document.getElementById("estado-comanda-vacia");
  const listaComanda = document.getElementById("lista-comanda");
  const elTotalPiezas = document.getElementById("total-piezas");
  const elTotalPrecio = document.getElementById("total-precio");
  const btnEnviar = document.getElementById("btn-enviar-whatsapp");

  if (!listaComanda || !panelVacio) return;

  if (estadoApp.partidasComanda.length === 0) {
    panelVacio.classList.remove("vista-oculta");
    listaComanda.classList.add("vista-oculta");
    if (elTotalPiezas) elTotalPiezas.textContent = "0 piezas";
    if (elTotalPrecio) elTotalPrecio.textContent = "$0.00 MXN";
    
    // Sincronizar barra flotante móvil
    const elMovilPiezas = document.getElementById("movil-piezas");
    const elMovilTotal = document.getElementById("movil-total");
    if (elMovilPiezas) elMovilPiezas.textContent = "0 piezas";
    if (elMovilTotal) elMovilTotal.textContent = "$0.00 MXN";

    if (btnEnviar) {
      btnEnviar.disabled = true;
      btnEnviar.style.opacity = "0.55";
      btnEnviar.style.cursor = "not-allowed";
    }
    return;
  }

  panelVacio.classList.add("vista-oculta");
  listaComanda.classList.remove("vista-oculta");
  if (btnEnviar) {
    btnEnviar.disabled = false;
    btnEnviar.style.opacity = "1";
    btnEnviar.style.cursor = "pointer";
  }

  listaComanda.innerHTML = "";

  let totalPiezas = 0;
  let totalPrecio = 0;

  estadoApp.partidasComanda.forEach(partida => {
    const subtotal = partida.precio * partida.cantidad;
    totalPiezas += partida.cantidad;
    totalPrecio += subtotal;

    const li = document.createElement("li");
    // Clase con MOVIMIENTO FIRMA si es una partida recién sellada
    li.className = `item-comanda ${partida.esReciente && conAnimacion ? 'item-ticket-nuevo' : ''}`;
    partida.esReciente = false;

    const textoOpciones = partida.opciones.length > 0 
      ? `(${partida.opciones.join(", ")})` 
      : "(Al gusto del taquero)";

    li.innerHTML = `
      <div class="item-comanda-principal">
        <div class="item-info">
          <span class="item-nombre">${partida.nombre}</span>
        </div>
        <div class="item-controles">
          <button type="button" class="btn-contador" data-accion="restar" data-id="${partida.id}" aria-label="Disminuir un taco">-</button>
          <span class="cantidad-valor" aria-label="${partida.cantidad} piezas">${partida.cantidad}</span>
          <button type="button" class="btn-contador" data-accion="sumar" data-id="${partida.id}" aria-label="Aumentar un taco">+</button>
        </div>
      </div>
      <div class="item-comanda-principal">
        <span class="item-detalles-opciones">${textoOpciones}</span>
        <span class="item-subtotal">$${subtotal.toFixed(2)}</span>
      </div>
    `;

    // Escuchadores de botones de cantidad
    const btnRestar = li.querySelector('[data-accion="restar"]');
    const btnSumar = li.querySelector('[data-accion="sumar"]');

    btnRestar.addEventListener("click", () => cambiarCantidad(partida.id, -1));
    btnSumar.addEventListener("click", () => cambiarCantidad(partida.id, 1));

    listaComanda.appendChild(li);
  });

  if (elTotalPiezas) elTotalPiezas.textContent = `${totalPiezas} piezas`;
  if (elTotalPrecio) elTotalPrecio.textContent = `$${totalPrecio.toFixed(2)} MXN`;

  // Sincronizar barra flotante móvil
  const elMovilPiezas = document.getElementById("movil-piezas");
  const elMovilTotal = document.getElementById("movil-total");
  if (elMovilPiezas) elMovilPiezas.textContent = `${totalPiezas} piezas`;
  if (elMovilTotal) elMovilTotal.textContent = `$${totalPrecio.toFixed(2)} MXN`;
}

// ==========================================================================
// CONSTRUCCIÓN Y DISPARO DE COMANDA POR WHATSAPP
// ==========================================================================

function manejarEnvioComanda(e) {
  e.preventDefault();

  if (estadoApp.partidasComanda.length === 0) {
    alert("¡Tu comanda está vacía! Agrega al menos un taco del trompo o cazuela antes de enviar.");
    return;
  }

  const nombreCliente = document.getElementById("cliente-nombre").value.trim() || "Vecino de la colonia";
  const direccionCliente = document.getElementById("cliente-direccion").value.trim();
  const notasTaquero = document.getElementById("cliente-notas").value.trim();
  const elFolio = document.getElementById("folio-display").textContent;

  // Validación si es a domicilio
  if (estadoApp.tipoEntrega === "domicilio" && !direccionCliente) {
    alert("Por favor anota tu dirección o entrecalles para que el repartidor sepa dónde llegar.");
    document.getElementById("cliente-direccion").focus();
    return;
  }

  // Cálculo de totales
  let totalPiezas = 0;
  let totalPrecio = 0;
  const lineasComanda = estadoApp.partidasComanda.map(p => {
    const sub = p.precio * p.cantidad;
    totalPiezas += p.cantidad;
    totalPrecio += sub;
    const opc = p.opciones.length > 0 ? ` [${p.opciones.join(", ")}]` : "";
    return `• ${p.cantidad}x ${p.nombre}${opc} - $${sub.toFixed(2)}`;
  });

  const textoModalidad = estadoApp.tipoEntrega === "domicilio"
    ? `🛵 A Domicilio: ${direccionCliente}`
    : `🥡 Paso a Recoger a la taquería`;

  // Formateo del mensaje con estructura limpia y legible
  const mensajeWhatsApp = [
    `🌮 *NUEVA COMANDA - TAQUERÍA LOS FOGONES*`,
    `📋 *${elFolio}*`,
    `----------------------------------------`,
    `👤 *Cliente:* ${nombreCliente}`,
    `📍 *Modalidad:* ${textoModalidad}`,
    `----------------------------------------`,
    `🍽️ *DETALLE DE PLATILLOS (${totalPiezas} pzs):*`,
    lineasComanda.join("\n"),
    `----------------------------------------`,
    `💰 *TOTAL A PAGAR: $${totalPrecio.toFixed(2)} MXN*`,
    notasTaquero ? `📝 *Instrucciones:* ${notasTaquero}` : null,
    `----------------------------------------`,
    `¡Confirmar pedido y tiempo estimado de preparación, por favor!`
  ].filter(Boolean).join("\n");

  const urlWhatsApp = `https://api.whatsapp.com/send?phone=${TELEFONO_WHATSAPP}&text=${encodeURIComponent(mensajeWhatsApp)}`;

  // Disparar ventana o pestaña externa
  window.open(urlWhatsApp, "_blank");

  // Mostrar estado de éxito en el panel del talonario
  const formComanda = document.getElementById("formulario-pedido");
  const listaComanda = document.getElementById("lista-comanda");
  const bloqueTotales = document.getElementById("bloque-totales");
  const estadoExito = document.getElementById("estado-exito-pedido");
  const resumenConfirmacion = document.getElementById("resumen-confirmacion");
  const enlaceDirectoWA = document.getElementById("enlace-directo-wa");

  if (formComanda) formComanda.classList.add("vista-oculta");
  if (listaComanda) listaComanda.classList.add("vista-oculta");
  if (bloqueTotales) bloqueTotales.classList.add("vista-oculta");
  
  if (estadoExito) {
    estadoExito.classList.remove("vista-oculta");
    if (resumenConfirmacion) {
      resumenConfirmacion.textContent = `Comanda #${elFolio} para ${nombreCliente} por un total de $${totalPrecio.toFixed(2)} MXN lista para despacho.`;
    }
    if (enlaceDirectoWA) {
      enlaceDirectoWA.href = urlWhatsApp;
    }
  }
}

// ==========================================================================
// CONTROLADOR DE ESTADOS (LOADING, EMPTY, ERROR, SUCCESS, NORMAL)
// ==========================================================================

function aplicarModoEstado(modo) {
  const gridPlatillos = document.getElementById("grid-platillos");
  const loadingMenu = document.getElementById("estado-loading-menu");
  const errorMenu = document.getElementById("estado-error-menu");
  
  const panelVacio = document.getElementById("estado-comanda-vacia");
  const listaComanda = document.getElementById("lista-comanda");
  const bloqueTotales = document.getElementById("bloque-totales");
  const formComanda = document.getElementById("formulario-pedido");
  const estadoExito = document.getElementById("estado-exito-pedido");

  // Reset visual base
  if (gridPlatillos) gridPlatillos.classList.remove("vista-oculta");
  if (loadingMenu) loadingMenu.classList.add("vista-oculta");
  if (errorMenu) errorMenu.classList.add("vista-oculta");
  if (estadoExito) estadoExito.classList.add("vista-oculta");
  if (formComanda) formComanda.classList.remove("vista-oculta");
  if (bloqueTotales) bloqueTotales.classList.remove("vista-oculta");

  switch (modo) {
    case "loading":
      if (gridPlatillos) gridPlatillos.classList.add("vista-oculta");
      if (loadingMenu) loadingMenu.classList.remove("vista-oculta");
      break;

    case "error":
      if (gridPlatillos) gridPlatillos.classList.add("vista-oculta");
      if (errorMenu) errorMenu.classList.remove("vista-oculta");
      break;

    case "empty":
      estadoApp.partidasComanda = [];
      actualizarVistaComanda();
      break;

    case "success":
      // Cargar un pedido de prueba si está vacío para mostrar el éxito verídico
      if (estadoApp.partidasComanda.length === 0) {
        estadoApp.partidasComanda = [
          {
            id: "test_1",
            itemId: "trompo-pastor",
            nombre: "Tacos al Pastor Tradicional",
            precio: 22,
            cantidad: 3,
            opciones: ["Con todo", "Con piña"]
          },
          {
            id: "test_2",
            itemId: "bebida-horchata",
            nombre: "Agua de Horchata Artesanal 1L",
            precio: 35,
            cantidad: 1,
            opciones: ["Con hielo"]
          }
        ];
      }
      if (formComanda) formComanda.classList.add("vista-oculta");
      if (listaComanda) listaComanda.classList.add("vista-oculta");
      if (bloqueTotales) bloqueTotales.classList.add("vista-oculta");
      if (panelVacio) panelVacio.classList.add("vista-oculta");
      if (estadoExito) {
        estadoExito.classList.remove("vista-oculta");
        const enlaceDirectoWA = document.getElementById("enlace-directo-wa");
        if (enlaceDirectoWA) enlaceDirectoWA.href = `https://api.whatsapp.com/send?phone=${TELEFONO_WHATSAPP}&text=Prueba%20de%20comanda`;
      }
      break;

    case "normal":
    default:
      // Si la comanda está vacía, poblamos una muestra para que no se vea desierto de inicio
      if (estadoApp.partidasComanda.length === 0) {
        estadoApp.partidasComanda = [
          {
            id: "ini_1",
            itemId: "trompo-pastor",
            nombre: "Tacos al Pastor Tradicional",
            precio: 22,
            cantidad: 3,
            opciones: ["Con todo", "Con piña"],
            esReciente: false
          },
          {
            id: "ini_2",
            itemId: "cazuela-suadero",
            nombre: "Suadero en Cazuela Confitado",
            precio: 25,
            cantidad: 2,
            opciones: ["Con todo", "Con copia"],
            esReciente: false
          }
        ];
      }
      renderizarMenu();
      actualizarVistaComanda();
      break;
  }
}
