---
name: brief2motion
description: Turn a plain brief into a studio-grade website or interactive UI block with professional motion, WebGL2 shaders, pro typography, and real-browser verification. Works across React, Next.js, Tailwind v4, shadcn/ui, and zero-build HTML. Builds landing pages, scrollytelling, parallax, 3D product viewers, dashboards, navbars, pricing/CTA blocks, footers, 3D icons, page transitions, kinetic type, micro-interactions, particles, SVG, Lottie, Rive, and 32 visual styles (neubrutalism, glassmorphism, bento, Swiss, minimal). Supports site mode (discovery, content, routes, wireframes, tokens, layout, a11y, journeys, meta) and component mode. Picks the stack (CSS/JS, GSAP, Motion, three.js, R3F, WebGL2 shaders), checks desktop/phone FPS, reduced motion, contrast, focus, no-WebGL and no-JS fallbacks, fixes what fails, and hands off to brief2mp4 for video.
---

# brief2motion 2.0.0

A brief goes in. A studio-grade website or interactive component comes out, measured in a real Chrome browser, with `REPORT.md` proving every line of the brief with a measured number or a named screenshot, and a live `http://localhost` link.

Work in this order every time: **detect, route, spec, build, check, fix, deliver.** Never ship generic system-font wireframes, flat unstyled boxes, or blank first frames.

## 0. Before you start (Machine & Stack Check)

Run the doctor once per machine, and detect the current project's framework:

```bash
bash <this skill's folder>/scripts/doctor.sh
node <this skill's folder>/scripts/detect_stack.mjs .
```

Required: Node.js 22+ and Chrome/Chromium (`BRIEF2MOTION_CHROME` or Google Chrome/Chromium on PATH). First check downloads `playwright-core` 1.65.1 (~14 MB, install scripts off) into `~/.cache/brief2motion/deps`.

`detect_stack.mjs` tells you immediately which mode to run:
- **Component / Section Mode** (existing Next.js, React/Vite, Astro, Vue, or Svelte repo): build directly in the project's framework, Tailwind version (`v4` vs `v3`), and shadcn/ui structure. Read `references/stacks/react-next.md`. Ask the user before installing any optional npm package (`motion`, `@paper-design/shaders-react`, `cobe`, `@number-flow/react`, `lucide-react`), stating size, license, and free/paid status.
- **Standalone / Site Mode** (new folder or plain HTML): build a zero-build `site/` with `kit/` helpers, self-hosted SIL OFL typography (`scripts/fetch_font.mjs`), and `kit/shader-bg.js` when atmospheric backgrounds fit.

Work inside one project folder. Never write outside it.

## 1. Route: pick stack, style, shaders, blocks, and typography

Save the brief as `BRIEF.md`, word for word, then run:

```bash
node <this skill's folder>/scripts/route.mjs BRIEF.md
```

It proposes a motion stack, visual style, matching **patterns** (`references/patterns/`), matching **studio UI blocks** (`references/blocks/`: navbars, CTAs/pricing, footers, dashboards, 60fps micro-interactions, 3D icons), and supporting guides (`typography.md`, `shaders.md`, `stacks/react-next.md`). Treat it as a first proposal: read the brief again, agree or overrule, and write your choices and reasons in `SPEC.md`. Explicit brief instructions always win.

| The brief wants | Stack | Read | Study |
|---|---|---|---|
| reveals, hovers, crisp UI blocks, CSS scroll-driven motion | plain CSS and JavaScript with `kit/` (**vanilla default**) | `references/stacks/vanilla.md` | `examples/sprout/` |
| animated WebGL2 shader hero or atmospheric background | `kit/shader-bg.js` (12 built-in GPU presets, zero deps) or `@paper-design/shaders` | `references/shaders.md` | `examples/shader-atlas/`, `examples/solstice/` |
| React, Next.js, Tailwind v4, shadcn/ui app or drop-in section | Motion for React + Tailwind v4 + shadcn/ui + ShaderBackdrop | `references/stacks/react-next.md`, `stacks/motion.md` | `examples/mise/`, `examples/solstice/` |
| scroll story: pinned scenes, scrubbing, sideways gallery, frame sequence | GSAP, ScrollTrigger, Lenis | `references/stacks/gsap.md`, `scroll-story.md` | `examples/tidewater/` |
| kinetic headlines, springs, type-led landing page | Motion (vanilla) or Anime.js v4 | `references/stacks/motion.md`, `kinetic-type.md` | `examples/relay/` |
| real 3D product turntable, exploded view, glTF viewer | three.js (React Three Fiber + drei in React/Next.js) | `references/stacks/three.md` | `examples/halden-one/` |
| dust or particles forming a product, logo, face or word | built-in dust engine (config only) | `references/stacks/particles.md` | `examples/copper-no-7/` |
| multi-page morphs or grid reorder transitions | View Transitions API | `references/stacks/view-transitions.md` | `examples/halvorsen/` |
| charts, line-draw diagrams, data stories | SVG with `kit/` (D3 for scales) | `references/stacks/svg-players.md`, `scroll-story.md` | `examples/keeling/` |
| designer animation file (Lottie, Rive) | `kit/players.js` | `references/stacks/svg-players.md` | `examples/sprout/` |

**Always read before building:** `references/design-fundamentals.md`, `references/typography.md`, `references/motion-doctrine.md`, `references/accessibility.md`, `references/performance.md`, plus only the matched style (`references/styles/<id>.md`), patterns, and blocks (`references/blocks/<id>.md`).

## 2. Spec: write SPEC.md before any code

Copy `templates/SPEC.md` and fill it in:

1. **Stack, Mode & Style:** framework (Vanilla / React / Next.js), Component vs Full-Site mode, style, and one-sentence reasons.
2. **Typography & Palette:** pick a curated pairing from `references/typography.md` (and run `node <skill>/scripts/fetch_font.mjs --pair <id> --out site` for standalone sites, or `next/font` for Next.js). Define background, raised surface, hairline border, text, muted text, and one accent, with AA contrast verified.
3. **Section & Block Plan:** name the exact Navbar, Hero focal anchor (shader / 3D / live interactive UI), proof/dashboard/pricing blocks, and signature Footer archetype. Apply the anti-generic craft checklist: real frame-0 composition, subtle depth/lighting layers, zero flat uniform boxes.
4. **Motion Plan:** On load, on scroll, on input. Every animation states what moves, why, which pattern/block it follows, and its reduced-motion form.
5. **Copy:** exact words from the brief. Never invent reviews, ratings, logos, customer names, or fake numbers; mark sample UI telemetry visibly as `Sample data`.
6. **Done when:** measurable lines checked in real Chrome.

## 3. Build

- **Dust / particles:** copy `templates/site/` to `site/` and edit `config.js`, `index.html` metadata, and `style.css` colors only.
- **Standalone HTML:** structure `site/` with `index.html`, `fonts.css` + `fonts/` (via `fetch_font.mjs`), `style.css`, one clean ES module `main.js`, and a copy of `kit/` (including `kit/shader-bg.js` when using WebGL2 shaders).
- **React / Next.js:** follow `references/stacks/react-next.md` — keep Server Components by default, put `"use client"` only on motion/shader leaves, wrap WebGL/R3F in `next/dynamic(..., { ssr: false })` with a `[data-fallback]` poster, wrap the tree in `<MotionConfig reducedMotion="user">`, and set `<html data-motion="ready|reduced|static">`.

Non-negotiable page floor (tested by `check_site.mjs`):
- Real semantic HTML (`<h1>`, `<title>`, description, `lang`, skip link, `<main>`, `alt` on images) readable with JavaScript off.
- `kit/kit.css` (or equivalent focus-visible ring, `.sr-only`, reduced-motion guard) loaded first.
- `signal('ready' | 'reduced' | 'static')` set once initialized.
- Reduced-motion branch holds the final state with zero loops, travel, or parallax.
- Every `<canvas data-webgl>` paired with `<img data-fallback>` (and a contrast scrim behind overlay text).
- Zero sideways scroll at 1440, 390, and 320 px; tap targets `>= 24 px` (`>= 44 px` for primary actions); `scroll-padding-top` set whenever a sticky navbar is present.
- Dev tuning panel (`kit/tune.js`) stripped via `scripts/strip_tune.mjs site` before step 4.

## 4. Check (do not skip)

```bash
# Standalone folder:
node <this skill's folder>/scripts/check_site.mjs site --out check

# Running Next.js / Vite preview server:
node <this skill's folder>/scripts/check_site.mjs http://127.0.0.1:4173/ --pages /pricing,/dashboard --out check
```

Optional flags: `--no-perf` on headless CI machines without a GPU; `--allow-hosts host1,host2` only when the user explicitly approves an external font/asset host (default remains `cdn.jsdelivr.net` only). For the dust engine also run `check_motion.mjs`.

Budgets: desktop 1440x900 p95 `<= 20 ms`, emulated phone 390x844 (4x CPU) p95 `<= 40 ms`, zero sideways scroll at 1440/390/320 px, tap targets `>= 24 px`, reduced-motion pixel equality 0.7 s apart, WebGL-off fallback visible, JS-off readable, WCAG AA contrast, visible keyboard focus, local weight `<= 1.5 MiB`, zero console errors.

**Visual inspection is mandatory:** open `check/shots/` and verify frame 0 is never blank, text over shaders/images is sharply readable, typography and spacing feel intentional, and mobile screenshots look studio-crafted.

## 5. Fix

Fix the page, never relax a budget, and re-run `check_site.mjs`. Stop after three rounds on the same failure and document it honestly in `REPORT.md`.

## 6. Deliver

Start a local preview server and hand the user the `http://localhost` URL (never tell them to double-click `index.html`, because `file://` blocks ES modules):

```bash
python3 <this skill's folder>/scripts/serve.py site        # or: node <this skill's folder>/scripts/serve.mjs site
```

Write `REPORT.md` (brief, stack/style/font/shader choices, every **Done when** proof, check table, credits/licenses from `references/licences.md`, decisions, and anything unverified). To film the page for a launch video or handoff to `brief2mp4`:

```bash
node <this skill's folder>/scripts/capture_site.mjs site --out media --film
```

## Site mode: a whole site, or a page that must convert

For multi-page sites or conversion pages, run the nine-stage pipeline before steps 1 to 6 (`templates/site-mode/` has every stage file, `examples/larkspur/` shows the full pass):
1. `DISCOVERY.md` -> 2. `CONTENT.md` (no invented claims/proof) -> 3. `routes.json` + `SITEMAP.md` (`build_sitemap.mjs`) -> 4. phone-first `wireframes/` (`check_layout.mjs --wireframes`) -> 5. `tokens.json` -> `site/tokens.css` (`build_tokens.mjs`) -> 6. `DESIGN.md` + `ASSETS.json` -> 7. `MOTION.md` -> 8. `site/` build -> 9. `check_plan.mjs`, `check_layout.mjs --themes light,dark`, `check_a11y.mjs --themes light,dark`, `check_journeys.mjs`, `check_meta.mjs`, `check_site.mjs`, and `REVIEW.md` (`references/design-review.md`). Every check writes `PASS`, `FAIL`, `REVIEW`, or `PENDING` to `check/qa.json`; `INCOMPLETE` is never a pass, and `--strict` fails on `PENDING`/`REVIEW`.

## Licences in one paragraph

This skill's code (including `kit/shader-bg.js`) is MIT. Optional self-hosted fonts fetched via `fetch_font.mjs` use Fontsource (MIT packaging) and SIL OFL font files with zero runtime third-party requests. CDN/npm libraries: three.js, R3F, drei, Lenis, Motion, React, Anime.js, COBE, NumberFlow, lottie-web, Rive runtime, and Tweakpane (dev only) are MIT; Paper Shaders and htm are Apache-2.0; D3 and Lucide are ISC; 3dicons are CC0-1.0; axe-core (checker only) is MPL-2.0; GSAP 3.15.1 uses the GSAP Standard "no charge" license. See `references/licences.md`.
