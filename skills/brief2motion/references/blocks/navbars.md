# Navbars: Modern Navigation Patterns

Real-world sites (studied across `navbar.gallery`'s 537 navbars) rely on five clear structural archetypes. Pick the one that matches the site's depth, use one semantic `<nav>` tree across desktop and mobile, and never fake a desktop menubar with `role="menubar"` for ordinary site links.

## 1. Five Clean-Room Archetypes

| Archetype | Structure & Motion | Best For |
|---|---|---|
| **Floating Glass Pill (Scroll Morph)** | Starts full-width and transparent over the hero; after `64 px` of scroll, smoothly contracts into a centered floating translucent pill (`backdrop-filter: blur(16px)`, 1 px luminous border, subtle shadow). | SaaS launches, AI products, modern landing pages |
| **Structured Mega-Menu** | Compact top bar with 2 to 4 expandable category panels anchored beneath triggers (two-column feature list + highlighted visual card). Native `popover="auto"` or accessible Disclosure (`aria-expanded`, Escape closes, focus stays logical). | Multi-product SaaS, platforms, ecommerce |
| **Minimal Editorial Top Bar** | Hairline bottom rule, left brand mark, center 3 links, right single pill CTA; link underline wipes in horizontally (`scaleX`) on hover. | Editorial stories, portfolios, hardware launches |
| **Full-Screen Kinetic Overlay** | Minimal brand + Menu button at top; clicking opens a high-contrast full-viewport panel with staggered large display links and Escape/backdrop dismiss. | Studios, agencies, creative portfolios |
| **Command Bar (`Cmd+K`) + Compact Nav** | Top nav paired with a search/jump trigger that opens a native `<dialog>` (or `cmdk` in React) for instant keyboard filtering across routes and actions. | Documentation, developer tools, app consoles |

## 2. Semantic HTML + Scroll-Morph Pill + Native Popover Mobile Menu

Uses one `<nav>` landmark, `aria-current="page"`, and native `popover="auto"` (light-dismisses on outside click and Escape with zero third-party modal code).

```html
<header class="nav-shell" data-nav>
  <div class="nav-pill">
    <a class="nav-brand" href="#top">Brand</a>
    <nav class="nav-primary" aria-label="Primary">
      <ul class="nav-links">
        <li><a href="#features">Features</a></li>
        <li><a href="#pricing">Pricing</a></li>
        <li><a href="#faq">Questions</a></li>
      </ul>
      <div class="nav-actions">
        <a class="btn-cta" href="#start">Start free</a>
        <button class="nav-toggle" type="button" popovertarget="mobile-nav" aria-controls="mobile-nav" aria-label="Open menu">
          <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><path d="M3 6h14M3 10h14M3 14h14" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>
        </button>
      </div>
      <div id="mobile-nav" class="nav-drawer" popover="auto">
        <a href="#features">Features</a>
        <a href="#pricing">Pricing</a>
        <a href="#faq">Questions</a>
        <a class="btn-cta" href="#start">Start free</a>
      </div>
    </nav>
  </div>
</header>
```

```css
.nav-shell { position: sticky; top: 0; z-index: 50; padding: 12px clamp(14px, 4vw, 32px); }
.nav-pill {
  max-width: 1180px; margin: 0 auto; display: flex; align-items: center; justify-content: space-between; gap: 16px;
  padding: 10px 14px 10px 20px; border-radius: 999px; border: 1px solid transparent;
  transition: max-width 320ms cubic-bezier(.2,.8,.2,1), background-color 280ms ease, border-color 280ms ease, box-shadow 280ms ease;
}
.nav-shell.is-scrolled .nav-pill {
  max-width: 820px; background: rgb(12 15 24 / 0.78); border-color: rgb(255 255 255 / 0.12);
  backdrop-filter: blur(16px); -webkit-backdrop-filter: blur(16px); box-shadow: 0 12px 36px rgb(0 0 0 / 0.28);
}
.nav-primary { display: flex; align-items: center; gap: 20px; }
.nav-links { display: flex; gap: 22px; list-style: none; margin: 0; padding: 0; }
.nav-toggle { display: none; min-width: 44px; min-height: 44px; place-items: center; border-radius: 999px; border: 1px solid currentColor; background: transparent; color: inherit; cursor: pointer; }
.nav-drawer:popover-open {
  position: fixed; inset: 72px 16px auto 16px; margin: 0; padding: 18px; border-radius: 20px;
  background: #10141f; color: #f8fafc; border: 1px solid rgb(255 255 255 / 0.14);
  display: grid; gap: 10px; box-shadow: 0 24px 60px rgb(0 0 0 / 0.45);
}
@media (max-width: 760px) { .nav-links { display: none; } .nav-toggle { display: inline-grid; } }
```

```js
// Toggle scrolled pill state with one passive scroll check (or kit onScroll)
const nav = document.querySelector('[data-nav]');
const syncNav = () => nav?.classList.toggle('is-scrolled', window.scrollY > 48);
addEventListener('scroll', syncNav, { passive: true });
syncNav();
```

## 3. React / Next.js Adaptation

In React/Next.js, use a shared `layoutId="nav-active"` pill from `motion/react` on the hovered/active link, keep `<header>` scroll-morph via `useScroll` + `useMotionValueEvent`, and use native `<dialog>` or `vaul` / Radix Dialog for mobile drawers.

## 4. Accessibility & QA Guardrails

- **Sticky bar never obscures keyboard focus:** set `html { scroll-padding-top: 96px; }` so Tabbing through anchored sections never hides focused controls behind the sticky pill (`check_layout.mjs` enforces WCAG 2.4.11).
- **Mobile tap target:** menu button and drawer links are at least `44 x 44 px`.
- **Backdrop readability:** never place light text on a `blur()` pill without at least `0.72` opaque backing fill so contrast holds over bright sections.
- **Reduced motion:** pill switches state cleanly without sliding/bouncing (`kit/kit.css` zeroes transitions).
