export function initNavigation() {
  const toggleBtn = document.getElementById('menu-toggle');
  const drawer = document.getElementById('mobile-drawer');
  const closeBtn = document.getElementById('drawer-close');

  if (!toggleBtn || !drawer || !closeBtn) return;

  const header = document.querySelector('.site-header');
  const panel = drawer.querySelector('.mobile-drawer__panel');
  const drawerLinks = drawer.querySelectorAll('a[href]');
  let lastFocusedElement = null;
  let closeTimer = null;

  const syncDrawerTop = () => {
    if (!header) return;
    const top = Math.max(0, Math.round(header.getBoundingClientRect().bottom));
    drawer.style.setProperty('--drawer-top', `${top}px`);
  };

  const getFocusable = () =>
    Array.from(
      drawer.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')
    );

  const openDrawer = () => {
    if (closeTimer) {
      window.clearTimeout(closeTimer);
      closeTimer = null;
    }
    syncDrawerTop();
    lastFocusedElement = document.activeElement;
    drawer.hidden = false;
    void drawer.offsetWidth;
    drawer.classList.add('is-open');
    toggleBtn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
    closeBtn.focus();
  };

  const finishClose = () => {
    if (closeTimer) {
      window.clearTimeout(closeTimer);
      closeTimer = null;
    }
    if (!drawer.classList.contains('is-open')) {
      drawer.hidden = true;
    }
  };

  const closeDrawer = () => {
    drawer.classList.remove('is-open');
    toggleBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !panel) {
      drawer.hidden = true;
    } else {
      panel.addEventListener('transitionend', finishClose, { once: true });
      closeTimer = window.setTimeout(finishClose, 380);
    }

    if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
      lastFocusedElement.focus();
    } else {
      toggleBtn.focus();
    }
  };

  toggleBtn.addEventListener('click', () => {
    if (drawer.classList.contains('is-open')) {
      closeDrawer();
    } else {
      openDrawer();
    }
  });
  closeBtn.addEventListener('click', closeDrawer);

  drawer.addEventListener('click', (event) => {
    if (event.target === drawer) {
      closeDrawer();
    }
  });

  drawerLinks.forEach((link) => {
    link.addEventListener('click', closeDrawer);
  });

  drawer.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeDrawer();
      return;
    }

    if (event.key !== 'Tab') return;

    const focusable = getFocusable();
    if (!focusable.length) return;

    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });
}
