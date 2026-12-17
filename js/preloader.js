export function initPreloader() {
  const preloader = document.getElementById('salon-preloader');
  const signboard = preloader?.querySelector('.preloader-signboard');
  const signLogo = preloader?.querySelector('.preloader-signboard__logo');
  const navLogo = document.querySelector('.site-header .brand-mark__img');

  if (!preloader) {
    document.body.classList.remove('is-preloader-active');
    return;
  }

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let hasOpened = false;

  const finishPreloader = () => {
    document.body.classList.remove('is-preloader-active');
    preloader.classList.add('is-done');
    preloader.setAttribute('aria-hidden', 'true');
    if (signboard && signboard.parentElement === document.body) {
      signboard.remove();
    }
    window.setTimeout(() => {
      preloader.hidden = true;
    }, 300);
  };

  const runSharedElementTransition = () => {
    const gsapLib = window.gsap;
    if (!gsapLib || !signboard || !signLogo || !navLogo) {
      window.setTimeout(finishPreloader, 1750);
      return;
    }

    // 1. Measure initial signboard + logo rects and destination navbar logo rect
    const boardRect = signboard.getBoundingClientRect();
    const srcLogoRect = signLogo.getBoundingClientRect();
    const dstLogoRect = navLogo.getBoundingClientRect();

    if (!srcLogoRect.width || !dstLogoRect.width) {
      window.setTimeout(finishPreloader, 1750);
      return;
    }

    // 2. Detach signboard into fixed top layer above doors so it is never clipped
    const originX = (srcLogoRect.left + srcLogoRect.width / 2) - boardRect.left;
    const originY = (srcLogoRect.top + srcLogoRect.height / 2) - boardRect.top;

    signboard.style.position = 'fixed';
    signboard.style.left = `${boardRect.left}px`;
    signboard.style.top = `${boardRect.top}px`;
    signboard.style.width = `${boardRect.width}px`;
    signboard.style.height = `${boardRect.height}px`;
    signboard.style.margin = '0';
    signboard.style.zIndex = '520';
    signboard.style.transformOrigin = `${originX}px ${originY}px`;
    document.body.appendChild(signboard);

    const dx = (dstLogoRect.left + dstLogoRect.width / 2) - (srcLogoRect.left + srcLogoRect.width / 2);
    const dy = (dstLogoRect.top + dstLogoRect.height / 2) - (srcLogoRect.top + srcLogoRect.height / 2);
    const targetScale = dstLogoRect.width / srcLogoRect.width;

    // 3. Synchronized FLIP timeline: doors open (0ms) -> signboard travels & sheds frame -> seamless handoff
    const statusEl = signboard.querySelector('.preloader-signboard__status');
    const tl = gsapLib.timeline({
      onComplete: finishPreloader,
    });

    if (statusEl) {
      tl.to(statusEl, { autoAlpha: 0, duration: 0.25, ease: 'power2.out' }, 0);
    }

    // 0ms - 220ms: Strip signboard border, outline & shadow while maintaining background color
    tl.to(
      signboard,
      {
        borderColor: 'transparent',
        outlineColor: 'transparent',
        boxShadow: '0 0 0 rgba(0, 0, 0, 0)',
        duration: 0.22,
        ease: 'power2.out',
      },
      0
    );

    // 200ms - 1450ms: Travel smoothly to exact navbar logo coordinates & scale
    tl.to(
      signboard,
      {
        x: dx,
        y: dy,
        scale: targetScale,
        duration: 1.25,
        ease: 'power3.inOut',
      },
      0.2
    );

    // 1220ms - 1450ms: Fade out signboard background right as it lands on the navbar fabric
    tl.to(
      signboard,
      {
        background: 'transparent',
        duration: 0.23,
        ease: 'power2.out',
      },
      1.22
    );

    // 1450ms: Exact handoff — reveal real navbar logo at identical pixel coordinates, then clear clone
    tl.add(() => {
      document.body.classList.remove('is-preloader-active');
    }, 1.45);

    tl.to(
      signboard,
      {
        opacity: 0,
        duration: 0.18,
        ease: 'none',
      },
      1.48
    );

    // Hold until door swing (~1.75s) completes before removing preloader overlay
    tl.to({}, { duration: 0.12 }, 1.72);
  };

  const openDoors = () => {
    if (hasOpened) return;
    hasOpened = true;

    if (prefersReducedMotion) {
      finishPreloader();
      return;
    }

    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        preloader.classList.add('is-opening');
        runSharedElementTransition();
      });
    });
  };

  const loadPromise = new Promise((resolve) => {
    if (document.readyState === 'complete') {
      resolve();
    } else {
      window.addEventListener('load', resolve, { once: true });
    }
  });

  const fontsPromise = document.fonts?.ready
    ? document.fonts.ready.catch(() => {})
    : Promise.resolve();

  const heroImg = document.querySelector('.hero-carousel__slide.is-active img');
  const heroPromise = new Promise((resolve) => {
    if (!heroImg || heroImg.complete) {
      resolve();
    } else {
      heroImg.addEventListener('load', resolve, { once: true });
      heroImg.addEventListener('error', resolve, { once: true });
    }
  });

  const maxWait = new Promise((resolve) => {
    window.setTimeout(resolve, 1800);
  });

  Promise.race([
    Promise.all([loadPromise, fontsPromise, heroPromise]),
    maxWait,
  ]).then(() => {
    window.setTimeout(openDoors, prefersReducedMotion ? 0 : 280);
  });
}
