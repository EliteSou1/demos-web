(() => {
  let scrollMotionObserver;
  const addScrollMotion = () => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
    if (!scrollMotionObserver) {
      scrollMotionObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('nn-entered');
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -36px 0px' });
    }
    const sections = [...document.querySelectorAll('#contenido-principal > div > section:not(#inicio)')];
    const cards = [...document.querySelectorAll('#lookbook article, #contenido-principal section article, #contenido-principal section a.group')];
    [...new Set([...sections, ...cards])].forEach((element, index) => {
      if (element.dataset.nnMotion) return;
      element.dataset.nnMotion = 'ready';
      element.classList.add('nn-scroll-enter');
      element.style.setProperty('--nn-delay', `${(index % 4) * 90}ms`);
      scrollMotionObserver.observe(element);
    });
  };
  const addMobileLookbook = () => {
    const lookbook = document.querySelector('#lookbook');
    const gallery = lookbook?.querySelector(':scope > .grid');
    if (!gallery || gallery.dataset.nnCarousel) return;
    const cards = [...gallery.querySelectorAll(':scope > article')];
    if (cards.length < 2) return;
    gallery.dataset.nnCarousel = 'ready';
    const controls = document.createElement('nav');
    controls.className = 'nn-lookbook-controls';
    controls.setAttribute('aria-label', 'Recorrer los diseños');
    controls.innerHTML = `<span class="nn-lookbook-hint">DESLIZA PARA DESCUBRIR</span><div class="nn-lookbook-nav"><button type="button" data-step="-1" aria-label="Ver diseño anterior">←</button><div class="nn-lookbook-dots">${cards.map((_, index) => `<button type="button" data-look="${index}" aria-label="Ver diseño ${index + 1}" aria-current="${index === 0 ? 'true' : 'false'}"></button>`).join('')}</div><button type="button" data-step="1" aria-label="Ver siguiente diseño">→</button></div>`;
    gallery.after(controls);
    const dots = [...controls.querySelectorAll('[data-look]')];
    const setActive = (index) => {
      const active = Math.max(0, Math.min(cards.length - 1, index));
      dots.forEach((dot, i) => dot.setAttribute('aria-current', String(i === active)));
      controls.dataset.active = String(active);
    };
    const goTo = (index) => {
      const active = Math.max(0, Math.min(cards.length - 1, index));
      gallery.scrollTo({ left: cards[active].offsetLeft - cards[0].offsetLeft, behavior: 'smooth' });
      setActive(active);
    };
    controls.addEventListener('click', (event) => {
      const dot = event.target.closest('[data-look]');
      const step = event.target.closest('[data-step]');
      if (dot) goTo(Number(dot.dataset.look));
      if (step) goTo(Number(controls.dataset.active || 0) + Number(step.dataset.step));
    });
    let frame = 0;
    gallery.addEventListener('scroll', () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const offset = gallery.scrollLeft + cards[0].offsetLeft;
        const active = cards.reduce((best, card, index) => Math.abs(card.offsetLeft - offset) < Math.abs(cards[best].offsetLeft - offset) ? index : best, 0);
        setActive(active);
      });
    }, { passive: true });
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver((entries) => entries.forEach(({target, intersectionRatio}) => target.classList.toggle('nn-card-active', intersectionRatio > 0.72)), {root:gallery,threshold:[0,.72,1]});
      cards.forEach((card) => observer.observe(card));
    }
  };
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
    addMobileLookbook();
    addScrollMotion();
    const observer = new MutationObserver(() => {
      addSignature();
      addMobileLookbook();
      addScrollMotion();
    });
    observer.observe(document.body, { childList: true, subtree: true });
  }, 180);
  if (document.readyState === 'complete') start();
  else window.addEventListener('load', start, { once: true });
})();
