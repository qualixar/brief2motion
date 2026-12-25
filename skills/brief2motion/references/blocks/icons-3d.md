# 3D Icons & Animated Vector Icons

Flat stock icons make feature grids look interchangeable. Pairing crisp UI glyphs with tactile 3D hero badges or micro-animated SVG strokes gives modern sites clear focal hierarchy without bloating the 1.5 MiB weight budget.

## 1. Three Clean, Licensed Icon Tiers

| Tier | Source & License | Best For | Weight & Format |
|---|---|---|---|
| **1. Open-Source 3D Icons (`3dicons.co`)** | `realvjy/3dicons` (**CC0-1.0**, public domain, free for commercial use, zero attribution required) | Feature bento hero tiles, onboarding cards, claymorphism/playful consumer apps | Optimized WebP/PNG (`200 to 400 px`, `15 to 45 KB` each) in 4 styles (Clay, Color, Gradient, Premium) and 3 angles (Front, Dynamic, Iso); Blender `.blend` sources available for custom brand colors |
| **2. Micro-Animated SVG Icons** | `pqoqubbw/icons` (`lucide-animated`, **MIT**) + `lucide-icons/lucide` (**ISC**) | Interactive buttons, navbars, dashboard controls, stateful toggles | Inline SVG (`< 1 KB` each), animates stroke/transform on hover or press |
| **3. Procedural CSS / SVG 3D Badges (Zero Assets)** | Clean-room HTML + CSS layered specular highlights + subtle 3D tilt | Zero-network standalone pages, dark/glass SaaS feature cards, guaranteed under weight budget | `0 KB` external images, crisp at any Retina DPR |

## 2. Procedural Tactile 3D Icon Badge (Zero External Assets)

Works in both Vanilla HTML and React/Tailwind, looks physically lit with top-edge specular rim and layered ambient shadow, and gently tilts on fine pointers.

```html
<div class="icon-badge" aria-hidden="true">
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
    <path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/>
  </svg>
</div>
```

```css
.icon-badge {
  width: 52px; height: 52px; border-radius: 16px; display: inline-grid; place-items: center; color: #fff;
  background: linear-gradient(145deg, #fb923c, #ea580c 55%, #9a3412);
  border: 1px solid rgb(255 255 255 / 0.28);
  box-shadow: 0 12px 24px rgb(234 88 12 / 0.34), inset 0 1px 1px rgb(255 255 255 / 0.55), inset 0 -3px 6px rgb(0 0 0 / 0.28);
  transition: transform 220ms cubic-bezier(.2,.8,.2,1), box-shadow 220ms ease;
}
.card:hover .icon-badge { transform: translateY(-2px) rotate(-3deg) scale(1.04); box-shadow: 0 16px 32px rgb(234 88 12 / 0.42), inset 0 1px 1px rgb(255 255 255 / 0.65); }
```

## 3. Using `3dicons` Properly in a Built Site

- Export or convert chosen icons to **WebP** sized to 2x display dimensions (for example `160x160` for an `80x80` slot) so 4 to 6 icons total under `150 KB` — never drop raw 2000 px PNGs into `site/assets/`.
- Always set explicit `width` and `height` attributes (zero CLS), `loading="lazy"` below the fold, and `alt=""` when the icon is decorative beside a heading.
- Add a soft radial floor shadow (`filter: drop-shadow(0 16px 24px rgb(0 0 0 / 0.25))`) and gentle floating hover transition (`translateY(-4px)`), disabled cleanly under `prefers-reduced-motion: reduce`.
- Record the CC0 source in `site/CREDITS.md` (and `ASSETS.json` in site mode).
