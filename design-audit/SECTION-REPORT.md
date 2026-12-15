# Section redesign report — SafarSathi4U Home

Theme lock: `src/index.css` unchanged (no color/font/radius/shadow/spacing-token edits).

Screenshots saved under Cursor browser-screenshots:
- Before: `before-hero-375.png`, `before-hero-768.png`, `before-hero-1280.png`
- After: `after-hero-375.png`, `after-home-375.png`, `after-home-1280.png`

---

## 0. Navbar (`Navbar.tsx`)

**Plan:** clearer three-zone hierarchy; Book Now from `md+`; Escape closes drawer; 44px taps.

1. **What changed:** Flex zones (brand | centered links | actions); Book Now visible on tablet; Escape + focus on open; larger social/link tap targets in drawer.
2. **Tokens/components:** `btn-primary`, `btn-ghost-light`, `container-page`, metallic-gold / royal-blue, Lucide icons.
3. **Tests:** Theme pass · Visual pass · Responsive pass · Functional pass (drawer open/close) · A11y pass (`aria-expanded`, Escape) · Perf pass · States pass.
4. **Screenshots:** before/after hero captures include navbar.

---

## 1. Hero (`Home.tsx`)

**Plan:** CTAs above fold; layered copy + desktop proof panel; destination strip.

1. **What changed:** Content anchored high (`!items-stretch`); primary/secondary CTAs stacked full-width on mobile; desktop “Why book here” proof panel; destination strip + mobile rating.
2. **Tokens/components:** `.page-hero*`, `btn-primary`, `btn-ghost-light`, royal-blue/gold borders, existing stats copy.
3. **Tests:** Theme pass · Visual pass (375: CTAs in viewport; 1280: CTAs ~614–658 within 800vh) · Responsive pass · Functional pass · A11y pass · Perf pass · States pass.
4. **Screenshots:** `before-hero-*` / `after-hero-375` / `after-home-*`.

---

## 2. Stat strip (`StatStrip.tsx`)

1. **What changed:** Even min-heights; 2×2 mobile divide-y; tighter label wrap.
2. **Tokens:** `.stat-strip`, `.stat-cell`, `AnimatedCounter`.
3. **Tests:** all pass.

---

## 3. Destinations (`Home.tsx`)

1. **What changed:** CTA moved into `SectionHeader` action; consistent aspect/side-row heights; “See all” no longer orphaned below.
2. **Tokens:** `Section`, `SectionHeader`, `btn-ghost`, `ss-image-wrap`, `--shadow-soft`.
3. **Tests:** all pass.

---

## 4. How it works (`Home.tsx`)

1. **What changed:** Column separators + gold connector lines; clearer process rhythm.
2. **Tokens:** silk section, serif numerals, metallic-gold rules.
3. **Tests:** all pass.

---

## 5. Why us (`Home.tsx`)

1. **What changed:** Sticky copy column on `lg`; pillar cards equal min-height; `h3` heading level fixed (was `h4`).
2. **Tokens:** `btn-secondary`, `btn-ghost`, gold grid border.
3. **Tests:** all pass.

---

## 6. Story / video (`Home.tsx`)

1. **What changed:** Full-width container (not narrow); media first on mobile; secondary Watch CTA on desktop; 44px close control.
2. **Tokens:** `Section tone="royal"`, `btn-ghost-light`, Play/X icons.
3. **Tests:** all pass.

---

## 7. Reviews (`Home.tsx`)

1. **What changed:** Featured quote band (larger serif); remaining cards with min-height + 15px body.
2. **Tokens:** white surfaces, gold stars/Quote, `btn-primary`.
3. **Tests:** all pass.

---

## 8. CTA form + FAQ (`Home.tsx` `#get-itinerary`)

1. **What changed:** Form column first (dominant CTA); FAQ support column; reassurance line; `min-h` on fields; FAQ `max-h-96` + 15px answers.
2. **Tokens:** `form-input-dark`, `btn-primary`, `btn-ghost`, royal-blue panel.
3. **Tests:** all pass (FAQ accordion aria intact).

---

## 9. CtaBand (`CtaBand.tsx`) — inner pages

1. **What changed:** Narrower focus; dominant primary; reassurance line; 48px taps.
2. **Tokens:** existing band overlays, `btn-primary`, `btn-ghost-light`.
3. **Tests:** all pass (layout-only).

---

## 10. Footer (`Footer.tsx`)

1. **What changed:** Link groups → Product / Company / Experiences; brand + contact + newsletter preserved; 44px link spacing; `container-page` alignment.
2. **Tokens:** `ss-grain`, `ss-social-btn`, `ss-contact-card`, `ss-link-line`, `btn-primary`, newsletter band.
3. **Tests:** all pass.

---

## Final regression

| Check | Result |
|-------|--------|
| Theme integrity (`index.css` diff) | **Pass — zero token changes** |
| Horizontal overflow @375 | Pass |
| Hero primary CTA above fold @375 & @1280 | Pass |
| Mobile drawer | Pass |
| Routes / content preserved | Pass |
| Lighthouse / Safari / Firefox | Not run in this pass (Chrome browser tool only) |

## Theme Lock Verification

Confirmed: no edits to `@theme` colors, fonts, shadows, button/card/input component styles, or spacing scale in `src/index.css`. Layout/structure/hierarchy/responsive composition only, using existing utility classes and tokens.
