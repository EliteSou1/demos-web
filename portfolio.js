const WHATSAPP_PHONE = ""; // shortcut: demo placeholder; set Saúl's 52998... number when ready

const STAGE_META = {
  "1": { url: "plano.proyecto / estructura-seo", status: "Fase 1 de 3" },
  "2": { url: "velocidad / whatsapp-1-clic", status: "Fase 2 de 3" },
  "3": { url: "arrecife-sur.cancun / publicado", status: "Fase 3 de 3" },
};

const stageEl = document.getElementById("buildStage");
const stageUrl = document.getElementById("stageUrl");
const stageStatus = document.getElementById("stageStatus");
const cNeed = document.getElementById("cNeed");
const cBusiness = document.getElementById("cBusiness");
const cCity = document.getElementById("cCity");
const cName = document.getElementById("cName");
const cPreview = document.getElementById("cPreview");
const btnSendWa = document.getElementById("btnSendWa");
const cFeedback = document.getElementById("cFeedback");

let autoCycleTimer = null;

function setBuildStep(step, fromUser = false) {
  if (!stageEl) return;
  if (fromUser && autoCycleTimer) {
    clearInterval(autoCycleTimer);
    autoCycleTimer = null;
  }
  const key = String(step);
  stageEl.dataset.step = key;
  const meta = STAGE_META[key] || STAGE_META["1"];
  if (stageUrl) stageUrl.textContent = meta.url;
  if (stageStatus) stageStatus.textContent = meta.status;

  document.querySelectorAll(".stage-tab").forEach((btn) => {
    const active = btn.dataset.stageStep === key;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-selected", active ? "true" : "false");
  });

  document.querySelectorAll(".stage-layer").forEach((layer) => {
    const visible = layer.dataset.layer === key;
    layer.classList.toggle("is-visible", visible);
  });
}

function initProgressiveAssembly() {
  const nodes = document.querySelectorAll("[data-assemble]");
  if (!nodes.length) return;

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce || typeof IntersectionObserver === "undefined") {
    nodes.forEach((n) => n.classList.add("is-assembled"));
    return;
  }

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-assembled");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: "0px 0px -20px 0px" }
  );

  nodes.forEach((node) => io.observe(node));

  const revealVisible = () => {
    nodes.forEach((n) => {
      if (n.classList.contains("is-assembled")) return;
      const r = n.getBoundingClientRect();
      if (r.top < window.innerHeight + 160) {
        n.classList.add("is-assembled");
        io.unobserve(n);
      }
    });
  };
  revealVisible();
  window.addEventListener("scroll", revealVisible, { passive: true });
  setTimeout(revealVisible, 350);
}

function initScrollProgress() {
  const bar = document.getElementById("buildProgress");
  if (!bar) return;
  const update = () => {
    const doc = document.documentElement;
    const max = doc.scrollHeight - window.innerHeight;
    const pct = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    bar.style.transform = `scaleX(${pct})`;
  };
  update();
  window.addEventListener("scroll", update, { passive: true });
}

function buildContactMessage() {
  const need = cNeed.value;
  const biz = cBusiness.value.trim() || "mi negocio";
  const city = cCity.value.trim() || "Cancún";
  const name = cName.value.trim();
  const intro = name ? `Hola Saúl, soy ${name}.` : "Hola Saúl.";
  return `${intro} Me interesa cotizar "${need}" para ${biz} en ${city}.`;
}

function syncContactMessage() {
  const msg = buildContactMessage();
  cPreview.value = msg;
  btnSendWa.href = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(msg)}`;
}

document.addEventListener("DOMContentLoaded", () => {
  initProgressiveAssembly();
  initScrollProgress();
  syncContactMessage();

  document.querySelectorAll(".stage-tab").forEach((btn) => {
    btn.addEventListener("click", () => setBuildStep(btn.dataset.stageStep, true));
  });

  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    let step = 1;
    autoCycleTimer = setInterval(() => {
      step = step >= 3 ? 1 : step + 1;
      setBuildStep(step, false);
    }, 3400);
  }

  document.querySelectorAll("[data-pick-need]").forEach((link) => {
    link.addEventListener("click", () => {
      cNeed.value = link.dataset.pickNeed;
      syncContactMessage();
    });
  });

  [cNeed, cBusiness, cCity, cName].forEach((el) => {
    el.addEventListener("input", syncContactMessage);
    el.addEventListener("change", syncContactMessage);
  });

  cPreview.addEventListener("input", () => {
    btnSendWa.href = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(cPreview.value)}`;
  });

  document.getElementById("btnCopyMsg").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(cPreview.value);
      cFeedback.textContent = "Mensaje copiado al portapapeles.";
    } catch {
      cFeedback.textContent = "Usa Ctrl+C para copiar el mensaje.";
    }
  });
});
