(() => {
  if (typeof window === 'undefined') return;

  const GOOGLE_FORMS_URL = 'https://forms.gle/cUjwVgfyPRGMRGdf6';
  // Wydarzenie startuje 17.11.2025 o 21:00 CET (UTC+1), koniec 21.11.2025 22:59 CET.
  const EVENT_START_MS = Date.UTC(2025, 10, 17, 20, 0, 0);
  const EVENT_END_MS = Date.UTC(2025, 10, 21, 21, 59, 0);

  const state = {
    countdownInterval: null,
    prefersReducedMotion:
      typeof window.matchMedia === 'function'
        ? window.matchMedia('(prefers-reduced-motion: reduce)')
        : null,
  };

  const setCurrentYear = () => {
    const yearEl = document.querySelector('[data-year]');
    if (yearEl) {
      yearEl.textContent = new Date().getFullYear().toString();
    }
  };

  const initPreloader = () => {
    const preloader = document.getElementById('preloader');
    if (!preloader) return;

    const hidePreloader = () => {
      if (preloader.getAttribute('data-hidden') === 'true') return;
      preloader.setAttribute('data-hidden', 'true');
    };

    const fallbackTimeout = window.setTimeout(hidePreloader, 4000);

    if (document.readyState === 'complete') {
      window.setTimeout(hidePreloader, 500);
    } else {
      window.addEventListener('load', () => {
        window.clearTimeout(fallbackTimeout);
        window.setTimeout(hidePreloader, 1100);
      });
    }
  };

  const initNav = () => {
    const header = document.querySelector('.site-header');
    const navToggle = document.querySelector('.nav__toggle');
    const navList = document.querySelector('.nav ul');

    if (header) {
      const handleScroll = () => {
        const scrolled = window.scrollY > 24;
        header.dataset.shrink = scrolled ? 'true' : 'false';
      };

      handleScroll();
      window.addEventListener('scroll', handleScroll, { passive: true });
    }

    if (!navToggle || !navList) return;

    const closeMenu = () => {
      navToggle.setAttribute('aria-expanded', 'false');
      navList.dataset.open = 'false';
    };

    navToggle.addEventListener('click', () => {
      const expanded = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', expanded ? 'false' : 'true');
      navList.dataset.open = expanded ? 'false' : 'true';
    });

    navList.addEventListener('click', (event) => {
      if (event.target instanceof HTMLAnchorElement) {
        closeMenu();
      }
    });

    document.addEventListener('click', (event) => {
      if (!navList.dataset.open || navList.dataset.open === 'false') return;
      if (
        event.target instanceof Node &&
        !navList.contains(event.target) &&
        !navToggle.contains(event.target)
      ) {
        closeMenu();
      }
    });
  };

  const padNumber = (value) => value.toString().padStart(2, '0');

  const updateCountdownDisplay = (diffMs, statusLabel) => {
    const countMap = {
      days: Math.max(0, Math.floor(diffMs / (1000 * 60 * 60 * 24))),
      hours: Math.max(0, Math.floor((diffMs / (1000 * 60 * 60)) % 24)),
      minutes: Math.max(0, Math.floor((diffMs / (1000 * 60)) % 60)),
      seconds: Math.max(0, Math.floor((diffMs / 1000) % 60)),
    };

    Object.entries(countMap).forEach(([key, value]) => {
      const el = document.querySelector(`[data-count="${key}"]`);
      if (el) {
        el.textContent = padNumber(value);
      }
    });

    const statusEl = document.querySelector('[data-count="status"]');
    if (statusEl) {
      statusEl.textContent = statusLabel;
    }
  };

  const initCountdown = () => {
    if (Number.isNaN(EVENT_START_MS) || Number.isNaN(EVENT_END_MS)) return;

    const tick = () => {
      const now = typeof Date.now === 'function' ? Date.now() : new Date().getTime();
      const diffToStart = EVENT_START_MS - now;
      const diffToEnd = EVENT_END_MS - now;

      if (diffToStart > 0) {
        updateCountdownDisplay(diffToStart, 'Odliczamy do startu NewPrompt Night Shift.');
        return;
      }

      if (diffToEnd > 0) {
        updateCountdownDisplay(diffToEnd, 'Lecimy! Do końca edycji zostało:');
        return;
      }

      updateCountdownDisplay(0, 'Edycja 1 zakończona. Do zobaczenia w kolejnej nocnej zmianie!');

      if (state.countdownInterval) {
        window.clearInterval(state.countdownInterval);
      }
    };

    tick();
    state.countdownInterval = window.setInterval(tick, 1000);
  };

  const openForms = () => {
    window.open(GOOGLE_FORMS_URL, '_blank', 'noopener');
  };

  const initCtaButtons = () => {
    const ctaElements = document.querySelectorAll('[data-action="cta"]');
    ctaElements.forEach((el) => {
      if (el instanceof HTMLAnchorElement) {
        el.href = GOOGLE_FORMS_URL;
        el.target = '_blank';
        el.rel = 'noopener';
      } else if (el instanceof HTMLButtonElement) {
        el.addEventListener('click', openForms);
      }
    });
  };

  const initHeroAnimations = () => {
    if (state.prefersReducedMotion && state.prefersReducedMotion.matches) return;
    const { gsap } = window;
    if (!gsap) return;

    const heroTimeline = gsap.timeline({ defaults: { duration: 0.8, ease: 'power2.out' } });
    heroTimeline
      .from('.hero__eyebrow', { y: 30, opacity: 0 })
      .from('.hero__title', { y: 40, opacity: 0 }, '-=0.4')
      .from('.hero__tagline', { y: 35, opacity: 0 }, '-=0.5')
      .from('.hero__subtitle', { y: 30, opacity: 0 }, '-=0.5')
      .from('.hero__cta', { y: 30, opacity: 0 }, '-=0.4')
      .from('.countdown', { y: 30, opacity: 0 }, '-=0.4');

    gsap.to('.btn--primary', {
      boxShadow: '0 0 1.4rem rgba(154, 77, 255, 0.95)',
      repeat: -1,
      yoyo: true,
      duration: 1.6,
      ease: 'sine.inOut',
    });

    const parallaxTarget = document.querySelector('[data-parallax]');
    if (parallaxTarget) {
      const applyParallax = (event) => {
        const bounds = parallaxTarget.getBoundingClientRect();
        const relX = (event.clientX - bounds.left) / bounds.width - 0.5;
        const relY = (event.clientY - bounds.top) / bounds.height - 0.5;

        gsap.to(parallaxTarget, {
          x: relX * 12,
          y: relY * 12,
          duration: 0.6,
          ease: 'power2.out',
        });
      };

      window.addEventListener('pointermove', applyParallax);
    }
  };

  const init = () => {
    document.documentElement.classList.remove('no-js');
    setCurrentYear();
    initPreloader();
    initNav();
    initCountdown();
    initCtaButtons();

    if (document.readyState === 'complete') {
      initHeroAnimations();
    } else {
      window.addEventListener('load', initHeroAnimations, { once: true });
    }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})();
