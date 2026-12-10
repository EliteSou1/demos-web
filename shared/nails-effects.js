(() => {
  const addSignature = () => {
    const hero = document.querySelector('#inicio');
    const frame = hero?.querySelector('.order-1');
    const image = frame?.querySelector('img');
    if (frame && image && !frame.querySelector('.nail-signature')) {
      const signature = document.createElement('div');
      signature.className = 'nail-signature';
      signature.setAttribute('aria-label', 'Firma del estudio: brillo durante 21 días');
      signature.innerHTML = '<span aria-hidden="true">✦</span><strong>21</strong><small>DÍAS DE BRILLO</small>';
      image.after(signature);
    }
    if (hero && !hero.nextElementSibling?.classList.contains('nail-ribbon')) {
      const ribbon = document.createElement('div');
      ribbon.className = 'nail-ribbon';
      ribbon.setAttribute('aria-label', 'Manicura rusa, efectos Aura, brillo espejo y diseños hechos a mano en Cancún');
      ribbon.innerHTML = '<span class="sr-only">Manicura rusa, efectos Aura, brillo espejo y diseños hechos a mano en Cancún.</span><div class="nail-ribbon-track" aria-hidden="true"><span>MANICURA RUSA <b>✳</b> AURA CHERRY <b>✳</b> BRILLO ESPEJO <b>✳</b> HECHO A MANO EN CANCÚN <b>✳</b> DISEÑOS QUE DURAN <b>✳</b></span><span>MANICURA RUSA <b>✳</b> AURA CHERRY <b>✳</b> BRILLO ESPEJO <b>✳</b> HECHO A MANO EN CANCÚN <b>✳</b> DISEÑOS QUE DURAN <b>✳</b></span></div>';
      hero.after(ribbon);
    }
    const lookbook = document.querySelector('#lookbook');
    const cards = lookbook?.children[1];
    if (lookbook && cards && !lookbook.querySelector('.nn-design-route')) {
      const route = document.createElement('div');
      route.className = 'nn-design-route';
      route.setAttribute('aria-label', 'Tu diseño en tres pasos: elige tono, agrega un efecto y termina con brillo espejo');
      route.innerHTML = '<svg class="nn-route-art" viewBox="0 0 1200 72" preserveAspectRatio="none" aria-hidden="true"><path class="nn-route-line" d="M200 36 C330 4 465 4 600 36 C735 68 870 68 1000 36"/><circle class="nn-route-traveler" r="7"><animateMotion dur="5.5s" repeatCount="indefinite" path="M200 36 C330 4 465 4 600 36 C735 68 870 68 1000 36"/></circle></svg><ol><li><span>01</span><b>Elige tu tono</b></li><li><span>02</span><b>Añade tu efecto</b></li><li><span>03</span><b>Brillo espejo</b></li></ol>';
      lookbook.insertBefore(route, cards);
    }
    const bar = document.querySelector('.pointer-events-none.fixed.inset-x-0');
    const bridge = document.querySelector('.sr-demo-bridge');
    if (bar && hero && bar.querySelector('a[href*="wa.me"]') && bar.querySelector('button') && !bar.dataset.nnObserved) {
      bar.classList.add('nn-mobile-bar');
      bar.dataset.nnObserved = 'true';
      new IntersectionObserver(([entry]) => {
        const hidden = entry.isIntersecting;
        bar.classList.toggle('nn-bar-hidden', hidden);
        bar.style.opacity = hidden ? '0' : '1';
        bar.style.transform = hidden ? 'translateY(16px)' : 'translateY(0)';
        bar.style.pointerEvents = hidden ? 'none' : '';
        bar.setAttribute('aria-hidden', String(hidden));
        bar.inert = hidden;
        if (bridge && matchMedia('(max-width: 680px)').matches) {
          bridge.classList.toggle('nn-bar-hidden', hidden);
          bridge.style.opacity = hidden ? '0' : '1';
          bridge.style.transform = hidden ? 'translateY(16px)' : 'translateY(0)';
          bridge.style.pointerEvents = hidden ? 'none' : '';
          bridge.setAttribute('aria-hidden', String(hidden));
          bridge.inert = hidden;
        }
      }, { threshold: 0.08 }).observe(hero);
    }
  };
  const start = () => window.setTimeout(() => {
    addSignature();
    const observer = new MutationObserver(addSignature);
    observer.observe(document.body, { childList: true, subtree: true });
  }, 180);
  if (document.readyState === 'complete') start();
  else window.addEventListener('load', start, { once: true });
})();
