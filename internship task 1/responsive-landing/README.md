# Nexora — Responsive SaaS Landing Page

A fully responsive landing page built from a design brief for a fictional workflow-automation SaaS product, **Nexora**.

🔗 **Live demo:** _add your deployed link here_
🎥 **Walkthrough video:** _add your LinkedIn video link here_

---

## Why Plain HTML/CSS/JS (no framework)

I chose **plain HTML, CSS, and vanilla JavaScript** instead of React/Vue/Angular for this task, deliberately:

- The brief only needed a static, content-driven marketing page — no routing, no state management, no data fetching. Pulling in a framework and a build step (Vite/webpack) would have added complexity without adding value.
- It proves the underlying skill the task is testing — component thinking, responsive CSS, and a design system — without a framework doing that work for me.
- Zero build tooling means anyone can open `index.html` directly (or via Live Server) and it just runs. No `npm install`, no bundler config.
- Vanilla JS still lets me demonstrate a genuine **component-based architecture** (see below) — the same mental model React uses, just without JSX or a virtual DOM.

## Component-Based Structure

Even without a framework, the UI is broken into independent, reusable components. Each section of the page is its own JS file that owns a single responsibility: it renders its own HTML into a dedicated mount point (`<div id="...-root">`) in `index.html`.

```
responsive-landing/
├── index.html                 # Page shell + mount points for each component
├── css/
│   └── styles.css             # Design system (tokens) + component styles + responsive breakpoints
├── js/
│   ├── main.js                # Mounts every component on DOMContentLoaded
│   └── components/
│       ├── navbar.js          # Sticky nav + mobile hamburger menu
│       ├── hero.js            # Hero section with primary CTAs
│       ├── logos.js           # "Trusted by" social proof strip
│       ├── features.js        # Responsive feature card grid (data-driven)
│       ├── pricing.js         # 3-tier pricing grid (data-driven)
│       ├── testimonials.js    # Customer review cards (data-driven)
│       ├── cta.js             # Final conversion call-to-action
│       └── footer.js          # Sitemap links + legal bar
└── README.md
```

Each component:
- Is a single JS function (e.g. `renderHero()`) that generates its own HTML string and injects it into its root element.
- Can be reordered, removed, or reused independently — `main.js` just calls each render function once the DOM is ready.
- Data-driven sections (`features`, `pricing`, `testimonials`, `logos`) build their markup from a JS array, so adding a new plan/feature/review means editing one array, not duplicating HTML.

## Design System

All colors, spacing, typography, and radii are defined once as CSS custom properties (`:root` variables) in `styles.css`, then consumed everywhere else — nothing is hardcoded twice.

- **Colors:** dark navy background (`--color-bg`) with a gold accent (`--color-gold`) used consistently for CTAs, highlights, and hover states.
- **Typography:** `Sora` for headings (bold, geometric), `Inter` for body text (readable at small sizes). A fixed type scale (`--fs-xs` → `--fs-4xl`) keeps hierarchy consistent.
- **Spacing:** a 4px-based spacing scale (`--sp-1` → `--sp-16`) used for all padding/margin/gaps.
- **Visual hierarchy:** one primary CTA color (gold gradient buttons), one heading font, and generous whitespace so the eye always knows where to look first (Hero → Features → Pricing → Proof → CTA).

## Responsive Breakpoints

Built **mobile-first**: base styles target mobile, then progressively enhanced with `min-width` media queries.

| Breakpoint | Width | Changes |
|---|---|---|
| Mobile (base) | < 640px | Single-column layout, nav collapses into a hamburger menu, full-width buttons |
| Tablet | ≥ 640px | Features & testimonials become 2-column grids |
| Tablet/Desktop | ≥ 768px | Pricing becomes 3-column, footer becomes 3-column |
| Desktop | ≥ 1024px | Features & testimonials become 3-column, footer becomes 4-column, full nav links visible |

## How to Run Locally

See the step-by-step instructions provided separately (VS Code + Live Server, no install required).

## Tech Used

- HTML5
- CSS3 (custom properties, Grid, Flexbox, media queries)
- Vanilla JavaScript (ES6+, component-style DOM rendering)
- Google Fonts (Sora, Inter)
