# Studio UI Blocks & Micro-Interaction Blueprints

Motion only lands when the layout anatomy underneath it is sharp. These six clean-room blueprints cover the exact UI sections visitors judge first, with dual **Vanilla HTML/CSS/Kit** and **React/Next.js + Tailwind** patterns, keyboard/ARIA accessibility, and reduced-motion behavior.

| Blueprint | What It Covers | Read When the Brief Mentions |
|---|---|---|
| [Navbars](navbars.md) | Floating glass pill morph on scroll, semantic `<nav>` + native `popover="auto"` mobile menu, mega-menu, full-screen kinetic overlay, `Cmd+K` command bar | navbar, header, navigation, mega-menu, sticky header, mobile drawer, command bar |
| [CTAs & Pricing](cta-pricing.md) | Border-beam / shimmer CTA, spring monthly/annual billing toggle with rolling prices, spotlight pricing cards, inline waitlist capture with real states | CTA, pricing, plans, billing toggle, signup, waitlist, conversion block, hero button |
| [Footers](footers.md) | Oversized kinetic brand wordmark, sticky curtain reveal, bento newsletter + sitemap grid, ambient shader footer | footer, site closure, sitemap footer, giant footer wordmark, sticky footer |
| [Dashboards & App UI](dashboards.md) | Interactive KPI sparkline cards, live filterable data table, tabbed command console, inspector drawer, real empty/loading/error states | dashboard, console, app screen, admin UI, analytics, wallet, workspace, bento widgets |
| [Micro-Interactions](micro-interactions.md) | 60fps spring curves, tactile press-scale, magnetic pull, blur-fade sheet transitions, stateful morphing button, shared-element active pill | micro-interaction, spring feel, tactile button, hover polish, 60fps, iOS feel, snappy UI |
| [3D & Animated Icons](icons-3d.md) | CC0 `3dicons` workflow, animated SVG icons (`pqoqubbw/icons`), procedural CSS/SVG/Three.js 3D glass & clay icon badges | 3D icons, clay icons, animated icons, tactile badges, icon set |

## How to Use a Block

1. Run `scripts/detect_stack.mjs` to see whether you are dropping this block into an existing React/Next.js app or building a standalone HTML page.
2. Pick **one** clear archetype per section (for example: floating glass pill navbar + aurora shader hero + interactive billing toggle pricing + oversized wordmark footer). Never mash conflicting styles together.
3. Replace every label, link, metric, and color token with the brief's own subject and palette. Never invent metrics, ratings, or logos.
4. Run `check_site.mjs` and inspect the desktop (1440 px) and mobile (390 px, 320 px) screenshots before delivering.
