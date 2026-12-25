# Shader background

A full-screen WebGL2 fragment shader paints a living atmospheric background (aurora, liquid metal, fluted glass, grain mesh, halftone, dither, paper canyon, caustics) behind the hero or footer, with zero Three.js overhead.

**Use when:** a hero or signature band wants living light or texture ("aurora", "liquid metal", "fluted glass", "gradient mesh", "dither", "shader"). One live shader per viewport.
**Not when:** text sits directly on it without a contrast scrim, the page already carries a full-viewport 3D scene, or the brief wants ultra-low GPU draw.
**Stack:** `kit/shader-bg.js` (`vanilla` WebGL2, zero dependencies, 12 built-in presets) or `@paper-design/shaders` (`shaders.md`).
**Brief words:** shader, animated gradient, flowing background, liquid metal, fluted glass, aurora, halftone, dither, noise background, generative.
**Study:** `shaders.md` (all 12 built-in presets) and `web-references.md` section 5 (Paper Shaders, Book of Shaders, Quilez articles).

## Sketch

```html
<section class="hero">
  <div class="bg" aria-hidden="true">
    <canvas data-webgl></canvas>
    <img data-fallback src="assets/bg-still.webp" width="1600" height="900" alt="">
  </div>
  <div class="scrim" aria-hidden="true"></div>
  <div class="hero-copy"><h1>Headline over living light</h1></div>
</section>
```

```js
import { signal } from './kit/motion-core.js';
import { createShaderBg } from './kit/shader-bg.js';

const shader = createShaderBg(document.querySelector('.bg canvas'), {
  preset: 'aurora',
  colors: ['#070b1a', '#1d4ed8', '#9333ea', '#f59e0b'],
  speed: 0.35,
  stillTime: 6.5,
});

if (!shader) {
  signal('static');
} else {
  document.documentElement.classList.add('has-stage');
  signal(shader.still ? 'reduced' : 'ready');
}
```

```css
.bg, .bg canvas, .bg img, .scrim { position: absolute; inset: 0; width: 100%; height: 100%; }
.bg canvas { display: block; opacity: 0; }
.bg img { object-fit: cover; }
.has-stage .bg canvas { opacity: 1; }
.has-stage .bg img { opacity: 0; }
.scrim { background: radial-gradient(ellipse 80% 70% at 30% 45%, rgb(7 11 26 / 0.72), rgb(7 11 26 / 0.28) 70%); pointer-events: none; }
```

## Budget

One full-screen triangle strip, zero library downloads (~13 KB local ES module). DPR caps automatically at 1.5 on desktop and 1 on coarse-pointer phones, and the loop pauses off-screen and in hidden tabs (`createShaderBg`). Always place a scrim behind foreground typography and inspect `check/shots/` for contrast.

## Reduced motion

`createShaderBg` renders one deterministic frame at `stillTime` and never starts a `requestAnimationFrame` loop, so two screenshots 0.7 s apart match pixel-for-pixel.

## Checks

`check_site.mjs`: WebGL off shows `[data-fallback]`; reduced-motion run holds still; desktop (`<= 20 ms`) and phone (`<= 40 ms`) p95 frame time; console errors 0 (catches GLSL errors). By eye: verify text contrast over the brightest region of the shader in `check/shots/`.
