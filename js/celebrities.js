export const CELEBRITY_GUESTS = [
  {
    id: 'anya-kapoor',
    label: 'Guest 01 · Film & Editorial',
    name: 'Anya Kapoor',
    description: 'Sculpted chestnut waves and warm dimensional gloss styled for festival press.',
    image: 'assets/images/celebrity-1.webp',
    alt: 'Editorial portrait of Anya Kapoor with glossy sculpted chestnut waves',
    accentBg: 'var(--color-warm-ivory)',
  },
  {
    id: 'julian-vance',
    label: 'Guest 02 · Concert Stage',
    name: 'Julian Vance',
    description: 'Tailored scissor-over-comb silhouette with effortless natural movement.',
    image: 'assets/images/celebrity-2.webp',
    alt: 'Editorial portrait of Julian Vance with a tailored scissor-cut hairstyle',
    accentBg: 'var(--color-soft-beige)',
  },
  {
    id: 'sienna-laurent',
    label: 'Guest 03 · Fashion Direction',
    name: 'Sienna Laurent',
    description: 'Architectural French bob finished with botanical mirror-shine hydration.',
    image: 'assets/images/celebrity-3.webp',
    alt: 'Editorial portrait of Sienna Laurent with an architectural French bob',
    accentBg: 'var(--color-cream)',
  },
  {
    id: 'mateo-alvarez',
    label: 'Guest 04 · Architecture',
    name: 'Mateo Alvarez',
    description: 'Sharp beard architecture and matte-finish crop ahead of evening gala honors.',
    image: 'assets/images/celebrity-4.webp',
    alt: 'Editorial portrait of Mateo Alvarez with a sculpted beard and textured crop',
    accentBg: 'var(--color-warm-ivory)',
  },
];

function renderCelebritySlides(stage, rail, guests) {
  stage.innerHTML = guests
    .map((guest, index) => {
      const align = index % 2 === 0 ? 'left' : 'right';
      const loadingAttr = index === 0 ? 'eager' : 'lazy';
      return `
        <article
          class="celebrity-slide ${index === 0 ? 'is-initial' : ''}"
          data-index="${index}"
          data-align="${align}"
          data-bg="${guest.accentBg}"
        >
          <div class="container celebrity-slide__grid">
            <div class="celebrity-slide__media">
              <img
                src="${guest.image}"
                alt="${guest.alt}"
                width="768"
                height="1024"
                loading="${loadingAttr}"
                decoding="async"
              >
            </div>
            <div class="celebrity-slide__content">
              <span class="celebrity-slide__label">${guest.label}</span>
              <h3 class="celebrity-slide__name">${guest.name}</h3>
              <p class="celebrity-slide__desc">${guest.description}</p>
            </div>
          </div>
        </article>
      `;
    })
    .join('');

  if (rail) {
    rail.innerHTML = guests
      .map(
        (guest, index) => `
        <button
          type="button"
          class="celebrity-rail__pip ${index === 0 ? 'is-active' : ''}"
          data-guest-index="${index}"
          aria-label="View ${guest.name}"
          aria-pressed="${index === 0 ? 'true' : 'false'}"
        ></button>
      `
      )
      .join('');
  }
}

export function initCelebrityShowcase(lenis) {
  const section = document.getElementById('celebrity-showcase');
  const stage = document.getElementById('celebrity-stage');
  const rail = document.getElementById('celebrity-rail');
  const counterEl = document.getElementById('celebrity-progress');
  const hintEl = document.getElementById('celebrity-hint');
  if (!section || !stage) return;

  renderCelebritySlides(stage, rail, CELEBRITY_GUESTS);

  const slides = Array.from(stage.querySelectorAll('.celebrity-slide'));
  const pips = rail ? Array.from(rail.querySelectorAll('.celebrity-rail__pip')) : [];
  if (!slides.length) return;

  const gsapLib = window.gsap;
  const ScrollTriggerLib = window.ScrollTrigger;
  if (!gsapLib || !ScrollTriggerLib) return;

  gsapLib.registerPlugin(ScrollTriggerLib);

  const mm = gsapLib.matchMedia();

  mm.add('(min-width: 901px) and (prefers-reduced-motion: no-preference)', () => {
    const total = slides.length;
    let activeGuest = 0;
    let isTransitioning = false;
    let unlockTimer = null;
    let guestOneScrollCount = 0;
    let lastWheelTime = 0;

    const updateHud = (idx) => {
      activeGuest = idx;
      if (idx !== 0) {
        guestOneScrollCount = 0;
      }
      if (counterEl) {
        counterEl.textContent = `${String(idx + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
      }
      if (hintEl) {
        hintEl.style.opacity = idx === total - 1 ? '0.45' : '1';
        hintEl.textContent = idx === total - 1 ? 'Continue scrolling' : 'Scroll to explore';
      }
      pips.forEach((pip, pIdx) => {
        const isAct = pIdx === idx;
        pip.classList.toggle('is-active', isAct);
        pip.setAttribute('aria-pressed', String(isAct));
      });
    };

    // Initialize layered 3D stage states
    slides.forEach((slide, i) => {
      const align = slide.dataset.align;
      const media = slide.querySelector('.celebrity-slide__media');
      const label = slide.querySelector('.celebrity-slide__label');
      const name = slide.querySelector('.celebrity-slide__name');
      const desc = slide.querySelector('.celebrity-slide__desc');
      const entryX = align === 'right' ? 14 : -14;

      if (i === 0) {
        gsapLib.set(slide, { autoAlpha: 1, zIndex: 10 });
        gsapLib.set(media, { scale: 1, xPercent: 0, yPercent: 0, z: 0, opacity: 1, filter: 'blur(0px)' });
        gsapLib.set([label, name, desc], { autoAlpha: 1, y: 0 });
      } else {
        gsapLib.set(slide, { autoAlpha: 0, zIndex: 10 + i });
        gsapLib.set(media, {
          scale: 0.84,
          xPercent: entryX,
          yPercent: 28,
          z: 40,
          opacity: 1,
          filter: 'blur(0px)',
        });
        gsapLib.set([label, name, desc], { autoAlpha: 0, y: 32 });
      }
    });

    const tl = gsapLib.timeline({
      scrollTrigger: {
        trigger: section,
        pin: stage,
        scrub: 0.65,
        start: 'top top',
        end: () => `+=${(total - 1) * window.innerHeight}`,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onEnter: () => {
          guestOneScrollCount = 0;
          updateHud(0);
          isTransitioning = true;
          if (unlockTimer) window.clearTimeout(unlockTimer);
          unlockTimer = window.setTimeout(() => {
            isTransitioning = false;
          }, 550);
        },
        onEnterBack: () => {
          updateHud(total - 1);
          isTransitioning = true;
          if (unlockTimer) window.clearTimeout(unlockTimer);
          unlockTimer = window.setTimeout(() => {
            isTransitioning = false;
          }, 550);
        },
        onUpdate: (self) => {
          const idx = Math.min(total - 1, Math.max(0, Math.round(self.progress * (total - 1))));
          if (!isTransitioning) {
            updateHud(idx);
          }
        },
      },
    });

    for (let i = 0; i < total - 1; i++) {
      const currSlide = slides[i];
      const currMedia = currSlide.querySelector('.celebrity-slide__media');
      const currText = currSlide.querySelectorAll('.celebrity-slide__label, .celebrity-slide__name, .celebrity-slide__desc');
      const currAlign = currSlide.dataset.align;
      const recedeX = currAlign === 'left' ? -10 : 10;

      const nextSlide = slides[i + 1];
      const nextMedia = nextSlide.querySelector('.celebrity-slide__media');
      const nextLabel = nextSlide.querySelector('.celebrity-slide__label');
      const nextName = nextSlide.querySelector('.celebrity-slide__name');
      const nextDesc = nextSlide.querySelector('.celebrity-slide__desc');

      const stepTime = i;

      if (i > 0) {
        tl.to(slides[i - 1], { autoAlpha: 0, duration: 0.35, ease: 'power2.out' }, stepTime);
      }

      tl.to(
        currMedia,
        {
          scale: 0.65,
          z: -220,
          xPercent: recedeX,
          opacity: 0.28,
          filter: 'blur(7px)',
          duration: 0.85,
          ease: 'power2.inOut',
        },
        stepTime
      );
      tl.to(
        currText,
        {
          autoAlpha: 0,
          y: -22,
          duration: 0.35,
          stagger: 0.04,
          ease: 'power2.in',
        },
        stepTime
      );

      tl.set(nextSlide, { autoAlpha: 1 }, stepTime + 0.02);
      tl.to(
        nextMedia,
        {
          scale: 1,
          xPercent: 0,
          yPercent: 0,
          z: 0,
          filter: 'blur(0px)',
          duration: 0.88,
          ease: 'power3.out',
        },
        stepTime + 0.04
      );
      tl.to(
        [nextLabel, nextName, nextDesc],
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.58,
          stagger: 0.07,
          ease: 'power3.out',
        },
        stepTime + 0.14
      );
    }

    const st = tl.scrollTrigger;

    const onPipClick = (event) => {
      const pip = event.target.closest('[data-guest-index]');
      if (!pip || !st) return;
      const targetIndex = Math.max(0, Math.min(total - 1, Number(pip.dataset.guestIndex)));
      const targetY = st.start + (st.end - st.start) * (targetIndex / (total - 1));
      if (lenis) {
        lenis.scrollTo(targetY, { duration: 0.8 });
      } else {
        window.scrollTo({ top: targetY, behavior: 'smooth' });
      }
    };

    rail?.addEventListener('click', onPipClick);

    return () => {
      rail?.removeEventListener('click', onPipClick);
      slides.forEach((slide) => {
        gsapLib.set(slide, { clearProps: 'all' });
        gsapLib.set(
          slide.querySelectorAll('.celebrity-slide__media, .celebrity-slide__label, .celebrity-slide__name, .celebrity-slide__desc'),
          { clearProps: 'all' }
        );
      });
    };
  });

  // Mobile Overlapping Guest Scroll Animation (<= 900px, pure scrubbed pin, zero scroll lock)
  mm.add('(max-width: 900px) and (prefers-reduced-motion: no-preference)', () => {
    const total = slides.length;

    slides.forEach((slide, i) => {
      gsapLib.set(slide, {
        yPercent: i === 0 ? 0 : 100,
        scale: 1,
        opacity: 1,
        filter: 'blur(0px)',
        zIndex: 10 + i,
      });
    });

    const mobileTl = gsapLib.timeline({
      scrollTrigger: {
        trigger: section,
        pin: stage,
        scrub: true,
        start: 'top top',
        end: () => `+=${(total - 1) * window.innerHeight * 0.85}`,
        anticipatePin: 1,
        invalidateOnRefresh: true,
      },
    });

    for (let i = 0; i < total - 1; i++) {
      const currSlide = slides[i];
      const nextSlide = slides[i + 1];

      mobileTl.to(
        currSlide,
        {
          scale: 0.94,
          opacity: 0.55,
          filter: 'blur(2px)',
          duration: 1,
          ease: 'none',
        },
        i
      );

      mobileTl.to(
        nextSlide,
        {
          yPercent: 0,
          duration: 1,
          ease: 'none',
        },
        i
      );
    }

    return () => {
      slides.forEach((slide) => {
        gsapLib.set(slide, { clearProps: 'all' });
      });
    };
  });
}
