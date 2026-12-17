export function initPreloader() {
  const preloader = document.getElementById('salon-preloader');
  if (!preloader) {
    document.body.classList.remove('is-preloader-active');
    return;
  }

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let hasOpened = false;

  const finishPreloader = () => {
    preloader.classList.add('is-done');
    preloader.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('is-preloader-active');
    window.setTimeout(() => {
      preloader.hidden = true;
    }, 350);
  };

  const openDoors = () => {
    if (hasOpened) return;
    hasOpened = true;

    if (prefersReducedMotion) {
      finishPreloader();
      return;
    }

    // Double rAF ensures initial closed state paints before 3D swing starts
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        preloader.classList.add('is-opening');
        // Remove interaction lock once doors finish their 1.75s swing
        window.setTimeout(finishPreloader, 1850);
      });
    });
  };

  // Wait for window load + fonts (and handle errors/slow network with a 3.5s ceiling)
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
    window.setTimeout(resolve, 3500);
  });

  Promise.race([
    Promise.all([loadPromise, fontsPromise, heroPromise]),
    maxWait,
  ]).then(() => {
    // Brief settle so the entrance signboard registers cleanly
    window.setTimeout(openDoors, prefersReducedMotion ? 0 : 280);
  });
}
