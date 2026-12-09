// @ts-check

/**
 * @typedef {Object} Course
 * @property {string} id
 * @property {string} name
 * @property {number} maxDepth
 * @property {number} days
 * @property {number} price
 * @property {string} ata
 * @property {string} dives
 * @property {string} ratio
 * @property {string} cert
 * @property {string} nextDeparture
 * @property {number} slotsAvailable
 */

/** @type {Course[]} */
const COURSES_DATA = [
  {
    id: "discover-scuba",
    name: "Bautizo Discover Scuba (Inmersión de 1 día)",
    maxDepth: 12,
    days: 1,
    price: 145,
    ata: "2.2 ATA",
    dives: "1 práctica de respiración en caleta protegida + 1 inmersión guiada en arrecife somero",
    ratio: "Máximo 2 buzos por instructor",
    cert: "Experiencia supervisada de iniciación; perfecta si estás de paso y tienes solo 24 h en la isla.",
    nextDeparture: "Hoy 13:30 h o Mañana 08:00 h",
    slotsAvailable: 3
  },
  {
    id: "open-water",
    name: "Open Water Diver (Licencia Internacional Oficial)",
    maxDepth: 18,
    days: 3,
    price: 460,
    ata: "2.8 ATA",
    dives: "2 sesiones de aguas confinadas + 4 inmersiones en arrecifes de barrera desde embarcación",
    ratio: "Máximo 4 alumnos por instructor en agua",
    cert: "Licencia PADI / SSI para bucear hasta 18 metros en cualquier océano del mundo sin supervisión profesional.",
    nextDeparture: "Mañana 08:00 h",
    slotsAvailable: 2
  },
  {
    id: "advanced-adventurer",
    name: "Advanced Open Water (Aventura y Profundidad)",
    maxDepth: 30,
    days: 2,
    price: 390,
    ata: "4.0 ATA",
    dives: "5 inmersiones de especialidad: Profunda, Navegación subacuática, Buceo en corrientes, Barco hundido y Flotabilidad neutra",
    ratio: "Máximo 4 buzos por instructor",
    cert: "Habilitación internacional para descender a -30 metros y acceder a buceos nocturnos en cualquier país.",
    nextDeparture: "Jueves 08:00 h",
    slotsAvailable: 1
  },
  {
    id: "deep-nitrox",
    name: "Especialidad Buceo Profundo + Aire Enriquecido Nitrox",
    maxDepth: 40,
    days: 2,
    price: 420,
    ata: "5.0 ATA",
    dives: "4 inmersiones en pared vertical con análisis de mezclas EANx (32% y 36%) y paradas profundas",
    ratio: "Máximo 3 buzos por instructor técnico",
    cert: "Límite absoluto del buceo recreativo (-40 m) y certificación Nitrox para estancias de fondo prolongadas.",
    nextDeparture: "Sábado 07:30 h",
    slotsAvailable: 2
  }
];

// Estado de la aplicación
const state = {
  selectedDepth: "all",
  maxDays: 99,
  isLoading: false,
  hasError: false,
  selectedCourseId: "open-water"
};

// Selectores del DOM
const coursesContainer = document.getElementById("courses-container");
const depthStops = document.querySelectorAll(".depth-stop");
const travelDaysFilter = /** @type {HTMLSelectElement} */ (document.getElementById("travel-days-filter"));
const btnSimLoading = document.getElementById("btn-sim-loading");
const btnSimError = document.getElementById("btn-sim-error");
const readoutAta = document.getElementById("readout-ata");
const readoutBar = document.getElementById("readout-bar");

const bookingForm = /** @type {HTMLFormElement} */ (document.getElementById("booking-form"));
const courseSelect = /** @type {HTMLSelectElement} */ (document.getElementById("course-select"));
const startDateInput = /** @type {HTMLInputElement} */ (document.getElementById("start-date"));
const flightDateInput = /** @type {HTMLInputElement} */ (document.getElementById("flight-date"));
const formFeedback = document.getElementById("form-feedback");
const submitBookingBtn = /** @type {HTMLButtonElement} */ (document.getElementById("submit-booking-btn"));

const summaryCourseName = document.getElementById("summary-course-name");
const summaryCourseSpecs = document.getElementById("summary-course-specs");
const summaryCoursePrice = document.getElementById("summary-course-price");

/**
 * Establece fechas iniciales predeterminadas razonables (mañana y 4 días después)
 */
function initializeDefaultDates() {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const flightDate = new Date();
  flightDate.setDate(flightDate.getDate() + 5);

  const format = (/** @type {Date} */ d) => d.toISOString().split("T")[0];
  if (startDateInput) {
    startDateInput.value = format(tomorrow);
    startDateInput.min = format(tomorrow);
  }
  if (flightDateInput) {
    flightDateInput.value = format(flightDate);
    flightDateInput.min = format(tomorrow);
  }
}

/**
 * Renderiza el estado de carga (Skeletons)
 */
function renderSkeletonState() {
  if (!coursesContainer) return;
  coursesContainer.setAttribute("aria-busy", "true");
  coursesContainer.innerHTML = `
    <div class="skeleton-entry" aria-label="Cargando disponibilidad de cursos...">
      <div class="skeleton-bar skeleton-bar--title"></div>
      <div class="skeleton-bar"></div>
      <div class="skeleton-bar skeleton-bar--short"></div>
    </div>
    <div class="skeleton-entry" aria-hidden="true">
      <div class="skeleton-bar skeleton-bar--title"></div>
      <div class="skeleton-bar"></div>
      <div class="skeleton-bar skeleton-bar--short"></div>
    </div>
  `;
}

/**
 * Renderiza el estado vacío (Empty State)
 */
function renderEmptyState() {
  if (!coursesContainer) return;
  coursesContainer.setAttribute("aria-busy", "false");
  coursesContainer.innerHTML = `
    <div class="state-box" role="status">
      <h3>No hay salidas compatibles con estos filtros</h3>
      <p>Ningún programa de ${state.selectedDepth === "all" ? "ninguna cota" : `cota -${state.selectedDepth} m`} puede completarse en ${state.maxDays} día(s). El buceo seguro en cotas profundas requiere días adicionales de aclimatación y prácticas de descompresión.</p>
      <button type="button" class="btn-ghost" id="btn-reset-filters">Restablecer filtros de bitácora</button>
    </div>
  `;

  const resetBtn = document.getElementById("btn-reset-filters");
  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      state.selectedDepth = "all";
      state.maxDays = 99;
      if (travelDaysFilter) travelDaysFilter.value = "99";
      updateDepthButtonsUI();
      renderCourses();
    });
  }
}

/**
 * Renderiza el estado de error de conexión/radio
 */
function renderErrorState() {
  if (!coursesContainer) return;
  coursesContainer.setAttribute("aria-busy", "false");
  coursesContainer.innerHTML = `
    <div class="state-box state-box--error" role="alert">
      <h3>Fallo de telemetría de muelle</h3>
      <p>No se pudo sincronizar el libro de registros de la embarcación por interferencia de radio marina VHF. Los cupos mostrados podrían no estar actualizados.</p>
      <button type="button" class="btn-smb" id="btn-retry-radio">Reintentar enlace con el muelle</button>
    </div>
  `;

  const retryBtn = document.getElementById("btn-retry-radio");
  if (retryBtn) {
    retryBtn.addEventListener("click", () => {
      state.hasError = false;
      renderSkeletonState();
      setTimeout(() => {
        renderCourses();
      }, 600);
    });
  }
}

/**
 * Renderiza la lista activa de cursos
 */
function renderCourses() {
  if (!coursesContainer) return;

  if (state.hasError) {
    renderErrorState();
    return;
  }

  // Filtrado de cursos
  const filtered = COURSES_DATA.filter((c) => {
    const matchesDepth = state.selectedDepth === "all" || c.maxDepth === Number(state.selectedDepth);
    const matchesDays = c.days <= state.maxDays;
    return matchesDepth && matchesDays;
  });

  if (filtered.length === 0) {
    renderEmptyState();
    return;
  }

  coursesContainer.setAttribute("aria-busy", "false");
  coursesContainer.innerHTML = filtered.map((course) => {
    return `
      <article class="course-slate-entry" id="course-card-${course.id}" data-course-id="${course.id}">
        <div class="course-slate-entry__header">
          <div>
            <span class="course-depth-tag">Cota máxima: -${course.maxDepth} m (${course.ata})</span>
            <h3 class="course-title">${course.name}</h3>
          </div>
          <div class="course-price-block">
            <span class="course-price">$${course.price} USD</span>
            <span class="course-price-note">Tarifa final · Equipo incluido</span>
          </div>
        </div>

        <p class="course-description">${course.cert}</p>

        <table class="course-specs-table" aria-label="Detalles operativos del curso ${course.name}">
          <thead>
            <tr>
              <th scope="col">Duración en viaje</th>
              <th scope="col">Inmersiones en mar</th>
              <th scope="col">Ratio buzo/instructor</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>${course.days} ${course.days === 1 ? "día completo" : "días consecutivos"}</td>
              <td>${course.dives}</td>
              <td>${course.ratio}</td>
            </tr>
          </tbody>
        </table>

        <div class="course-footer">
          <div class="next-boat-departure">
            <span>Próxima zarpada:</span> <strong>${course.nextDeparture}</strong>
            <span class="field-hint">(${course.slotsAvailable} plazas disponibles)</span>
          </div>
          <button type="button" class="btn-smb btn-choose-course" data-course-id="${course.id}">
            Anotar este curso en el manifiesto
          </button>
        </div>
      </article>
    `;
  }).join("");

  // Conectar botones de selección de curso
  const chooseButtons = coursesContainer.querySelectorAll(".btn-choose-course");
  chooseButtons.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const target = /** @type {HTMLElement} */ (e.currentTarget);
      const courseId = target.getAttribute("data-course-id");
      if (courseId) {
        selectCourse(courseId, true);
      }
    });
  });
}

/**
 * Actualiza los botones de la columna batimétrica
 */
function updateDepthButtonsUI() {
  depthStops.forEach((btn) => {
    const depth = btn.getAttribute("data-depth");
    const isActive = depth === state.selectedDepth;
    btn.classList.toggle("is-active", isActive);
    btn.setAttribute("aria-selected", isActive ? "true" : "false");
  });

  // Actualizar telemetría de presión
  if (readoutAta && readoutBar) {
    switch (state.selectedDepth) {
      case "12":
        readoutAta.textContent = "2.2 ATA (-12 m)";
        readoutBar.textContent = "50 bar reserva estándar";
        break;
      case "18":
        readoutAta.textContent = "2.8 ATA (-18 m)";
        readoutBar.textContent = "50 bar reserva obligatoria";
        break;
      case "30":
        readoutAta.textContent = "4.0 ATA (-30 m)";
        readoutBar.textContent = "70 bar cota profunda";
        break;
      case "40":
        readoutAta.textContent = "5.0 ATA (-40 m)";
        readoutBar.textContent = "80 bar parada obligatoria";
        break;
      default:
        readoutAta.textContent = "1.0 – 5.0 ATA";
        readoutBar.textContent = "50 bar en superficie";
    }
  }
}

/**
 * Selecciona un curso y sincroniza el formulario y resumen
 * @param {string} courseId 
 * @param {boolean} shouldScrollToForm 
 */
function selectCourse(courseId, shouldScrollToForm = false) {
  state.selectedCourseId = courseId;
  const course = COURSES_DATA.find((c) => c.id === courseId);
  if (!course) return;

  if (courseSelect) {
    courseSelect.value = courseId;
  }

  if (summaryCourseName) {
    summaryCourseName.textContent = course.name;
  }
  if (summaryCourseSpecs) {
    summaryCourseSpecs.textContent = `-${course.maxDepth} m máx · ${course.days} días (${course.dives})`;
  }
  if (summaryCoursePrice) {
    summaryCoursePrice.textContent = `$${course.price} USD por buzo`;
  }

  if (shouldScrollToForm) {
    const manifestSection = document.getElementById("manifiesto-reserva");
    if (manifestSection) {
      manifestSection.scrollIntoView({ behavior: "smooth" });
    }
    const nameInput = document.getElementById("traveler-name");
    if (nameInput) {
      setTimeout(() => nameInput.focus(), 400);
    }
  }
}

/**
 * Configura oyentes de eventos
 */
function setupEventListeners() {
  // Botones de cota de profundidad
  depthStops.forEach((btn) => {
    btn.addEventListener("click", () => {
      const depth = btn.getAttribute("data-depth");
      if (depth) {
        state.selectedDepth = depth;
        updateDepthButtonsUI();
        renderCourses();
      }
    });
  });

  // Selector de días libres
  if (travelDaysFilter) {
    travelDaysFilter.addEventListener("change", () => {
      state.maxDays = Number(travelDaysFilter.value);
      renderCourses();
    });
  }

  // Simuladores de estados
  if (btnSimLoading) {
    btnSimLoading.addEventListener("click", () => {
      state.hasError = false;
      renderSkeletonState();
      setTimeout(() => {
        renderCourses();
      }, 1000);
    });
  }

  if (btnSimError) {
    btnSimError.addEventListener("click", () => {
      state.hasError = true;
      renderErrorState();
    });
  }

  // Cambio manual del select en el formulario
  if (courseSelect) {
    courseSelect.addEventListener("change", () => {
      selectCourse(courseSelect.value, false);
    });
  }

  // Envío del formulario de reserva con validación médica y descompresión aérea
  if (bookingForm) {
    bookingForm.addEventListener("submit", handleBookingSubmit);
  }
}

/**
 * Maneja el envío y validación del formulario
 * @param {Event} e 
 */
function handleBookingSubmit(e) {
  e.preventDefault();

  if (!formFeedback || !submitBookingBtn) return;

  const formData = new FormData(bookingForm);
  const courseId = /** @type {string} */ (formData.get("courseId"));
  const startDateStr = /** @type {string} */ (formData.get("startDate"));
  const flightDateStr = /** @type {string} */ (formData.get("flightDate"));
  const diversCount = formData.get("diversCount");
  const travelerName = (formData.get("travelerName") || "").toString().trim();
  const travelerContact = (formData.get("travelerContact") || "").toString().trim();

  // Ocultar feedback previo
  formFeedback.hidden = true;
  formFeedback.className = "form-feedback";
  formFeedback.innerHTML = "";

  // Validación de campos vacíos
  if (!travelerName || !travelerContact || !startDateStr || !flightDateStr) {
    showFormMessage(
      "Por favor completa tu nombre, medio de contacto y fechas para asentar la reserva en el libro de zarpada.",
      "error"
    );
    return;
  }

  const course = COURSES_DATA.find((c) => c.id === courseId) || COURSES_DATA[1];
  const startDate = new Date(startDateStr);
  const flightDate = new Date(flightDateStr);

  // Fecha fin del curso
  const courseEndDate = new Date(startDate);
  courseEndDate.setDate(courseEndDate.getDate() + (course.days - 1));

  // Regla médica DAN: Al menos 24 h completas después de la última inmersión
  const hoursUntilFlight = (flightDate.getTime() - courseEndDate.getTime()) / (1000 * 60 * 60);

  if (flightDate <= startDate) {
    showFormMessage(
      "La fecha de tu vuelo de regreso no puede ser anterior ni igual al inicio de tu curso.",
      "error"
    );
    return;
  }

  if (hoursUntilFlight < 24) {
    showFormMessage(
      `<strong>Alerta de Seguridad Médica Subacuática (Regla DAN):</strong> Tu vuelo está programado demasiado cerca del fin de tus inmersiones. Terminarás el curso el día ${courseEndDate.toLocaleDateString("es-ES")}. La normativa internacional de buceo exige un intervalo de descompresión en superficie de mínimo 24 horas antes de abordar una cabina de avión presurizada. Te sugerimos retrasar tu vuelo o iniciar el curso un día antes.`,
      "error"
    );
    return;
  }

  // Simulación de envío a sistema de muelle
  submitBookingBtn.disabled = true;
  submitBookingBtn.textContent = "Transmitiendo datos a la capitana de muelle...";

  setTimeout(() => {
    submitBookingBtn.disabled = false;
    submitBookingBtn.textContent = "Confirmar cupo en el manifiesto de bote";

    const locator = `ARRECIFE-${Math.floor(1000 + Math.random() * 9000)}`;
    const totalPrice = course.price * Number(diversCount);

    showFormMessage(
      `<strong>¡Plaza bloqueada en la embarcación Calipso IV!</strong><br>
      <strong>Código de Manifiesto:</strong> ${locator}<br>
      <strong>Buzo principal:</strong> ${escapeHtml(travelerName)} (${diversCount} persona(s))<br>
      <strong>Curso:</strong> ${course.name} · Total: $${totalPrice} USD.<br>
      <strong>Cita de abordaje:</strong> ${startDate.toLocaleDateString("es-ES")} a las 07:30 h en Muelle Fiscal Sur para prueba de neopreno y máscara.<br>
      <em>Hemos enviado el voucher y cuestionario médico PADI previo a: <strong>${escapeHtml(travelerContact)}</strong>. No se cobra nada hasta probar tu equipo en el muelle.</em>`,
      "success"
    );

    bookingForm.reset();
    initializeDefaultDates();
    if (courseSelect) courseSelect.value = courseId;
  }, 900);
}

/**
 * Muestra mensaje de retroalimentación accesible en el formulario
 * @param {string} html 
 * @param {"error" | "success"} type 
 */
function showFormMessage(html, type) {
  if (!formFeedback) return;
  formFeedback.className = `form-feedback form-feedback--${type}`;
  formFeedback.innerHTML = html;
  formFeedback.hidden = false;
  formFeedback.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

/**
 * Sanitiza texto simple para prevenir inyecciones HTML en el mensaje de éxito
 * @param {string} str 
 */
function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

// Inicialización al cargar el documento
document.addEventListener("DOMContentLoaded", () => {
  initializeDefaultDates();
  setupEventListeners();
  renderCourses();
  selectCourse("open-water", false);
});
