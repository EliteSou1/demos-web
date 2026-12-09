const WHATSAPP_PHONE = "529985330030";

const form = document.getElementById("contactForm");
const need = document.getElementById("cNeed");
const biz = document.getElementById("cBusiness");
const name = document.getElementById("cName");
const text = document.getElementById("cText");
const feedback = document.getElementById("cFeedback");

form.action = `https://wa.me/${WHATSAPP_PHONE}`;

// El mensaje se arma con los campos, pero el usuario puede reescribirlo a mano.
let manualEdit = false;
text.addEventListener("input", () => {
  manualEdit = text.value.trim().length > 0;
});

function compose() {
  if (manualEdit) return;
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
