const watchBrand = document.getElementById("watchBrand");
const watchMovement = document.getElementById("watchMovement");
const watchService = document.getElementById("watchService");
const watchNotes = document.getElementById("watchNotes");
const watchClient = document.getElementById("watchClient");
const watchPreview = document.getElementById("watchPreview");
const btnSendWatch = document.getElementById("btnSendWatch");
const watchFeedback = document.getElementById("watchFeedback");

function updateWatchMessage() {
  const brand = watchBrand.value.trim() || "Mi reloj";
  const movement = watchMovement.value;
  const service = watchService.value;
  const notes = watchNotes.value.trim();
  const client = watchClient.value.trim() || "Cliente";

  const lines = [
    `Hola, soy ${client}. Solicito diagnóstico en Atelier Horológico:`,
    `- Pieza: ${brand} (${movement})`,
    `- Servicio: ${service}`,
  ];
  if (notes) lines.push(`- Detalle: ${notes}`);
  lines.push("¿Qué horario tienen disponible para revisión en banco?");

  const msg = lines.join("\n");
  watchPreview.value = msg;
  btnSendWatch.href = `https://wa.me/?text=${encodeURIComponent(msg)}`;
}

document.addEventListener("DOMContentLoaded", () => {
  updateWatchMessage();

  [watchBrand, watchMovement, watchService, watchNotes, watchClient].forEach((el) => {
    el.addEventListener("input", updateWatchMessage);
    el.addEventListener("change", updateWatchMessage);
  });

  document.getElementById("btnCopyWatch").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(watchPreview.value);
      watchFeedback.textContent = "Solicitud copiada al portapapeles.";
    } catch {
      watchFeedback.textContent = "Selecciona el texto y usa Ctrl+C.";
    }
  });

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduceMotion && window.Lenis) {
    const lenis = new Lenis({ duration: 1.05, smoothWheel: true });
    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
  }
  if (!reduceMotion && window.gsap) {
    gsap.from(".hero-main > *, .spec-strip, .hero-plate", {
      y: 14,
      opacity: 0,
      duration: 0.55,
      stagger: 0.06,
      ease: "power2.out",
      clearProps: "all",
    });
  }
});
