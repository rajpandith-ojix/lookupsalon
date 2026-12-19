export function initGallery() {
  const filterButtons = Array.from(document.querySelectorAll('.filter-btn'));
  const items = Array.from(document.querySelectorAll('.gallery__item'));
  const statusEl = document.getElementById('gallery-status');

  const lightbox = document.getElementById('gallery-lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxCounter = document.getElementById('lightbox-counter');
  const closeBtn = document.getElementById('lightbox-close');
  const prevBtn = document.getElementById('lightbox-prev');
  const nextBtn = document.getElementById('lightbox-next');

  if (!items.length) return;

  let currentFilter = 'all';
  let visibleItems = [...items];
  let currentIndex = 0;
  let lastTrigger = null;

  const applyFilter = (category) => {
    currentFilter = category;
    visibleItems = [];

    items.forEach((item) => {
      const matches = category === 'all' || item.dataset.category === category;
      item.hidden = !matches;
      if (matches) visibleItems.push(item);
    });

    filterButtons.forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.dataset.filter === category));
    });

    if (statusEl) {
      statusEl.textContent = `Showing ${visibleItems.length} gallery ${visibleItems.length === 1 ? 'image' : 'images'}.`;
    }

    if (window.ScrollTrigger) {
      window.ScrollTrigger.refresh();
    }
  };

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => applyFilter(btn.dataset.filter));
  });

  if (!lightbox || !lightboxImg || !lightboxCaption || !closeBtn || !prevBtn || !nextBtn) return;

  const renderLightbox = () => {
    const item = visibleItems[currentIndex];
    if (!item) return;
    const img = item.querySelector('img');
    const caption = item.querySelector('.gallery__caption');

    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    lightboxCaption.textContent = caption ? caption.textContent : img.alt;
    if (lightboxCounter) {
      lightboxCounter.textContent = `${currentIndex + 1} of ${visibleItems.length}`;
    }
  };

  const openLightbox = (item) => {
    visibleItems = items.filter((el) => !el.hidden);
    currentIndex = Math.max(0, visibleItems.indexOf(item));
    lastTrigger = item.querySelector('.gallery__trigger');
    renderLightbox();
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
    closeBtn.focus();
  };

  const closeLightbox = () => {
    lightbox.hidden = true;
    document.body.style.overflow = '';
    if (lastTrigger && typeof lastTrigger.focus === 'function') {
      lastTrigger.focus();
    }
  };

  const stepLightbox = (delta) => {
    if (!visibleItems.length) return;
    currentIndex = (currentIndex + delta + visibleItems.length) % visibleItems.length;
    renderLightbox();
  };

  items.forEach((item) => {
    const trigger = item.querySelector('.gallery__trigger');
    trigger?.addEventListener('click', () => openLightbox(item));
  });

  closeBtn.addEventListener('click', closeLightbox);
  prevBtn.addEventListener('click', () => stepLightbox(-1));
  nextBtn.addEventListener('click', () => stepLightbox(1));

  lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox) closeLightbox();
  });

  lightbox.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeLightbox();
    } else if (event.key === 'ArrowLeft') {
      stepLightbox(-1);
    } else if (event.key === 'ArrowRight') {
      stepLightbox(1);
    } else if (event.key === 'Tab') {
      const focusable = [closeBtn, prevBtn, nextBtn];
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });

  initGalleryParallax();
}

function initGalleryParallax() {
  const gallery = document.getElementById('gallery');
  const galleryInner = gallery?.querySelector('.container');
  const testimonials = document.getElementById('testimonials');
  if (!gallery || !galleryInner || !testimonials) return;

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const updateStickyTop = () => {
    const stickyTop = Math.min(0, window.innerHeight - gallery.offsetHeight);
    gallery.style.setProperty('--gallery-sticky-top', `${stickyTop}px`);
  };

  updateStickyTop();
  window.addEventListener('resize', updateStickyTop, { passive: true });
  if ('ResizeObserver' in window) {
    const ro = new ResizeObserver(updateStickyTop);
    ro.observe(gallery);
  }

  const gsapLib = window.gsap;
  const ScrollTriggerLib = window.ScrollTrigger;
  if (!gsapLib || !ScrollTriggerLib) return;

  gsapLib.registerPlugin(ScrollTriggerLib);

  gsapLib.fromTo(
    galleryInner,
    { y: 0, scale: 1, opacity: 1, transformOrigin: 'center bottom' },
    {
      y: -36,
      scale: 0.97,
      opacity: 0.45,
      ease: 'none',
      scrollTrigger: {
        trigger: testimonials,
        start: 'top bottom',
        end: 'top top',
        scrub: true,
        invalidateOnRefresh: true,
      },
    }
  );
}
