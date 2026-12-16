/* ==========================================================================
   NATIONAL DP INVESTIGATION AGENCY — CASE #001
   Interactive Logic & Motion
   ========================================================================== */

(() => {
  const root = document.documentElement;
  root.classList.add('js-enabled');

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* 1. Smooth Scroll for Hero CTA
     ---------------------------------------------------------------------- */
  const findDpBtn = document.getElementById('find-dp-btn');
  const incidentSection = document.getElementById('incident');

  if (findDpBtn && incidentSection) {
    findDpBtn.addEventListener('click', (event) => {
      event.preventDefault();
      incidentSection.scrollIntoView({
        behavior: prefersReducedMotion.matches ? 'auto' : 'smooth',
        block: 'start',
      });
    });
  }

  /* 2. Quick, Snappy Scroll Entrance Reveals
     ---------------------------------------------------------------------- */
  const revealItems = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window && !prefersReducedMotion.matches) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -24px 0px' }
    );

    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add('is-in'));
  }

  /* 3. Subtle Surreal Parallax on Scroll
     ---------------------------------------------------------------------- */
  const parallaxNodes = Array.from(document.querySelectorAll('[data-parallax]'));
  let ticking = false;

  const updateParallax = () => {
    ticking = false;
    if (prefersReducedMotion.matches) {
      parallaxNodes.forEach((el) => {
        el.style.transform = '';
      });
      return;
    }

    const viewportCenter = window.innerHeight * 0.5;
    parallaxNodes.forEach((el) => {
      const speed = parseFloat(el.dataset.parallax || '0.05');
      const rect = el.getBoundingClientRect();
      const elementCenter = rect.top + rect.height * 0.5;
      const offset = (viewportCenter - elementCenter) * speed;
      const clamped = Math.max(-22, Math.min(22, offset));
      el.style.transform = `translate3d(0, ${clamped.toFixed(2)}px, 0)`;
    });
  };

  if (parallaxNodes.length > 0) {
    window.addEventListener(
      'scroll',
      () => {
        if (!ticking) {
          window.requestAnimationFrame(updateParallax);
          ticking = true;
        }
      },
      { passive: true }
    );
    updateParallax();
  }

  /* 4. Interactive Suspect Notes (Tap / Keyboard Accessible)
     ---------------------------------------------------------------------- */
  const suspectTriggers = document.querySelectorAll('.suspect-trigger');

  const openDrawer = (trigger, drawer) => {
    trigger.setAttribute('aria-expanded', 'true');
    drawer.hidden = false;
    // Allow layout to register display:grid before transitioning rows
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        drawer.classList.add('is-open');
      });
    });
  };

  const closeDrawer = (trigger, drawer) => {
    trigger.setAttribute('aria-expanded', 'false');
    drawer.classList.remove('is-open');

    if (prefersReducedMotion.matches) {
      drawer.hidden = true;
      return;
    }

    const onEnd = (event) => {
      if (event.propertyName === 'grid-template-rows' && !drawer.classList.contains('is-open')) {
        drawer.hidden = true;
        drawer.removeEventListener('transitionend', onEnd);
      }
    };
    drawer.addEventListener('transitionend', onEnd);
  };

  suspectTriggers.forEach((trigger) => {
    const targetId = trigger.getAttribute('aria-controls');
    const drawer = targetId ? document.getElementById(targetId) : null;
    if (!drawer) return;

    trigger.addEventListener('click', () => {
      const isExpanded = trigger.getAttribute('aria-expanded') === 'true';
      if (isExpanded) {
        closeDrawer(trigger, drawer);
      } else {
        openDrawer(trigger, drawer);
      }
    });
  });

  /* 5. Final Case Closing Animation
     ---------------------------------------------------------------------- */
  const closeCaseBtn = document.getElementById('close-case-btn');
  const reopenCaseBtn = document.getElementById('reopen-case-btn');
  const closingReveal = document.getElementById('closing-reveal');

  if (closeCaseBtn && closingReveal) {
    closeCaseBtn.addEventListener('click', () => {
      closeCaseBtn.classList.add('is-hidden');
      closingReveal.hidden = false;

      window.requestAnimationFrame(() => {
        closingReveal.classList.add('is-visible');
      });
    });
  }

  if (reopenCaseBtn && closeCaseBtn && closingReveal) {
    reopenCaseBtn.addEventListener('click', () => {
      closingReveal.classList.remove('is-visible');
      closingReveal.hidden = true;
      closeCaseBtn.classList.remove('is-hidden');
      closeCaseBtn.focus();
    });
  }
})();
