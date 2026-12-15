# SafarSathi4U — Theme-Locked Layout Redesign

## Theme inventory (locked — do not change)

### Colors
- royal-blue `#001A4D`, royal-blue-lt `#002D80`, royal-blue-deep `#00091E`
- metallic-gold `#D4AF37`, gold-muted `#C5A028`, gold-accent `#E8C547`
- silk-white `#F9FBFD`, ivory `#FDFCF8`, muted `#6B7280`, text `#0A1128`

### Typography
- serif: Cormorant Garamond · sans: DM Sans · display: Playfair Display
- section-heading / section-subheading / form-label scales in `index.css`

### Shadows / surfaces
- `--shadow-soft`, `--shadow-gold`
- Components: `.btn-*`, `.royal-card`, `.page-hero*`, `.form-*`, `.stat-*`, `.intensity-*`

### Shared components
PageHero, Section, SectionHeader, StatStrip, CtaBand, Container, Navbar, Footer, Layout, AnimatedCounter

## Routes audited
| Route | Page | Sections |
|-------|------|----------|
| `/` | Home | Hero, Trust, Destinations, How it works, Why us, Story/video, Reviews, FAQ+Form |
| `/about` | About | Hero, Story, Values, Timeline, CtaBand |
| `/services` | Services | Hero, StatStrip, Core (3 zig-zag), Add-ons, CtaBand |
| `/packages` | Packages | Hero, StatStrip, Package grid, Custom, CtaBand |
| `/adventure` | Adventure | Hero, StatStrip, Filters+grid, Safety, Process, CtaBand |
| `/contact` | Contact | Hero, Channels+Form |
| `/hotelbooking` | redirect → `/services` | (orphan page file kept; not routed) |

## Problems found
1. **Home** — Trust strip duplicates StatStrip markup; FAQ lacks `aria-controls`; destinations side cards cramped on tablet; no clear “next” cue after hero.
2. **About** — Timeline is a single narrow column on large screens (wasted space); story metrics underemphasized vs image.
3. **Services** — Long vertical zig-zag causes scroll fatigue; secondary services feel disconnected from inquire CTAs.
4. **Packages** — Flat 2×2 grid; no featured hierarchy; custom + trust bullets compete.
5. **Adventure** — Filter chips under ~44px tap target; card meta row crowded; empty filter state OK.
6. **Contact** — Channels before form on mobile (conversion should lead with form).
7. **Navbar** — Mobile menu button 40×40 (<44px); drawer links OK.
8. **Footer** — Newsletter form can overflow awkwardly mid-widths; contact cards fine.

## Redesign plan (layout only)

### Home
- Goal: clearer conversion path + shared primitives.
- Use StatStrip; tighten destinations stack; FAQ a11y ids; keep form primary on mobile.

### About
- Goal: better large-screen use of timeline + story.
- Timeline: year left / content right on md+; keep vertical rail.

### Services
- Goal: scannable pillars without restyling cards.
- Keep zig-zag but add sticky-ish section index on lg; denser highlight list; secondary as equal CTA row.

### Packages
- Goal: featured first package, then grid.
- First package full-width editorial; remaining 3 in grid; trust strip under custom only.

### Adventure
- Goal: a11y filters + clearer card hierarchy.
- min-h 44px filters; price as primary meta; reserve CTA sticky at card bottom.

### Contact
- Goal: mobile conversion.
- Form `order-1` mobile / channels `order-2`; desktop unchanged (channels left, form right).

### Shell (Navbar/Footer)
- 44px menu hit area; newsletter stacks cleanly below lg.
