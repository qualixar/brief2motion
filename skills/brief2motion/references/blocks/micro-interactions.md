# Micro-Interactions: 60fps Tactile Physics Catalog

Top apps (studied across `60fps.design` and Apple/Material motion guidelines) feel alive because small responses to user input carry physical continuity: buttons compress on press, tabs slide their active indicator smoothly, and sheets blur-fade rather than snapping abruptly.

## 1. Tuned Physics Presets (Zero Bouncy Cartoon Slop)

| Interaction | CSS / WAAPI Equivalent | Motion (`motion/react` or `motion`) | Duration / Feel |
|---|---|---|---|
| **Tactile Press** | `transform: scale(0.97); transition: transform 110ms cubic-bezier(.2,.8,.2,1)` | `whileTap={{ scale: 0.97 }}` | 90 to 120 ms, crisp click confirmation |
| **Snappy Segmented Pill** | `transition: transform 240ms cubic-bezier(.22,1,.36,1)` | `layoutId="pill"` + `{ type: 'spring', stiffness: 500, damping: 36 }` | Instant response, zero wobble |
| **Blur-Fade Disclosure / Sheet** | `opacity` + `transform: translateY(8px)` + `filter: blur(4px)` -> clear | `initial={{ opacity: 0, y: 8, filter: 'blur(4px)' }}` -> `animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}` | 220 to 280 ms enter, 160 ms exit |
| **Card Hover Lift + Hairline Glow** | `transform: translateY(-2px)` + radial `--mx/--my` spotlight gradient | `whileHover={{ y: -2 }}` + pointer CSS vars | Fine pointers only (`@media (pointer: fine)`) |
| **Stateful Button Morph** | Width/label transition (`Idle -> Saving -> Saved`) + checkmark SVG stroke draw | `AnimatePresence mode="popLayout"` + spring | Always updates `aria-live="polite"` |
| **Scroll-Linked Header Morph** | Class swap or CSS `animation-timeline: scroll()` over `0px 120px` | `useScroll()` + `useTransform()` | Compositor-only, never animates `height` |

## 2. Fine-Pointer Spotlight Card (Zero-Dependency Vanilla JS)

Only activates on devices with a real cursor (`matchMedia('(pointer: fine)')`) and respects reduced motion.

```js
import { reducedMotion } from './kit/motion-core.js';

export function bindSpotlights(selector = '[data-spotlight]') {
  if (reducedMotion() || !matchMedia('(pointer: fine)').matches) return;
  for (const card of document.querySelectorAll(selector)) {
    card.addEventListener('pointermove', (e) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - r.left}px`);
      card.style.setProperty('--my', `${e.clientY - r.top}px`);
    }, { passive: true });
  }
}
```

```css
[data-spotlight] { position: relative; overflow: hidden; }
[data-spotlight]::after {
  content: ''; position: absolute; inset: 0; pointer-events: none; opacity: 0; transition: opacity 220ms ease;
  background: radial-gradient(320px circle at var(--mx, 50%) var(--my, 50%), rgb(255 255 255 / 0.10), transparent 65%);
}
@media (hover: hover) and (pointer: fine) { [data-spotlight]:hover::after { opacity: 1; } }
```

## 3. Rules That Keep 60fps Honest

- **Never animate layout geometry** (`width`, `height`, `top`, `left`, `margin`) in continuous loops. Animate `transform`, `opacity`, `clip-path`, and CSS custom properties driving compositor gradients.
- **Enter slightly slower than exit:** `240 ms` in, `160 ms` out feels responsive without feeling twitchy.
- **Interruptible by design:** if a user clicks tab B while tab A is mid-transition, springs inherit current velocity rather than snapping backwards.
- **Keyboard parity:** every hover reveal must also work on `:focus-visible`, and every draggable control must offer keyboard buttons or arrow-key reordering.
