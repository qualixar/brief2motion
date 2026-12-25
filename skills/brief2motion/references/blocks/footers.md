# Footers: Memorable Closures & Site Architecture

Most AI-generated sites collapse at the bottom into an abrupt three-link grey strip. Study `footer.design` and `scrolltide.co/sections` to see how deliberate footers give a site studio weight: strong typographic scale, clear utility columns, and a calm visual close.

## 1. Four Clean-Room Footer Archetypes

| Archetype | Structure & Motion | Best For |
|---|---|---|
| **Oversized Display Wordmark** | Structured 3-to-4 column directory + newsletter/CTA above, anchored by a full-bleed brand wordmark (`font-size: clamp(3.5rem, 14vw, 12rem)`) that gently rises or shifts subtly on scroll entry. | SaaS, studios, hardware, modern brand launches |
| **Sticky Curtain Reveal** | `<main>` carries an opaque background and higher `z-index` (`2`); the `<footer>` sits `position: sticky; bottom: 0; z-index: 1` so scrolling past the final band uncovers the footer like a stage curtain (desktop only, tall viewports). | Portfolios, agencies, narrative product pages |
| **Bento Utility Footer** | Rounded dark or warm surface card split into modular bento cells: brand pitch + status badge, sitemap links, newsletter form, and legal/version row. | Developer tools, APIs, multi-product SaaS |
| **Ambient Shader Close** | Subtle low-contrast WebGL2 shader canvas (`kit/shader-bg.js`, e.g., `aurora` or `nebula-smoke`) behind the CTA + sitemap band, automatically paused until the footer scrolls into view (`IntersectionObserver`). | Cinematic product launches, creative platforms |

## 2. Oversized Wordmark + Bento Directory Sketch

```html
<footer class="site-footer">
  <div class="footer-top">
    <div class="footer-brand">
      <p class="footer-tagline">Built for teams that ship measured web motion.</p>
      <a class="btn-secondary" href="#start">Start a project</a>
    </div>
    <nav class="footer-cols" aria-label="Footer">
      <div>
        <h3>Product</h3>
        <ul><li><a href="#features">Features</a></li><li><a href="#pricing">Pricing</a></li><li><a href="#changelog">Changelog</a></li></ul>
      </div>
      <div>
        <h3>Resources</h3>
        <ul><li><a href="#docs">Docs</a></li><li><a href="#examples">Examples</a></li><li><a href="#status">Status</a></li></ul>
      </div>
      <div>
        <h3>Legal</h3>
        <ul><li><a href="#privacy">Privacy</a></li><li><a href="#terms">Terms</a></li><li><a href="#licence">Licence</a></li></ul>
      </div>
    </nav>
  </div>
  <div class="footer-mark" aria-hidden="true">SOLSTICE</div>
  <div class="footer-bottom">
    <p>&copy; 2026 Solstice Labs</p>
    <a href="#top">Back to top</a>
  </div>
</footer>
```

```css
.site-footer {
  margin-top: clamp(64px, 10vw, 120px); padding: clamp(48px, 7vw, 88px) clamp(18px, 5vw, 64px) 28px;
  border-top: 1px solid rgb(255 255 255 / 0.10); background: #07090f; color: #e2e8f0; overflow: hidden;
}
.footer-top { display: grid; grid-template-columns: minmax(0, 1.2fr) minmax(0, 2fr); gap: clamp(28px, 5vw, 64px); }
.footer-cols { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 24px; }
.footer-cols ul { list-style: none; margin: 12px 0 0; padding: 0; display: grid; gap: 10px; }
.footer-cols a { color: #94a3b8; text-decoration: none; display: inline-block; padding: 4px 0; }
.footer-cols a:hover { color: #f8fafc; }
.footer-mark {
  margin-top: clamp(32px, 6vw, 64px); font-family: var(--font-display, system-ui);
  font-size: clamp(3.2rem, 14vw, 11.5rem); font-weight: 800; letter-spacing: -0.045em; line-height: 0.86;
  background: linear-gradient(180deg, rgb(255 255 255 / 0.24), rgb(255 255 255 / 0.04));
  -webkit-background-clip: text; background-clip: text; color: transparent; user-select: none;
}
.footer-bottom { margin-top: 24px; padding-top: 18px; border-top: 1px solid rgb(255 255 255 / 0.08); display: flex; justify-content: space-between; flex-wrap: wrap; gap: 12px; font-size: 0.875rem; color: #94a3b8; }
@media (max-width: 760px) { .footer-top, .footer-cols { grid-template-columns: 1fr; } }
```

## 3. Accessibility & Layout Traps

- **Never overflow 320 px wide:** oversized display wordmarks must sit inside `overflow: hidden` and scale down via `clamp()` so they never trigger horizontal scroll on narrow phones.
- **Sticky curtain safety:** only enable `position: sticky; bottom: 0` inside `@media (min-height: 700px) and (min-width: 900px) and (prefers-reduced-motion: no-preference)`. If the footer is taller than the viewport, sticky reveal traps content off-screen.
- **Contrast on footer links:** muted links must still clear WCAG AA `4.5:1` (`#94a3b8` on `#07090f` is `7.1:1`; `#64748b` on `#07090f` fails on lighter dark grounds).
