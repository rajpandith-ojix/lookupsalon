# Technical Architecture — Sorel Hair & Grooming

**Stack:** HTML5 + CSS3 + Vanilla JavaScript (ES Modules)  
**Constraints:** Zero frameworks, zero TypeScript, zero build step, zero runtime npm dependencies.

---

## 1. File Structure

```text
lookupsalon/
├── index.html
├── robots.txt
├── sitemap.xml
├── planning/
│   ├── salon-website-research.md
│   ├── design-analysis.md
│   ├── skills-installed.md
│   ├── website-design-plan.md
│   └── technical-architecture.md
├── assets/
│   ├── fonts/                  # Google Fonts fallback / local font-face support
│   ├── icons/                  # Monochrome SVG icons (favicon.svg, UI icons)
│   └── images/                 # Local optimized salon photography + logo.jpeg
├── css/
│   ├── variables.css           # Design tokens, fluid clamp() scales, z-index, timing
│   ├── base.css                # Reset, typography, focus-visible, skip-link
│   ├── layout.css              # Container, section rhythm, CSS Grid & Flexbox primitives
│   ├── components.css          # Header, drawer, hero, services, experts, gallery, booking, footer
│   ├── animations.css          # Scroll-reveal states, transitions, prefers-reduced-motion
│   └── responsive.css          # Breakpoints: 1440px, 1280px, 1024px, 768px, 390px, 360px
└── js/
    ├── main.js                 # Bootstrapper, IntersectionObserver reveals, header scroll state
    ├── navigation.js           # Mobile drawer toggle, focus trap, Escape & backdrop handling
    ├── services.js             # Men/Women tablist switcher, catalog data, booking pre-selection
    ├── gallery.js              # Category filter buttons & accessible lightbox modal
    └── booking.js              # Validation, dynamic time slots, expert pre-selection, confirmation
```

### Stylesheet & Script Load Order
1. **CSS (`<head>`):** `variables.css` → `base.css` → `layout.css` → `components.css` → `animations.css` → `responsive.css` (using `@layer reset, tokens, base, layout, components, animations, responsive;`).
2. **JS (`<head>` or end of `<body>`):** `<script type="module" src="js/main.js"></script>`.

---

## 2. HTML5 Semantic Structure & SEO

- **Landmarks:** `<a class="skip-link" href="#main-content">`, `<header>`, `<div id="mobile-drawer" role="dialog" aria-modal="true">`, `<main id="main-content">`, 10 semantic `<section>` landmarks, `<footer>`, and `<div id="gallery-lightbox" role="dialog" aria-modal="true">`.
- **Heading Hierarchy:** Single `<h1>` in `#home` (Hero), `<h2>` for each major section, `<h3>` for service titles, experts, and sub-blocks. No skipped levels.
- **ARIA Contracts:**
  - `role="tablist"` / `role="tab"` / `role="tabpanel"` for Men's & Women's services with arrow-key support.
  - `aria-pressed` on gallery filter buttons + `aria-live="polite"` status updates.
  - `aria-invalid` + `aria-describedby` + `role="alert"` on booking form field errors.
- **SEO & Structured Data:**
  - Semantic `<title>`, `<meta name="description">`, Open Graph (`og:title`, `og:description`, `og:image`, `og:type`), Twitter Card, canonical URL, `robots.txt`, `sitemap.xml`, and `schema.org/HairSalon` JSON-LD.

---

## 3. CSS3 Architecture

- **Tokens (`variables.css`):** Exact Sorel palette (`#F7F4EE`, `#EFEAE0`, `#211B18`, `#1E1D1B`, `#6E665E`, `#8C6A4A`, `#C9B296`, `#DDD5C7`), `Cormorant Garamond` + `DM Sans` via Google Fonts with `display=swap`, fluid `clamp()` type and spacing scales.
- **Logical Properties:** `margin-inline`, `padding-block`, `padding-inline`, `border-block-end` for clean maintainable spacing.
- **Zero-CLS Media:** Every `<img>` has explicit `width` and `height` attributes plus CSS `aspect-ratio` and `object-fit: cover`.
- **Motion (`animations.css`):** Only GPU-composited `transform`, `opacity`, and initial `clip-path` reveals. Strict `@media (prefers-reduced-motion: reduce)` fallback.

---

## 4. JavaScript Module Organization

- **`js/main.js`:** Initializes all modules, runs one-way `IntersectionObserver` for `.reveal` elements (immediately visible if `prefers-reduced-motion: reduce`), toggles `.is-scrolled` on `<header>`.
- **`js/navigation.js`:** Controls mobile drawer open/close, focus trap (`Tab` / `Shift+Tab`), `Escape` key, body scroll lock, and focus restoration.
- **`js/services.js`:** Renders and switches between Women's (6 categories) and Men's (5 categories) services with keyboard-accessible tabs; dispatches/calls booking pre-selection when a user clicks `Book` on any service.
- **`js/gallery.js`:** Filters gallery items by category and powers an accessible keyboard-navigable lightbox (`ArrowLeft`, `ArrowRight`, `Escape`, focus trap).
- **`js/booking.js`:** Syncs Category → Service dropdowns, accepts Expert pre-selection from `#experts`, generates dynamic sample time slots (blocking Mondays as closed), validates Name, Phone, Category, Service, Date, and Time Slot, and displays a clear demo confirmation card with reset option.

---

## 5. Asset Strategy

- **Logo:** Copy existing `logo.jpeg` from root into `assets/images/logo.jpeg`.
- **Photography:** Download genuine, high-resolution, curated salon/hair/barber/interior photography locally into `assets/images/` (using verified Unsplash/Pexels salon photography) so all images load reliably offline/locally with zero broken hotlinks, lazy-loaded below the fold (`loading="lazy" decoding="async"`), while hero LCP image loads eagerly (`fetchpriority="high"`).
- **Icons:** Clean monochrome inline/asset SVGs with `aria-hidden="true"`.

---

## 6. Responsive & QA Plan

- **Viewports Tested:** `1440px`, `1280px`, `1024px`, `768px`, `390px`, `360px`.
- **QA Checks (Independent Browser Subagent):**
  - Serve locally over HTTP (`python -m http.server`) and inspect every section in Chrome.
  - Verify zero horizontal overflow (`scrollWidth <= innerWidth`) across all 6 viewports.
  - Test navigation links, mobile drawer focus trap, Women/Men service switching + booking pre-selection, gallery filter + lightbox, booking form validation (empty, invalid phone, Monday closed date, valid demo submission), image loading (`naturalWidth > 0`), zero console errors, keyboard accessibility, and animation smoothness.
