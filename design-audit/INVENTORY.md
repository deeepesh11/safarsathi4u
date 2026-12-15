# SafarSathi4U — Section Inventory & Theme Lock

## Surface
Home page (`/`) + global shell (Navbar, Footer, WhatsApp FAB). Inner pages reuse `PageHero`, `StatStrip`, `Section`, `CtaBand`.

## Sections (top → bottom)

| # | Section | File / Component | Purpose |
|---|---------|------------------|---------|
| 0 | Navbar | `Navbar.tsx` | Sticky site nav, mobile drawer, Book Now CTA |
| 1 | Hero | `Home.tsx` + `.page-hero*` | Brand, value prop, primary/secondary CTAs, full-bleed image |
| 2 | Trust strip | `StatStrip.tsx` | Social proof stats (travelers, destinations, rating, support) |
| 3 | Destinations | `Home.tsx` + `Section` | Featured + side destination cards → packages |
| 4 | How it works | `Home.tsx` + `Section` | 3-step booking process |
| 5 | Why us | `Home.tsx` + `Section` | Editorial split + 4 benefit pillars |
| 6 | Story / Video | `Home.tsx` + `Section` | Video teaser + play |
| 7 | Reviews | `Home.tsx` + `Section` | Testimonial quote cards |
| 8 | FAQ + Form (CTA) | `Home.tsx` `#get-itinerary` | FAQ accordion + WhatsApp itinerary form |
| 9 | Footer newsletter | `Footer.tsx` | Email subscribe band |
| 10 | Footer main | `Footer.tsx` | Brand, links, contact, social, copyright |
| 11 | WhatsApp FAB | `Layout.tsx` | Persistent chat CTA |

## Allowed design vocabulary (THEME LOCK)

### Colors (`@theme` / Tailwind)
`royal-blue`, `royal-blue-lt`, `royal-blue-deep`, `metallic-gold`, `gold-muted`, `gold-accent`, `silk-white`, `ivory`, `muted`, `text`

### Fonts
`font-serif` (Cormorant Garamond), `font-sans` (DM Sans), `font-playfair` (Playfair Display)

### Shadows
`--shadow-soft`, `--shadow-gold`

### Layout / type components
`.container-page`, `.container-narrow`, `.section-shell*`, `.section-heading*`, `.section-subheading*`, `.section-rule`, `.page-hero*`

### Buttons / forms / surfaces
`.btn-primary`, `.btn-secondary`, `.btn-ghost`, `.btn-ghost-light`, `.btn-text`, `.royal-card`, `.glass-royal`, `.stat-strip`, `.stat-cell`, `.form-label`, `.form-input`, `.form-input-dark`

### Utilities
`.ss-image-wrap`, `.ss-link-line`, `.ss-social-btn`, `.ss-contact-card`, `.ss-grain`, `.ss-shimmer-bar`, `.ss-gold-text`, Lucide icons

### Shared React components
`Section`, `SectionHeader`, `StatStrip`, `PageHero`, `CtaBand`, `Container`, `AnimatedCounter`

**Rule:** Layout / structure / hierarchy / responsive only. Zero new colors, fonts, radii, shadows, or spacing-scale tokens.
