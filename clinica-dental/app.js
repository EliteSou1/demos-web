(() => {
  'use strict';

  /* ---------- Mobile menu ---------- */
  const nav = document.getElementById('siteNav');
  const toggle = document.querySelector('.menu-toggle');
  const setMenu = (open) => {
    if (!nav || !toggle) return;
    toggle.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('menu-open', open);
  };
  toggle?.addEventListener('click', () => {
    setMenu(toggle.getAttribute('aria-expanded') !== 'true');
  });
  nav?.querySelectorAll('nav a').forEach((link) => {
    link.addEventListener('click', () => setMenu(false));
  });
  window.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') setMenu(false);
  });

  /* ---------- Sticky visit pill ---------- */
  const sticky = document.querySelector('.sticky-visit');
  const heroButton = document.querySelector('.hero-copy .button');
  const visitSection = document.querySelector('.visit');
  if (sticky && heroButton && 'IntersectionObserver' in window) {
    let heroCtaSeen = false;
    let visitVisible = false;
    const updateSticky = () => sticky.classList.toggle('is-visible', heroCtaSeen && !visitVisible);
    new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) heroCtaSeen = true;
      updateSticky();
    }, { threshold: 0.05 }).observe(heroButton);
    if (visitSection) {
      new IntersectionObserver(([entry]) => {
        visitVisible = entry.isIntersecting;
        updateSticky();
      }, { threshold: 0.05 }).observe(visitSection);
    }
  }

  /* ---------- Interactive WhatsApp Triage Builder ---------- */
  const form = document.getElementById('triageForm');
  const dentalCta = document.getElementById('dentalCta');
  const previewText = document.getElementById('waPreviewText');
  const careItems = Array.from(document.querySelectorAll('.care-item'));

  const syncWhatsApp = () => {
    if (!form || !dentalCta) return;
    const treatment = form.querySelector('input[name="treatment"]:checked')?.value || 'Valoración inicial ($500 MXN bonificable)';
    const need = form.querySelector('input[name="need"]:checked')?.value || 'Quiero una revisión preventiva';
    const schedule = form.querySelector('input[name="schedule"]:checked')?.value || 'Mañana (9:00–13:00)';
    const message = `[PRUEBA DE DEMO] Hola Clínica Alba, me interesa: ${treatment}. Situación: ${need}. Horario preferido: ${schedule}.`;
    if (previewText) previewText.textContent = message;
    dentalCta.href = 'https://wa.me/529985330030?text=' + encodeURIComponent(message);

    careItems.forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.dataset.treatment === treatment));
    });
  };

  form?.addEventListener('change', syncWhatsApp);
  careItems.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetVal = btn.dataset.treatment;
      const radio = form?.querySelector(`input[name="treatment"][value="${CSS.escape(targetVal || '')}"]`);
      if (radio) radio.checked = true;
      syncWhatsApp();
      visitSection?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
  syncWhatsApp();

  /* ---------- Scroll reveals ---------- */
  const revealTargets = Array.from(document.querySelectorAll('[data-reveal]'));
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduceMotion || !('IntersectionObserver' in window)) {
    revealTargets.forEach((el) => el.classList.add('is-visible'));
  } else {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -24px 0px' });
    revealTargets.forEach((el) => {
      el.classList.add('reveal-pending');
      revealObserver.observe(el);
    });
  }
})();
