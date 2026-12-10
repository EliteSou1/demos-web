(function () {
  var script = document.currentScript || document.querySelector("script[data-demo-style]");
  var styleCode = (script && script.getAttribute("data-demo-style")) || "personalizado";
  var styleLabel = (script && script.getAttribute("data-demo-label")) || "Quiero este estilo";
  var portfolioHref = (script && script.getAttribute("data-portfolio-href")) || "../";

  if (document.querySelector(".sr-demo-bridge")) return;

  var nav = document.createElement("aside");
  nav.className = "sr-demo-bridge";
  nav.setAttribute("aria-label", "Demo interactiva con datos de muestra. Navegación del portfolio de Saúl Rendón");

  var demoLabel = document.createElement("span");
  demoLabel.className = "sr-demo-label";
  demoLabel.textContent = "DEMO";
  demoLabel.setAttribute("aria-hidden", "true");

  var backLink = document.createElement("a");
  backLink.href = portfolioHref;
  backLink.textContent = "← Portafolio";

  var sep = document.createElement("span");
  sep.className = "sr-sep";
  sep.setAttribute("aria-hidden", "true");

  var pickLink = document.createElement("a");
  pickLink.className = "sr-pick";
  pickLink.href = portfolioHref + "?lego=" + encodeURIComponent(styleCode) + "#contacto";
  pickLink.textContent = "+ " + styleLabel;

  nav.appendChild(demoLabel);
  nav.appendChild(backLink);
  nav.appendChild(sep);
  nav.appendChild(pickLink);
  document.body.appendChild(nav);
})();
