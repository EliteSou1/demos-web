(function () {
  var script = document.currentScript || document.querySelector("script[data-demo-style]");
  var styleCode = (script && script.getAttribute("data-demo-style")) || "personalizado";
  var styleLabel = (script && script.getAttribute("data-demo-label")) || "Cotizar este estilo";
  var portfolioHref = (script && script.getAttribute("data-portfolio-href")) || "../";

  if (document.querySelector(".sr-demo-bridge")) return;

  var nav = document.createElement("aside");
  nav.className = "sr-demo-bridge";
  nav.setAttribute("aria-label", "Demo interactiva de NKO PyMEs. Navegación hacia NKO IT y cotizador.");

  var demoLabel = document.createElement("span");
  demoLabel.className = "sr-demo-label";
  demoLabel.setAttribute("aria-hidden", "true");

  var dot = document.createElement("span");
  dot.className = "sr-demo-dot";
  demoLabel.appendChild(dot);
  demoLabel.appendChild(document.createTextNode("NKO DEMO"));

  var backLink = document.createElement("a");
  backLink.href = portfolioHref;
  backLink.textContent = "← NKO PyMEs";

  var sepNko = document.createElement("span");
  sepNko.className = "sr-sep sr-sep-nko";
  sepNko.setAttribute("aria-hidden", "true");

  var nkoLink = document.createElement("a");
  nkoLink.className = "sr-nko-link";
  nkoLink.href = "https://nkoit.com/";
  nkoLink.target = "_blank";
  nkoLink.rel = "noopener noreferrer";
  nkoLink.textContent = "nkoit.com ↗";

  var sep = document.createElement("span");
  sep.className = "sr-sep";
  sep.setAttribute("aria-hidden", "true");

  var pickLink = document.createElement("a");
  pickLink.className = "sr-pick";
  pickLink.href = portfolioHref + "?lego=" + encodeURIComponent(styleCode) + "#contacto";
  pickLink.textContent = "+ " + styleLabel;

  nav.appendChild(demoLabel);
  nav.appendChild(backLink);
  nav.appendChild(sepNko);
  nav.appendChild(nkoLink);
  nav.appendChild(sep);
  nav.appendChild(pickLink);
  document.body.appendChild(nav);
})();
