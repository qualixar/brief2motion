# CTAs & Pricing Blocks: Conversion Sections With Craft

Strong landing pages earn clicks through clarity, visual focus, and tactile feedback rather than loud popups. Study `cta.gallery` for layout rhythm and apply these clean-room patterns.

## 1. High-Craft CTA Archetypes

| Pattern | How It Works | Reduced-Motion Form |
|---|---|---|
| **Shimmer / Border-Beam Primary Button** | Solid high-contrast pill button with a subtle rotating conic highlight along a 1 px outer ring (`@property --angle`), plus a crisp `scale(0.97)` press response. | Static crisp 1 px border highlight, no rotation. |
| **Magnetic Glow Action** | On fine pointers (`@media (pointer: fine)`), the CTA subtly tracks cursor offset (`<= 6 px`) and reveals a radial sheen following pointer coordinates (`--mx`, `--my`). | Static focus/hover elevation only. |
| **Split Conversion Band** | Dark atmospheric card (backed by a calm shader or radial spotlight) framing one clear headline, one concrete outcome sentence, primary CTA, and a quiet secondary path ("Compare plans" or "Read the docs"). | Held shader frame; instant hover states. |
| **Inline Waitlist / Email Capture** | Single-row pill input + submit button with declared states: idle, validation error (inline message + preserved value), loading status, and clear confirmation receipt. | Instant state swap, live region announces receipt. |

## 2. Interactive Pricing Block (Spring Billing Toggle + Tabular Numbers)

Always display currency, billing cadence, limits, and exact next action. Use `font-variant-numeric: tabular-nums` and announce price updates to screen readers via an `aria-live="polite"` summary or explicit text update.

```html
<section class="pricing" aria-labelledby="pricing-h">
  <div class="pricing-head">
    <h2 id="pricing-h">Simple plans</h2>
    <div class="billing-switch" role="group" aria-label="Billing interval">
      <button type="button" data-bill="monthly" aria-pressed="true">Monthly</button>
      <button type="button" data-bill="annual" aria-pressed="false">Annual <span class="badge">Save 20%</span></button>
    </div>
  </div>
  <div class="pricing-grid">
    <article class="plan">
      <h3>Starter</h3>
      <p class="price"><span data-price data-monthly="$18" data-annual="$14">$18</span><span class="per">/mo</span></p>
      <a class="btn-secondary" href="#signup">Choose Starter</a>
    </article>
    <article class="plan plan-featured">
      <div class="plan-beam" aria-hidden="true"></div>
      <h3>Studio</h3>
      <p class="price"><span data-price data-monthly="$48" data-annual="$38">$48</span><span class="per">/mo</span></p>
      <a class="btn-beam" href="#signup">Start 14-day trial</a>
    </article>
  </div>
</section>
```

```css
@property --beam { syntax: '<angle>'; initial-value: 0deg; inherits: false; }
.btn-beam {
  position: relative; display: inline-flex; align-items: center; justify-content: center; gap: 8px;
  min-height: 46px; padding: 0 24px; border-radius: 999px; font-weight: 600; text-decoration: none;
  color: #0b0e14; background: #f8fafc; border: 1px solid transparent;
  transition: transform 150ms cubic-bezier(.2,.8,.2,1), box-shadow 220ms ease;
}
.btn-beam::before {
  content: ''; position: absolute; inset: -2px; border-radius: inherit; z-index: -1; padding: 2px;
  background: conic-gradient(from var(--beam), transparent 65%, #f97316, #fbbf24, transparent 95%);
  animation: beam-spin 4.2s linear infinite;
}
.btn-beam:hover { transform: translateY(-1px); box-shadow: 0 10px 28px rgb(249 115 22 / 0.28); }
.btn-beam:active { transform: scale(0.97); }
@keyframes beam-spin { to { --beam: 360deg; } }
.price { font-variant-numeric: tabular-nums; font-size: clamp(2.1rem, 4vw, 3rem); font-weight: 700; letter-spacing: -0.03em; }
.billing-switch { display: inline-flex; gap: 4px; padding: 4px; border-radius: 999px; border: 1px solid rgb(255 255 255 / 0.14); }
.billing-switch button { min-height: 36px; padding: 0 14px; border: 0; border-radius: 999px; background: transparent; color: inherit; cursor: pointer; }
.billing-switch button[aria-pressed="true"] { background: #f8fafc; color: #0b0e14; font-weight: 600; }
```

## 3. React / Next.js Enhancement

- Replace the static number swap with `@number-flow/react` (`<NumberFlow value={price} format={{ style: 'currency', currency: 'USD' }} />`) for crisp rolling digits with built-in reduced-motion support.
- Give the billing switch active pill a `motion.span` with `layoutId="billing-pill"` and spring `{ type: 'spring', stiffness: 480, damping: 34 }`.

## 4. Honesty & Accessibility Rules

- **Never invent prices, discounts, user counts, or fake urgency timers.** Every figure comes from the brief or is clearly marked as sample/drafted copy.
- **One primary action per view.** Keep secondary plans outlined or quiet so the recommended option reads effortlessly.
- **Reduced motion:** `@media (prefers-reduced-motion: reduce)` stops `--beam` spin and swaps prices cleanly without jumping layout.
