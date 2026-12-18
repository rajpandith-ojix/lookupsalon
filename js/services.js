export const SERVICE_CATALOG = {
  women: [
    {
      id: 'women-haircut',
      name: 'Haircuts & Styling',
      price: 'From $95',
      duration: '60 min',
      description: 'Consultation, relaxing wash, precision wet-and-dry shaping, and signature blowout finish.',
      image: 'assets/images/hero-main.jpg',
      alt: 'Senior stylist finishing a glossy layered haircut in daylight studio',
    },
    {
      id: 'women-coloring',
      name: 'Hair Coloring & Balayage',
      price: 'From $185',
      duration: '150 min',
      description: 'Dimensional hand-painted balayage, root melts, and ammonia-free glossing tailored to skin tone.',
      image: 'assets/images/women-color.jpg',
      alt: 'Woman with dimensional warm honey balayage and soft natural waves',
    },
    {
      id: 'women-hair-spa',
      name: 'Botanical Hair Spa',
      price: 'From $85',
      duration: '45 min',
      description: 'Micro-mist scalp detoxification, bond-building mask, and restorative acupressure massage.',
      image: 'assets/images/women-spa.jpg',
      alt: 'Botanical scalp and hair spa ritual at a ceramic wash basin',
    },
    {
      id: 'women-bridal',
      name: 'Bridal & Event Styling',
      price: 'From $240',
      duration: '120 min',
      description: 'Editorial updo or structured waves with trial consultation, veil placement, and lasting hold.',
      image: 'assets/images/hero-main.jpg',
      alt: 'Refined event and bridal hairstyling session',
    },
    {
      id: 'women-facial',
      name: 'Facial & Skincare Ritual',
      price: 'From $120',
      duration: '60 min',
      description: 'Barrier-repairing enzymatic cleanse, lymphatic sculpting massage, and LED hydration therapy.',
      image: 'assets/images/women-spa.jpg',
      alt: 'Calm botanical skincare and facial treatment room',
    },
    {
      id: 'women-beauty',
      name: 'Beauty Treatments',
      price: 'From $55',
      duration: '40 min',
      description: 'Brow lamination, tinting, lash lift, and gentle botanical skin finishing for effortless polish.',
      image: 'assets/images/hero-detail.jpg',
      alt: 'Minimalist apothecary vessels and grooming tools on travertine stone',
    },
  ],
  men: [
    {
      id: 'men-haircut',
      name: 'Haircuts & Styling',
      price: 'From $65',
      duration: '45 min',
      description: 'Tailored scissor-over-comb or skin-fade cut, invigorating wash, and matte styling finish.',
      image: 'assets/images/men-haircut.jpg',
      alt: 'Master barber executing a precision scissor-over-comb haircut',
    },
    {
      id: 'men-beard',
      name: 'Beard Grooming',
      price: 'From $45',
      duration: '30 min',
      description: 'Architectural beard shaping, crisp cheek and neckline definition, and cedarwood conditioning oil.',
      image: 'assets/images/men-beard.jpg',
      alt: 'Barber sculpting a tailored beard in soft natural daylight',
    },
    {
      id: 'men-shaving',
      name: 'Hot Towel Straight Shave',
      price: 'From $55',
      duration: '40 min',
      description: 'Triple steamed eucalyptus towels, rich botanical lather, single-blade shave, and cooling balm.',
      image: 'assets/images/men-beard.jpg',
      alt: 'Hot towel straight-razor grooming ritual',
    },
    {
      id: 'men-treatments',
      name: 'Hair & Scalp Treatments',
      price: 'From $70',
      duration: '45 min',
      description: 'Exfoliating charcoal scalp reset, follicle-strengthening serum, and relaxing neck massage.',
      image: 'assets/images/women-spa.jpg',
      alt: 'Restorative scalp treatment at minimalist ceramic basin',
    },
    {
      id: 'men-facial',
      name: 'Men’s Facial Treatment',
      price: 'From $105',
      duration: '50 min',
      description: 'Deep pore steam purification, razor-burn soothing mask, and lightweight barrier hydration.',
      image: 'assets/images/hero-detail.jpg',
      alt: 'Apothecary skincare bottles on travertine salon counter',
    },
  ],
};

function renderServiceList(containerId, items, category) {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.innerHTML = items
    .map(
      (item) => `
      <article class="service-row">
        <div class="service-row__thumb media-zoom">
          <img
            src="${item.image}"
            alt="${item.alt}"
            width="176"
            height="220"
            loading="lazy"
            decoding="async"
          />
        </div>
        <div>
          <div class="service-row__top">
            <h3 class="service-row__title">${item.name}</h3>
          </div>
          <p class="service-row__desc">${item.description}</p>
          <button
            type="button"
            class="service-row__action"
            data-book-category="${category}"
            data-book-service="${item.id}"
          >
            Book this service &rarr;
          </button>
        </div>
      </article>
    `
    )
    .join('');
}

export function initServices() {
  renderServiceList('services-list-women', SERVICE_CATALOG.women, 'women');
  renderServiceList('services-list-men', SERVICE_CATALOG.men, 'men');

  const tabs = Array.from(document.querySelectorAll('[role="tab"]'));
  const panels = {
    women: document.getElementById('panel-women'),
    men: document.getElementById('panel-men'),
  };

  const animatePanelRows = (panel) => {
    if (!panel || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rows = panel.querySelectorAll('.service-row');
    if (!rows.length) return;

    if (window.gsap) {
      window.gsap.fromTo(
        rows,
        { autoAlpha: 0, y: 18 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.52,
          stagger: 0.06,
          ease: 'power3.out',
          clearProps: 'transform,opacity,visibility',
        }
      );
    }
  };

  const activateTab = (targetTab, shouldFocus = false) => {
    const selectedCategory = targetTab.dataset.category;
    tabs.forEach((tab) => {
      const isSelected = tab === targetTab;
      tab.setAttribute('aria-selected', String(isSelected));
      tab.setAttribute('tabindex', isSelected ? '0' : '-1');
    });

    Object.entries(panels).forEach(([key, panel]) => {
      if (!panel) return;
      const isMatch = key === selectedCategory;
      panel.hidden = !isMatch;
      if (isMatch) {
        panel.classList.remove('is-entering');
        void panel.offsetWidth;
        panel.classList.add('is-entering');
        animatePanelRows(panel);
      }
    });

    if (shouldFocus) targetTab.focus();
  };

  // Trigger menu reveal animation when scrolling into #services
  const servicesSectionEl = document.getElementById('services');
  if (servicesSectionEl && 'IntersectionObserver' in window) {
    const menuObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const activePanel = Object.values(panels).find((p) => p && !p.hidden);
            if (activePanel) animatePanelRows(activePanel);
            menuObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    menuObserver.observe(servicesSectionEl);
  }

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => activateTab(tab));
    tab.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
        event.preventDefault();
        const nextIndex = event.key === 'ArrowRight'
          ? (index + 1) % tabs.length
          : (index - 1 + tabs.length) % tabs.length;
        activateTab(tabs[nextIndex], true);
      } else if (event.key === 'Home') {
        event.preventDefault();
        activateTab(tabs[0], true);
      } else if (event.key === 'End') {
        event.preventDefault();
        activateTab(tabs[tabs.length - 1], true);
      }
    });
  });

  // Delegate service booking clicks
  const servicesSection = document.getElementById('services');
  servicesSection?.addEventListener('click', (event) => {
    const trigger = event.target.closest('[data-book-service]');
    if (!trigger) return;

    const category = trigger.dataset.bookCategory;
    const serviceId = trigger.dataset.bookService;
    window.dispatchEvent(
      new CustomEvent('salon:preselect-booking', {
        detail: { category, serviceId },
      })
    );
  });

  // Delegate expert booking clicks
  const expertsSection = document.getElementById('experts');
  expertsSection?.addEventListener('click', (event) => {
    const trigger = event.target.closest('[data-book-expert]');
    if (!trigger) return;

    const expertId = trigger.dataset.bookExpert;
    window.dispatchEvent(
      new CustomEvent('salon:preselect-booking', {
        detail: { expertId },
      })
    );
  });
}
