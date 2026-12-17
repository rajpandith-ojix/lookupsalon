# Sorel Hair & Grooming — Website Design Plan

---

## 1. Creative Direction Evaluation & Selection

### Candidate Directions Evaluated
1. **Modern Luxury:** Signals high perceived value and spatial restraint, but risks cold hotel-spa clichés if ungrounded.
2. **Editorial Beauty Magazine:** Expressive serif typography, asymmetric grids, and authentic hair-movement photography; needs structured utility so it remains easy to book.
3. **Minimalist Premium Grooming:** Crisp service menus and utilitarian clarity appreciated by men's grooming clients, but can feel austere alone.
4. **Contemporary Boutique Salon:** Warm and neighborhood-focused, but can look generic without strong typographic and grid discipline.

### Selected Direction: Editorial Beauty & Grooming Atelier
We select **Editorial Beauty Magazine** as the dominant visual direction, paired with **Minimalist Premium Grooming** as the supporting structural influence.

- **Unisex Without Clichés:** No pink-for-women or black-for-men splits. Both audiences share one warm architectural material palette: plaster ivory, off-white stone, deep espresso wood, charcoal ink, muted taupe, and burnished bronze/champagne accents.
- **Craft-First Hierarchy:** Scissor-over-comb tapers, straight-razor shaves, dimensional balayage, and bridal styling are presented with equal editorial respect.

---

## 2. Brand Identity

- **Brand Name:** **Sorel** (*Sorel Hair & Grooming*)
- **Tagline:** *Precision cuts, lived-in color, and restorative grooming under one roof.*
- **Location (Editable Placeholder):** `418 Mercer Street, Suite 2B, Downtown District`
- **Hours (Editable Placeholder):** Tue–Sat `09:00 – 20:00` | Sun `10:00 – 17:00` | Mon `Closed`
- **Contact (Editable Placeholder):** `hello@sorelsalon.com` | `+1 (555) 234-8910`
- **Voice & Tone:** Composed, knowledgeable, warm, and specific. No em dashes, no buzzwords (*elevate, unlock, seamless, bespoke, pamper*), and sample testimonials/prices clearly labeled as sample content.

---

## 3. Color System (WCAG AA Verified)

| Token | Role | Hex | OKLCH |
| :--- | :--- | :--- | :--- |
| `--bg-ivory` | Primary page canvas (75% of page) | `#F7F4EE` | `oklch(0.967 0.009 85)` |
| `--bg-offwhite` | Secondary / elevated surface | `#EFEAE0` | `oklch(0.935 0.013 82)` |
| `--bg-espresso` | Dark anchor sections & footer | `#211B18` | `oklch(0.225 0.015 45)` |
| `--text-charcoal` | Primary body & heading ink | `#1E1D1B` | `oklch(0.230 0.004 75)` |
| `--text-taupe` | Secondary metadata & durations | `#6E665E` | `oklch(0.515 0.015 65)` |
| `--text-ivory` | Primary text on dark surfaces | `#F7F4EE` | `oklch(0.967 0.009 85)` |
| `--border-taupe` | 1px hairline dividers | `#DDD5C7` | `oklch(0.875 0.015 80)` |
| `--accent-bronze` | Primary CTA & active controls | `#8C6A4A` | `oklch(0.545 0.065 60)` |
| `--accent-bronze-hover` | CTA hover state | `#75563A` | `oklch(0.470 0.065 58)` |
| `--accent-champagne` | Accents & links on dark espresso | `#C9B296` | `oklch(0.765 0.045 70)` |

---

## 4. Typography System

Maximum **two** font families:
1. **Display Serif:** `Cormorant Garamond` (`400`, `500`, `600`, `400 italic`)
2. **UI & Body Sans:** `DM Sans` (`400`, `500`, `600`)

| Role | Font | Fluid Size (`clamp`) | Weight | Line Height | Tracking |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Hero H1** | Cormorant Garamond | `clamp(2.75rem, 5.5vw, 4.75rem)` | 500 | `1.04` | `-0.02em` |
| **Section H2** | Cormorant Garamond | `clamp(2.0rem, 3.5vw, 3.25rem)` | 500 | `1.10` | `-0.015em` |
| **Editorial H3** | Cormorant Garamond | `clamp(1.35rem, 2vw, 1.75rem)` | 500 | `1.20` | `-0.01em` |
| **Body Lead** | DM Sans | `clamp(1.0625rem, 1.25vw, 1.1875rem)` | 400 | `1.60` | `0em` |
| **Body Default** | DM Sans | `1rem` | 400 | `1.65` | `0em` |
| **Prices & Durations** | DM Sans | `0.9375rem` | 500 | `1.50` | `0em` (`tabular-nums`) |

---

## 5. Sitemap & Homepage Section-by-Section Spec

Single-page primary experience (`index.html`) with deep-linked sections:
`#home`, `#about`, `#services`, `#why-us`, `#experts`, `#gallery`, `#testimonials`, `#booking`, `#contact`.

1. **Navigation (`<header>`):**
   - Brand logo (`logo.jpeg` + `Sorel` wordmark), links (`Home`, `About`, `Services`, `Our Experts`, `Gallery`, `Contact`), prominent `Book Appointment` button.
   - Mobile (`< 900px`): Compact `Book` button stays visible in top bar alongside hamburger menu opening an accessible slide-over drawer.
2. **Hero Section (`#home`):**
   - Asymmetric `5 / 7` editorial split (NOT centered text over gradient). Left: strong `Cormorant Garamond` headline, concise supporting description, Primary CTA (`Book an Appointment`), Secondary CTA (`Explore Services`), subtle studio credentials. Right: high-resolution editorial salon portrait (`4:5`) + secondary studio detail frame (`1:1`).
3. **About the Salon (`#about`):**
   - Asymmetric image-and-text composition on `--bg-offwhite` communicating salon philosophy, consultation-led expertise, customer comfort, and hygiene commitment.
4. **Services (`#services`):**
   - Clean accessible **Women / Men** category switcher (`role="tablist"`) so both audiences browse effortlessly without duplicating the site.
   - **Men:** Haircuts & Styling, Beard Grooming, Shaving, Hair Treatments, Facial Treatments.
   - **Women:** Haircuts & Styling, Hair Coloring, Hair Spa, Bridal Services, Facial & Skincare, Beauty Treatments.
   - Each item shows service image, title, short description, clearly editable sample starting price (`From $...`), estimated duration (`45 min`, `60 min`, etc.), and a `Book` button that pre-selects the service in `#booking`.
5. **Why Choose Us (`#why-us`):**
   - Dark espresso anchor band (`--bg-espresso`) with editorial split layout (architectural studio photography + numbered editorial list—no generic icon cards) covering: Experienced Professionals, Premium Botanical & Clinical Products, Hospital-Grade Hygiene, Personalized Consultation, and Unhurried Comfort.
6. **Our Experts (`#experts`):**
   - Asymmetric intro + stylist/barber portraits (`4:5`) with Name, Specialization, Experience, and concise bio, plus `Book with [Name]` pre-selection link.
7. **Salon Gallery (`#gallery`):**
   - Filterable (`All`, `Interiors`, `Women's Styling`, `Men's Grooming`, `Color & Craft`) asymmetric CSS Grid mosaic + accessible lightbox modal.
8. **Testimonials (`#testimonials`):**
   - Curated sample client reviews with ratings, names, and service context, explicitly labeled as **Sample Client Reviews** for transparency.
9. **Appointment Booking (`#booking`):**
   - Interactive frontend demo form: Men's/Women's category selector, Service dropdown (auto-filtered by category), Preferred Professional, Date picker (disabling Mondays when closed), Dynamic sample time-slot pills, Customer Name, Phone Number, inline validation, and structured booking confirmation card (explicitly labeled as a frontend booking demo).
10. **Location & Contact (`#contact`):**
    - Editable address, phone number, business hours, interactive Google Maps embed/placeholder card, and WhatsApp direct chat link placeholder.
11. **Footer (`<footer>`):**
    - Sorel branding, quick navigation, service category links, contact details, social links, and copyright.

---

## 6. Wireframe & Mobile Design Plan

- **Desktop (1440px / 1280px):** Asymmetric `12-column` grid (`max-width: 1320px`), generous vertical rhythm (`96px–128px`), `4:5` portraits, 2-column editorial service rows, asymmetric gallery spans.
- **Tablet (1024px / 768px):** Split grids adapt to balanced 2-column or stacked proportions; mobile drawer activates below `900px`.
- **Mobile (390px / 360px):** Single-column editorial flow, `44px × 44px` minimum tap targets, full-width primary CTAs, `16px` form inputs (preventing iOS zoom), zero horizontal overflow (`overflow-x: clip`), `100dvh` safe sizing.

---

## 7. Animation Plan

- **Tokens:** `--ease-editorial: cubic-bezier(0.22, 1, 0.36, 1)`, `--duration-reveal: 600ms`, `--duration-ui: 180ms`.
- **Effects:** Subtle hero entrance, one-way `IntersectionObserver` section/image reveals (`opacity` + `translateY` / `clip-path`), hairline hover underlines, subtle image zoom on `pointer: fine`, accessible drawer & lightbox transitions.
- **Reduced Motion:** Full `@media (prefers-reduced-motion: reduce)` support disabling transforms and revealing content immediately.
