const WHATSAPP_PHONE = ""; // shortcut: falta número real 52998... de Saúl, actualizar en cuanto lo pase

const form = document.getElementById("contactForm");
const need = document.getElementById("cNeed");
const biz = document.getElementById("cBusiness");
const name = document.getElementById("cName");
const text = document.getElementById("cText");
const feedback = document.getElementById("cFeedback");

form.action = WHATSAPP_PHONE ? `https://wa.me/${WHATSAPP_PHONE}` : "https://wa.me/";

// El mensaje se arma con los campos, pero el usuario puede reescribirlo a mano.
function compose() {
  const who = name.value.trim();
  const b = biz.value.trim();
  text.value = `${who ? `Hola Saúl, soy ${who}.` : "Hola Saúl."} Me interesa: ${need.value.toLowerCase()}${b ? ` para ${b}` : ""} en Cancún.`;
}
[need, biz, name].forEach((el) => el.addEventListener("input", compose));

document.getElementById("btnCopy").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(text.value);
    feedback.textContent = "Mensaje copiado.";
  } catch {
    feedback.textContent = "No se pudo copiar; selecciona el texto y usa Ctrl+C.";
  }
});

// Menú móvil: <details> funciona sin JS; aquí solo se cierra al elegir un enlace o con Escape.
const menu = document.querySelector(".menu");
menu.addEventListener("click", (e) => {
  if (e.target.closest("a")) menu.open = false;
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && menu.open) {
    menu.open = false;
    menu.querySelector("summary").focus();
  }
});
