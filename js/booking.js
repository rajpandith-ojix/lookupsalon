import { SERVICE_CATALOG } from './services.js';

const BASE_SLOTS = [
  '09:30',
  '10:30',
  '11:30',
  '13:00',
  '14:15',
  '15:30',
  '16:45',
  '18:00',
];

const SUNDAY_SLOTS = ['10:00', '11:15', '12:30', '14:00', '15:15'];

function formatDateDisplay(isoDate) {
  if (!isoDate) return '';
  const [year, month, day] = isoDate.split('-').map(Number);
  const dateObj = new Date(year, month - 1, day);
  return dateObj.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function initBooking() {
  const form = document.getElementById('booking-form');
  const confirmation = document.getElementById('booking-confirmation');
  const resetBtn = document.getElementById('booking-reset');

  const categorySelect = document.getElementById('booking-category');
  const serviceSelect = document.getElementById('booking-service');
  const expertSelect = document.getElementById('booking-expert');
  const dateInput = document.getElementById('booking-date');
  const slotsContainer = document.getElementById('time-slots');
  const selectedSlotInput = document.getElementById('booking-slot');
  const nameInput = document.getElementById('booking-name');
  const phoneInput = document.getElementById('booking-phone');

  if (!form || !categorySelect || !serviceSelect || !dateInput || !slotsContainer) return;

  // Interactive scroll-scrubbed emergence from behind #testimonials (desktop)
  // and subtle recess of .booking__aside as the form glides over it (mobile)
  if (
    window.gsap &&
    window.ScrollTrigger &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ) {
    window.gsap.registerPlugin(window.ScrollTrigger);
    const mm = window.gsap.matchMedia();

    mm.add('(min-width: 901px)', () => {
      window.gsap.fromTo(
        form,
        {
          yPercent: -38,
          rotateX: 10,
          scale: 0.94,
          opacity: 0.85,
          transformOrigin: 'top center',
        },
        {
          yPercent: 0,
          rotateX: 0,
          scale: 1,
          opacity: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '#booking',
            start: 'top 88%',
            end: 'top 25%',
            scrub: true,
            invalidateOnRefresh: true,
          },
        }
      );
    });

    mm.add('(max-width: 900px)', () => {
      const aside = document.querySelector('.booking__aside');
      const dispenser = document.querySelector('.booking__dispenser');
      if (!aside || !dispenser) return;

      window.gsap.fromTo(
        aside,
        { scale: 1, opacity: 1, transformOrigin: 'top center' },
        {
          scale: 0.97,
          opacity: 0.35,
          ease: 'none',
          scrollTrigger: {
            trigger: dispenser,
            start: 'top 85%',
            end: 'top 25%',
            scrub: true,
            invalidateOnRefresh: true,
          },
        }
      );
    });
  }

  // Set minimum date to today and default to next open day
  const today = new Date();
  const toIso = (d) =>
    `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

  dateInput.min = toIso(today);
  const defaultDate = new Date(today);
  defaultDate.setDate(today.getDate() + (today.getDay() === 0 ? 2 : 1));
  if (defaultDate.getDay() === 1) defaultDate.setDate(defaultDate.getDate() + 1);
  dateInput.value = toIso(defaultDate);

  const populateServices = (category, preselectId = '') => {
    const list = SERVICE_CATALOG[category] || [];
    serviceSelect.innerHTML =
      '<option value="">Select a service</option>' +
      list
        .map(
          (s) =>
            `<option value="${s.id}">${s.name}</option>`
        )
        .join('');

    if (preselectId && list.some((s) => s.id === preselectId)) {
      serviceSelect.value = preselectId;
    }
  };

  const renderTimeSlots = () => {
    selectedSlotInput.value = '';
    const rawDate = dateInput.value;
    if (!rawDate) {
      slotsContainer.innerHTML = '<p class="services__note">Select a date to view sample times.</p>';
      return;
    }

    const [year, month, day] = rawDate.split('-').map(Number);
    const dayOfWeek = new Date(year, month - 1, day).getDay();

    if (dayOfWeek === 1) {
      slotsContainer.innerHTML =
        '<p class="services__note">The salon is closed on Mondays. Please choose Tuesday through Sunday.</p>';
      return;
    }

    const slots = dayOfWeek === 0 ? SUNDAY_SLOTS : BASE_SLOTS;
    // Deterministically mark 2 sample slots as unavailable based on day + expert
    const seed = day + (expertSelect.selectedIndex || 0);
    slotsContainer.innerHTML = slots
      .map((time, idx) => {
        const isTaken = (idx + seed) % 5 === 2;
        return `
          <button
            type="button"
            class="slot-btn tabular-nums"
            data-slot="${time}"
            aria-pressed="false"
            ${isTaken ? 'disabled title="Unavailable sample slot"' : ''}
          >
            ${time}
          </button>
        `;
      })
      .join('');
  };

  const setFieldError = (input, errorId, message) => {
    const errorEl = document.getElementById(errorId);
    if (message) {
      input.setAttribute('aria-invalid', 'true');
      if (errorEl) errorEl.textContent = message;
      return false;
    }
    input.removeAttribute('aria-invalid');
    if (errorEl) errorEl.textContent = '';
    return true;
  };

  const validateField = (field) => {
    if (field === categorySelect) {
      return setFieldError(
        categorySelect,
        'error-category',
        categorySelect.value ? '' : 'Please select Men or Women services.'
      );
    }
    if (field === serviceSelect) {
      return setFieldError(
        serviceSelect,
        'error-service',
        serviceSelect.value ? '' : 'Please choose a service.'
      );
    }
    if (field === dateInput) {
      if (!dateInput.value) {
        return setFieldError(dateInput, 'error-date', 'Please choose an appointment date.');
      }
      const [y, m, d] = dateInput.value.split('-').map(Number);
      const chosen = new Date(y, m - 1, d);
      const startToday = new Date(today.getFullYear(), today.getMonth(), today.getDate());
      if (chosen < startToday) {
        return setFieldError(dateInput, 'error-date', 'Please select today or a future date.');
      }
      if (chosen.getDay() === 1) {
        return setFieldError(dateInput, 'error-date', 'We are closed on Mondays. Choose Tue–Sun.');
      }
      return setFieldError(dateInput, 'error-date', '');
    }
    if (field === selectedSlotInput) {
      const errorEl = document.getElementById('error-slot');
      if (!selectedSlotInput.value) {
        if (errorEl) errorEl.textContent = 'Please select an available time slot.';
        return false;
      }
      if (errorEl) errorEl.textContent = '';
      return true;
    }
    if (field === nameInput) {
      const val = nameInput.value.trim();
      return setFieldError(
        nameInput,
        'error-name',
        val.length >= 2 ? '' : 'Please enter your full name (at least 2 characters).'
      );
    }
    if (field === phoneInput) {
      const digits = phoneInput.value.replace(/\D/g, '');
      return setFieldError(
        phoneInput,
        'error-phone',
        digits.length >= 10 && digits.length <= 15
          ? ''
          : 'Please enter a valid 10 to 15 digit phone number.'
      );
    }
    return true;
  };

  populateServices(categorySelect.value);
  renderTimeSlots();

  categorySelect.addEventListener('change', () => {
    populateServices(categorySelect.value);
    validateField(categorySelect);
    setFieldError(serviceSelect, 'error-service', '');
  });

  serviceSelect.addEventListener('change', () => validateField(serviceSelect));
  expertSelect.addEventListener('change', renderTimeSlots);
  dateInput.addEventListener('change', () => {
    validateField(dateInput);
    renderTimeSlots();
  });

  slotsContainer.addEventListener('click', (event) => {
    const btn = event.target.closest('.slot-btn');
    if (!btn || btn.disabled) return;

    slotsContainer.querySelectorAll('.slot-btn').forEach((b) => b.setAttribute('aria-pressed', 'false'));
    btn.setAttribute('aria-pressed', 'true');
    selectedSlotInput.value = btn.dataset.slot;
    validateField(selectedSlotInput);
  });

  nameInput.addEventListener('blur', () => validateField(nameInput));
  phoneInput.addEventListener('blur', () => validateField(phoneInput));

  // Listen for pre-selections from Services or Experts
  window.addEventListener('salon:preselect-booking', (event) => {
    const { category, serviceId, expertId } = event.detail || {};

    if (!confirmation.hidden) {
      confirmation.hidden = true;
      form.hidden = false;
    }

    if (category) {
      categorySelect.value = category;
      populateServices(category, serviceId || '');
      validateField(categorySelect);
      if (serviceId) validateField(serviceSelect);
    }

    if (expertId && expertSelect) {
      expertSelect.value = expertId;
      renderTimeSlots();
    }

    document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => {
      if (serviceId) {
        dateInput.focus({ preventScroll: true });
      } else {
        categorySelect.focus({ preventScroll: true });
      }
    }, 350);
  });

  const WHATSAPP_NUMBER = '919538383525';

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const fields = [categorySelect, serviceSelect, dateInput, selectedSlotInput, nameInput, phoneInput];
    const results = fields.map((f) => validateField(f));

    if (results.includes(false)) {
      const firstInvalidIndex = results.indexOf(false);
      const target = fields[firstInvalidIndex];
      if (target === selectedSlotInput) {
        slotsContainer.querySelector('.slot-btn:not(:disabled)')?.focus();
      } else {
        target.focus();
      }
      return;
    }

    const categoryText = categorySelect.options[categorySelect.selectedIndex]?.text || '';
    const serviceText = serviceSelect.options[serviceSelect.selectedIndex]?.text || '';
    const expertText = expertSelect.options[expertSelect.selectedIndex]?.text || 'First Available Expert';
    const dateTimeText = `${formatDateDisplay(dateInput.value)} at ${selectedSlotInput.value}`;
    const guestName = nameInput.value.trim();
    const guestPhone = phoneInput.value.trim();

    document.getElementById('confirm-name').textContent = guestName;
    document.getElementById('confirm-service').textContent = serviceText;
    document.getElementById('confirm-expert').textContent = expertText;
    document.getElementById('confirm-datetime').textContent = dateTimeText;
    document.getElementById('confirm-phone').textContent = guestPhone;

    const message = [
      'Hello LookUp Salon, I would like to book an appointment:',
      '',
      `Guest Name: ${guestName}`,
      `Phone: ${guestPhone}`,
      `Category: ${categoryText}`,
      `Service: ${serviceText}`,
      `Specialist: ${expertText}`,
      `Date & Time: ${dateTimeText}`,
    ].join('\n');

    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    const whatsappBtn = document.getElementById('confirm-whatsapp-link');
    if (whatsappBtn) {
      whatsappBtn.href = whatsappUrl;
    }

    form.hidden = true;
    confirmation.hidden = false;
    confirmation.focus();

    const opened = window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    if (!opened) {
      window.location.href = whatsappUrl;
    }
  });

  resetBtn?.addEventListener('click', () => {
    form.reset();
    dateInput.value = toIso(defaultDate);
    populateServices(categorySelect.value);
    renderTimeSlots();
    [categorySelect, serviceSelect, dateInput, nameInput, phoneInput].forEach((el) => {
      el.removeAttribute('aria-invalid');
    });
    ['error-category', 'error-service', 'error-date', 'error-slot', 'error-name', 'error-phone'].forEach((id) => {
      const err = document.getElementById(id);
      if (err) err.textContent = '';
    });
    confirmation.hidden = true;
    form.hidden = false;
    categorySelect.focus();
  });
}
