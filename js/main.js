import { initPreloader } from './preloader.js';
import { initNavigation } from './navigation.js';
import { initHeroCarousel } from './hero.js';
import { initCelebrityShowcase } from './celebrities.js';
import { initServices } from './services.js';
import { initGallery } from './gallery.js';
import { initBooking } from './booking.js';

function initRevealAnimations() {
  const reveals = document.querySelectorAll('.reveal');
  if (!reveals.length) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    reveals.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px',
    }
  );

  reveals.forEach((el) => observer.observe(el));
}

function initHeaderScroll() {
  const header = document.querySelector('.site-header');
  if (!header) return;

  const onScroll = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 40);
  };

  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}

function initParallax() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const nodes = Array.from(document.querySelectorAll('[data-parallax]'));
  if (!nodes.length) return;

  const items = nodes.map((el) => ({
    el,
    container: el.closest('.reveal-media, .gallery__item, .hero__media') || el.parentElement,
    speed: parseFloat(el.dataset.parallaxSpeed || '0.28'),
    max: parseFloat(el.dataset.parallaxMax || '24'),
    current: 0,
    target: 0,
  }));

  let rafId = null;

  const updateTargets = () => {
    const vh = window.innerHeight || 800;
    const isNarrow = window.innerWidth < 768;

    items.forEach((item) => {
      if (!item.container) return;
      const rect = item.container.getBoundingClientRect();
      // Only compute when near or inside viewport
      if (rect.bottom < -120 || rect.top > vh + 120) return;

      const centerOffset = rect.top + rect.height * 0.5 - vh * 0.5;
      const normalized = centerOffset / vh;
      const limit = isNarrow ? item.max * 0.5 : item.max;
      const raw = normalized * item.speed * 100;
      item.target = Math.max(-limit, Math.min(limit, raw));
    });
  };

  const tick = () => {
    let needsMore = false;

    items.forEach((item) => {
      const diff = item.target - item.current;
      if (Math.abs(diff) > 0.05) {
        item.current += diff * 0.14;
        item.el.style.setProperty('--parallax-y', `${item.current.toFixed(2)}px`);
        needsMore = true;
      } else if (item.current !== item.target) {
        item.current = item.target;
        item.el.style.setProperty('--parallax-y', `${item.current.toFixed(2)}px`);
      }
    });

    rafId = needsMore ? window.requestAnimationFrame(tick) : null;
  };

  const schedule = () => {
    updateTargets();
    if (!rafId) {
      rafId = window.requestAnimationFrame(tick);
    }
  };

  schedule();
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule, { passive: true });
}

function initSmoothScroll() {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const LenisLib = window.Lenis;
  const gsapLib = window.gsap;
  const ScrollTriggerLib = window.ScrollTrigger;

  if (prefersReducedMotion || !LenisLib) {
    document.addEventListener('click', (event) => {
      const link = event.target.closest('a[href^="#"]');
      if (!link) return;
      const targetId = link.getAttribute('href');
      if (!targetId || targetId === '#') return;
      const targetEl = document.querySelector(targetId);
      if (!targetEl) return;
      event.preventDefault();
      targetEl.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    });
    return null;
  }

  const lenis = new LenisLib({
    duration: 0.9,
    lerp: 0.1,
    smoothWheel: true,
  });

  if (gsapLib && ScrollTriggerLib) {
    gsapLib.registerPlugin(ScrollTriggerLib);
    lenis.on('scroll', ScrollTriggerLib.update);
    gsapLib.ticker.add((time) => {
      lenis.raf(time * 1000);
    });
    gsapLib.ticker.lagSmoothing(0);
  } else {
    const raf = (time) => {
      lenis.raf(time);
      window.requestAnimationFrame(raf);
    };
    window.requestAnimationFrame(raf);
  }

  document.addEventListener('click', (event) => {
    const link = event.target.closest('a[href^="#"]');
    if (!link) return;
    const targetId = link.getAttribute('href');
    if (!targetId || targetId === '#') return;
    const targetEl = document.querySelector(targetId);
    if (!targetEl) return;
    event.preventDefault();
    lenis.scrollTo(targetEl, { offset: -76 });
  });

  return lenis;
}

function initExpertsCarousel() {
  const track = document.querySelector('.experts__grid');
  if (!track) return;

  let isDown = false;
  let startX = 0;
  let scrollStart = 0;

  track.addEventListener('pointerdown', (event) => {
    if (event.pointerType === 'touch') return;
    isDown = true;
    startX = event.pageX;
    scrollStart = track.scrollLeft;
    track.classList.add('is-dragging');
  });

  window.addEventListener('pointermove', (event) => {
    if (!isDown) return;
    const dx = event.pageX - startX;
    track.scrollLeft = scrollStart - dx;
  });

  const endDrag = () => {
    if (!isDown) return;
    isDown = false;
    track.classList.remove('is-dragging');
  };

  window.addEventListener('pointerup', endDrag);
  window.addEventListener('pointercancel', endDrag);
}

function initTestimonialsCarousel() {
  const track = document.querySelector('.testimonials__grid');
  if (!track) return;

  const cards = Array.from(track.querySelectorAll('.testimonial'));
  if (cards.length <= 1) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let isDown = false;
  let startX = 0;
  let scrollStart = 0;
  let autoTimer = null;

  let resumeTimer = null;

  const stepNext = () => {
    const firstCard = cards[0];
    if (!firstCard) return;
    const stepWidth = firstCard.getBoundingClientRect().width + 24;
    const maxScroll = track.scrollWidth - track.clientWidth;
    if (maxScroll <= 4) return;

    if (track.scrollLeft >= maxScroll - 8) {
      track.scrollTo({ left: 0, behavior: 'smooth' });
    } else {
      track.scrollTo({ left: Math.min(maxScroll, track.scrollLeft + stepWidth), behavior: 'smooth' });
    }
  };

  const stopAuto = () => {
    if (autoTimer) {
      window.clearInterval(autoTimer);
      autoTimer = null;
    }
    if (resumeTimer) {
      window.clearTimeout(resumeTimer);
      resumeTimer = null;
    }
  };

  const startAuto = () => {
    if (prefersReducedMotion) return;
    stopAuto();
    autoTimer = window.setInterval(stepNext, 4000);
  };

  const scheduleResume = () => {
    if (prefersReducedMotion) return;
    stopAuto();
    resumeTimer = window.setTimeout(startAuto, 3000);
  };

  track.addEventListener('pointerdown', (event) => {
    stopAuto();
    if (event.pointerType === 'touch') return;
    isDown = true;
    startX = event.pageX;
    scrollStart = track.scrollLeft;
    track.classList.add('is-dragging');
  });

  window.addEventListener('pointermove', (event) => {
    if (!isDown) return;
    track.scrollLeft = scrollStart - (event.pageX - startX);
  });

  const endDrag = () => {
    if (isDown) {
      isDown = false;
      track.classList.remove('is-dragging');
    }
    scheduleResume();
  };

  window.addEventListener('pointerup', endDrag);
  window.addEventListener('pointercancel', endDrag);
  track.addEventListener('touchstart', stopAuto, { passive: true });
  track.addEventListener('touchend', scheduleResume, { passive: true });
  track.addEventListener('mouseenter', stopAuto);
  track.addEventListener('mouseleave', scheduleResume);

  const prevBtn = document.getElementById('testimonials-prev');
  const nextBtn = document.getElementById('testimonials-next');

  const stepPrev = () => {
    const firstCard = cards[0];
    if (!firstCard) return;
    const stepWidth = firstCard.getBoundingClientRect().width + 24;
    const maxScroll = track.scrollWidth - track.clientWidth;
    if (maxScroll <= 4) return;

    if (track.scrollLeft <= 8) {
      track.scrollTo({ left: maxScroll, behavior: 'smooth' });
    } else {
      track.scrollTo({ left: Math.max(0, track.scrollLeft - stepWidth), behavior: 'smooth' });
    }
  };

  prevBtn?.addEventListener('click', () => {
    stepPrev();
    scheduleResume();
  });

  nextBtn?.addEventListener('click', () => {
    stepNext();
    scheduleResume();
  });

  startAuto();
}

function initWhyListReveal() {
  const items = Array.from(document.querySelectorAll('.why__item'));
  if (!items.length) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) return;

  const gsapLib = window.gsap;
  const ScrollTriggerLib = window.ScrollTrigger;

  if (gsapLib && ScrollTriggerLib) {
    gsapLib.registerPlugin(ScrollTriggerLib);
    gsapLib.set(items, { opacity: 0, y: 24 });

    ScrollTriggerLib.batch(items, {
      start: 'top 86%',
      once: true,
      onEnter: (batch) => {
        gsapLib.to(batch, {
          opacity: 1,
          y: 0,
          duration: 0.55,
          stagger: 0.14,
          ease: 'power3.out',
          overwrite: true,
        });
      },
    });
    return;
  }

  if ('IntersectionObserver' in window) {
    items.forEach((item, idx) => {
      item.classList.add('reveal');
      item.style.setProperty('--stagger', String(idx));
    });
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    items.forEach((item) => observer.observe(item));
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const lenis = initSmoothScroll();
  initPreloader();
  initNavigation();
  initHeroCarousel();
  initCelebrityShowcase(lenis);
  initWhyListReveal();
  initServices();
  initExpertsCarousel();
  initTestimonialsCarousel();
  initGallery();
  initBooking();
  initRevealAnimations();
  initHeaderScroll();
  initParallax();
});
