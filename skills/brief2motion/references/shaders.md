# Shaders: Zero-Dependency WebGL2 Backgrounds & Atmospheric Motion

A high-craft shader turns a flat solid-color hero into an atmospheric stage without shipping heavy 10 MB background videos or loading 600 KB of Three.js. `kit/shader-bg.js` is brief2motion's clean-room MIT WebGL2 engine: one ~13 KB ES module, zero dependencies, 12 GPU presets, pointer reactivity, DPR capping, automatic off-screen pause, deterministic reduced-motion stills, and clean fallback to `[data-fallback]`.

## 1. Built-in Presets (`kit/shader-bg.js`)

| Preset ID | Visual Character | Best Suited For |
|---|---|---|
| `aurora` | Layered domain-warped fBM curtains + subtle film grain | AI products, SaaS heroes, calm nocturnal launches |
| `liquid-metal` | Specular chrome folds with Fresnel sheen + pointer ripple | Hardware, luxury tech, audio, spatial computing |
| `fluted-glass` | Vertical architectural glass ribs refracting moving light | Editorial studios, design tools, modern portfolios |
| `grain-mesh` | Soft multi-point studio mesh gradient + print grain | Creative agencies, consumer apps, warm light/dark heroes |
| `halftone-wave` | Print-inspired halftone dot field on a travelling wave | Editorial magazines, indie tools, neubrutalism accents |
| `voronoi-caustics` | Crystalline sunlit water caustics and bright ridges | Climate, ocean, wellness, optical/glass products |
| `dither-matrix` | 4x4 ordered Bayer dither over shifting geometric bands | Developer tools, retro-tech, Swiss/editorial grids |
| `paper-canyon` | Layered topographic paper cut-out strata with drop shadows | Craft brands, storytelling, architecture, climate |
| `nebula-smoke` | Volumetric ink/nebula ribbons with subtle star sparkle | Media, space/frontier tech, cinematic footers |
| `iso-swell` | Isometric geometric grid lifted by a travelling wave | Infrastructure, logistics, cloud systems, data platforms |
| `silk-warp` | Smooth curl-warped satin ribbons with luminous sheen | Fashion, fragrance, hospitality, high-end landing pages |
| `phosphor-grid` | Technical scanlines and subtle phosphor signal pulse | Terminals, observability dashboards, security tools |

## 2. Usage (Vanilla HTML + Kit)

Always pair `<canvas data-webgl>` with a static fallback image (`[data-fallback]`) and a dark or light contrast scrim behind text.

```html
<section class="hero">
  <div class="hero-bg" aria-hidden="true">
    <canvas data-webgl></canvas>
    <img data-fallback src="assets/hero-still.webp" width="1600" height="900" alt="">
  </div>
  <div class="hero-scrim" aria-hidden="true"></div>
  <div class="hero-content">
    <h1>Your headline here</h1>
  </div>
</section>
```

```js
import { signal } from './kit/motion-core.js';
import { createShaderBg } from './kit/shader-bg.js';

const canvas = document.querySelector('.hero-bg canvas');
const shader = createShaderBg(canvas, {
  preset: 'fluted-glass',
  colors: ['#090d16', '#f97316', '#ec4899', '#3b82f6'],
  speed: 0.3,
  scale: 1.0,
  grain: 0.04,
  stillTime: 6.5,
});

if (!shader) {
  signal('static'); // [data-fallback] stays visible
} else {
  document.documentElement.classList.add('has-stage');
  signal(shader.still ? 'reduced' : 'ready');
}
```

```css
.hero { position: relative; overflow: hidden; }
.hero-bg, .hero-bg canvas, .hero-bg img, .hero-scrim { position: absolute; inset: 0; width: 100%; height: 100%; }
.hero-bg canvas { display: block; opacity: 0; }
.hero-bg img { object-fit: cover; }
.has-stage .hero-bg canvas { opacity: 1; }
.has-stage .hero-bg img { opacity: 0; }
.hero-scrim { background: radial-gradient(ellipse 80% 70% at 30% 45%, rgb(6 9 18 / 0.72), rgb(6 9 18 / 0.32) 70%); pointer-events: none; }
.hero-content { position: relative; z-index: 2; }
```

## 3. Optional External Shader & Globe Libraries (When npm / Bundler Is Used)

- **`@paper-design/shaders` and `@paper-design/shaders-react`** (Apache-2.0): zero-dependency WebGL2 canvas shaders (30+ visual effects including MeshGradient, GrainGradient, NeuroNoise, DotOrbit, LiquidMetal, FlutedGlass, Dithering, GodRays). Pin exact versions.
- **`oframe/ogl`** (Unlicense): minimal WebGL wrapper when writing bespoke multi-pass post-processing or custom geometry shaders without Three.js.
- **`shuding/cobe`** (MIT, ~5 KB): interactive WebGL globe for global latency, infrastructure, or travel sections. Pause off-screen and hold a static angle under reduced motion.
- **`LYGIA`** (Prosperity Public License 3.0 / Patron License): optional GLSL helper functions; non-commercial unless sponsored. Never bundle into MIT templates.

## 4. Craft & Performance Rules

- **One living shader per viewport.** Two full-screen fragment shaders on screen simultaneously double fill-rate cost on mobile GPUs.
- **Always add a readable scrim.** `check_site.mjs` cannot measure text contrast over a live `<canvas>` automatically, so design a deliberate radial or linear gradient scrim and verify readability in `check/shots/` at desktop and phone sizes.
- **Frame-0 matters.** `createShaderBg` renders frame 0 synchronously before the first paint so screenshots and visitors never see a blank black hero.
- **Reduced motion:** `createShaderBg` automatically holds one deterministic still frame at `stillTime` (zero `requestAnimationFrame` loop), which satisfies `check_site.mjs`'s two-screenshot equality check.
