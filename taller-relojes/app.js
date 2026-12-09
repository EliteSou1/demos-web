const watchBrand = document.getElementById("watchBrand");
const watchMovement = document.getElementById("watchMovement");
const watchService = document.getElementById("watchService");
const watchNotes = document.getElementById("watchNotes");
const watchClient = document.getElementById("watchClient");
const watchPreview = document.getElementById("watchPreview");
const btnSendWatch = document.getElementById("btnSendWatch");
const btnCopyWatch = document.getElementById("btnCopyWatch");
const watchFeedback = document.getElementById("watchFeedback");

function updateWatchMessage() {
  const brand = watchBrand.value.trim() || "Mi reloj";
  const movement = watchMovement.value;
  const service = watchService.value;
  const notes = watchNotes.value.trim();
  const client = watchClient.value.trim() || "Cliente";

  const lines = [
    `Hola, soy ${client}. Quisiera solicitar diagnóstico en Atelier Horológico:`,
    `- Pieza: ${brand} (${movement})`,
    `- Servicio: ${service}`,
  ];
  if (notes) lines.push(`- Detalle: ${notes}`);
  lines.push("¿Qué horario tienen disponible para revisión en banco?");

  const msg = lines.join("\n");
  watchPreview.value = msg;
  btnSendWatch.href = `https://wa.me/?text=${encodeURIComponent(msg)}`;
}

[watchBrand, watchMovement, watchService, watchNotes, watchClient].forEach((el) => {
  el.addEventListener("input", updateWatchMessage);
  el.addEventListener("change", updateWatchMessage);
});

btnCopyWatch.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(watchPreview.value);
    watchFeedback.textContent = "Solicitud copiada al portapapeles.";
  } catch {
    watchFeedback.textContent = "No se pudo copiar automáticamente.";
  }
});

updateWatchMessage();
