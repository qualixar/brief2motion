# Changelog

All notable changes to brief2motion. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project uses [Semantic Versioning](https://semver.org/).

## [2.0.0] - 2026-12-25

A major visual craft and framework parity release: zero-dependency WebGL2 shaders, first-class React / Next.js / Tailwind v4 / shadcn/ui support with Component Mode, studio UI block blueprints, self-hosted SIL OFL typography, and two new verified flagship examples (`solstice` and `shader-atlas`). Existing briefs and sites continue to work cleanly.

### Added
- **Zero-dependency WebGL2 Shader Engine (`kit/shader-bg.js`, ~13 KB, MIT).** Twelve clean-room procedural GPU presets (`aurora`, `liquid-metal`, `fluted-glass`, `grain-mesh`, `halftone-wave`, `voronoi-caustics`, `dither-matrix`, `paper-canyon`, `nebula-smoke`, `iso-swell`, `silk-warp`, `phosphor-grid`) with pointer ripple, DPR capping (1.5 desktop / 1 mobile), off-screen and hidden-tab pause, context-loss recovery, deterministic reduced-motion still frames, and automatic `[data-fallback]` support. Documented in `references/shaders.md`.
- **Automatic Stack Detector (`scripts/detect_stack.mjs`) & React / Next.js Parity.** Inspects any project folder for Next.js (App or Pages Router), React + Vite, Tailwind CSS v4/v3, shadcn/ui, Base UI, Radix, Astro, Vue, Svelte, or standalone HTML, switching between **Component / Section Mode** (drop-in blocks for existing apps) and **Standalone / Site Mode**. Added `references/stacks/react-next.md` and starter TSX components in `templates/react-next/` (`MotionShell.tsx`, `ShaderBackdrop.tsx`, `FloatingNav.tsx`, `PricingSection.tsx`).
- **Studio UI Block & Micro-Interaction Blueprints (`references/blocks/`).** Six clean-room dual-stack (Vanilla HTML + React/Tailwind) guides: `navbars.md` (floating glass pill scroll-morph, semantic `<nav>` + native `popover="auto"` mobile menu, mega-menu, `Cmd+K` dialog), `cta-pricing.md` (shimmer border-beam CTA, spring billing toggle, spotlight pricing cards), `footers.md` (oversized display wordmark, sticky curtain reveal, bento footer), `dashboards.md` (interactive KPI sparkline screens with real states), `micro-interactions.md` (60fps tactile physics catalog), and `icons-3d.md` (CC0 `3dicons`, MIT animated SVG icons, procedural 3D glass/clay badges).
- **Self-Hosted Pro Typography System (`scripts/fetch_font.mjs` + `references/typography.md`).** Ten curated studio font pairings (`editorial-serif`, `neo-grotesk`, `swiss-grid`, `studio-display`, `warm-craft`, `kinetic-condensed`, `cyber-mono`, `humanist-saas`, `luxury-contrast`, `playful-round`) downloaded locally as SIL OFL `.woff2` subsets from Fontsource via `cdn.jsdelivr.net` with zero runtime third-party requests, plus Fontshare self-hosting guidance and anti-generic visual craft rules.
- **Two new verified flagship examples (12 total):**
  - `examples/solstice/`: modern dark-studio SaaS launch page combining self-hosted Bricolage Grotesque + Inter, floating glass pill navbar, `Cmd+K` native dialog, live 4-shader WebGL2 hero switcher, interactive `7d/30d/90d` telemetry console with sparklines, 3D-badge spotlight bento grid, monthly/annual billing toggle with shimmer CTA, and oversized wordmark footer (28/28 checks, 0.23 MiB local, 0 third-party requests).
  - `examples/shader-atlas/`: interactive live showcase of all 12 built-in WebGL2 shaders with real-time uniform sliders, rendered WebP fallback stills, and dual Vanilla / React snippets.
- **New test suite (`tests/v2.test.mjs`)** covering all 12 shader presets, stack detection fixtures, font CSS generation, studio UI block routing, and React/Next.js templates.

### Changed
- `scripts/check_site.mjs` now supports `--allow-hosts h1,h2` for explicitly approved external asset/font hosts (default remains strict `cdn.jsdelivr.net` only) and handles clean SPA/Next.js routes (`--pages /pricing,/dashboard`) cleanly when checking a running preview URL.
- `scripts/route.mjs` and `references/routing.json` now match studio UI blocks (`blocks/`), shader briefs (`shaders.md`), `typography.md`, and Tailwind/shadcn/Next.js (`stacks/react-next.md`) automatically.
- `references/patterns/shader-background.md` upgraded to use the zero-dependency `kit/shader-bg.js` engine.
- `references/web-references.md` and `references/licences.md` updated with freshly verified December 2026 galleries and MIT/Apache-2.0/CC0 open-source repositories (Paper Shaders, Anime.js v4, COBE, NumberFlow, Fontsource, Fontshare, 3dicons, Lucide Animated, Base UI, Origin UI, Kibo UI, Tailark, Sonner, Vaul, cmdk).
- `README.md` upgraded with v2.0 visual showcases (`solstice.webp`, `shader-atlas.webp`, `v2-shader-grid.webp`) and universal installation paths (`npx skills add qualixar/brief2motion`, Claude Code, Codex, Antigravity, Hermes, Qoder).

## [1.1.0] - 2026-11-22

This release adds site mode, for building a whole site or a page that has to convert, and a larger set of motion references. Existing briefs and sites work as before.

### Added
- **Site mode.** For a brief that asks for several pages, or for one page whose job is to get a visitor to act, the skill now works in stages: discovery, content, routes, wireframes, tokens, design, motion, build, checks. Each stage writes one short file (`DISCOVERY.md`, `CONTENT.md`, `routes.json`, wireframes, `tokens.json`, `DESIGN.md`, `MOTION.md`), with filled-in copies in `templates/site-mode/`. A one-page brief gets one short file per stage. `SKILL.md` has a "Site mode" section.
- **New checks for site mode.** Each writes PASS, FAIL, REVIEW or PENDING records to `check/qa.json`. `check_plan.mjs` covers routes, visitor tasks, claims and asset rights. `check_layout.mjs` covers overflow, clipped text, overlaps, tap targets, line length and focus hidden by sticky bars, at 320, 390, 768 and 1440 px. `check_a11y.mjs` runs axe-core 4.14.1 (fetched at check time with an integrity hash, never part of a site) and walks the Tab key to the main action. `check_journeys.mjs` runs the main task from `journeys.json`. `check_meta.mjs` covers title, description, canonical link, share image, robots and sitemap. Each has a passing and a failing fixture in `tests/fixtures/design-checks/`.
- `build_tokens.mjs` turns `tokens.json` into `site/tokens.css`. It rejects missing references and alias cycles, and fails any text pair declared in `tokens.json` that is below WCAG AA in light or dark (only declared pairs are measured). `build_sitemap.mjs` writes `SITEMAP.md` and `sitemap.xml` from `routes.json`.
- `examples/larkspur`: a three-page launch site for a made-up product, built through every stage, with its stage files, `qa.json` and `site-report.json`.
- `references/page-blueprints.md` (what each kind of page contains and in what order), `references/design-review.md` (a rubric for a second reader, with the muted, phone and 480 px tests), and sections 10 to 15 of `design-fundamentals.md` (type, line length, colour roles, images, responsive sweep, forms and states, in numbers).
- **27 motion pattern recipes** in `references/patterns/`, among them hero sequence, pinned scene, horizontal scroll, marquee, magnetic button, mask reveal, number counter, page transition and shader background. Each gives when to use it, when not, a performance and accessibility budget, a reduced-motion form and a sketch to start from (its script parses and its kit imports exist; it is not a tested page, the examples are). `route.mjs` now lists the patterns that match the words in a brief.
- `references/motion-doctrine.md`: timing, easing, blur, transition and pacing rules, with web examples.
- `references/web-references.md`: a library of sites, component libraries and technique demos to study, each with what to learn from it and its stated terms. `check_links.mjs` tests every link in it (`B2M_CHECK_LINKS=1 bash tests/run_checks.sh`).
- A tuning panel for development. Add `?tune` to a page that includes `kit/tune.js` and Tweakpane shows sliders for its values. `strip_tune.mjs` removes it from a build, and `check_site.mjs` fails a site that ships it.

### Changed
- GSAP is pinned to 3.15.1 and three.js to 0.187.0 everywhere, including `doctor.sh` and the example credits. A test fails if any other version is written next to those names.
- SVG lines are drawn with their measured length (`getTotalLength()`) instead of `pathLength="1"`, which drew the wrong amount with a non-scaling stroke and failed in frame-by-frame renders. The kit, the stack references, `relay` and `sprout` follow this one rule.
- The GSAP reference and `tidewater` use `power3.out` for dots and cards that appear, not an overshooting `back.out(2.5)`.
- The layout and tap-target probes moved from `check_site.mjs` into `scripts/_probes.mjs`. A radio button or checkbox with a label is now measured by its label, which takes the click. A link is exempt from the 24 px minimum only inside a sentence: a menu link or a link alone on its line is a target like any other (`keeling` and `larkspur` were adjusted).
- A checker run with PENDING checks now ends `RESULT: INCOMPLETE`, never PASS; `--strict` exits 1 on PENDING as well as REVIEW, and `qa.json` carries `verdict`, `complete` and stale records from an older build of `site/`.
- The router weighs a pinned or scrubbed scene above a passing mention of a marquee, so such a brief gets GSAP; a marquee alone is a CSS loop.
- The SKILL.md description is under the 1,024-character Agent Skills limit.
- The credits name only the software the skill loads or downloads and the data, images and fonts it ships. `RESOURCES.md` is a reading list.
- The credits in the README and `references/licences.md` list every tool the skill calls, with its licence.

### Fixed
- The examples now pass the site-mode checks. Every example page has a canonical link, `og:url` and a 1200 x 630 `og:image` (`halvorsen` also a sitemap and robots.txt). `relay`'s step logs wrap instead of scrolling sideways, and its headline settles before `ready`. `sprout`'s pots wrap to three and two at 320 px so the names no longer overlap. Keyboard focus in `halden-one` is no longer smooth-scrolled, so it lands on screen at once. `tidewater` and `keeling` keep text contrast at 3:1 or 4.5:1 while dimmed, and `tidewater`'s sideways gallery is a labelled region you can reach with the keyboard.
- The site checkers no longer report five false failures: screen-reader text hidden with inline styles, an intended ellipsis (now REVIEW), text in a scroller inside an overflow-hidden parent, axe measuring colours in the middle of a fade, and the focus walk during a long smooth scroll.
- The checkers now run when started through a symlinked path. Before, they exited without doing anything.
- On the first run, the Playwright download wrote npm output into `--json` output, which broke anything reading it. It now goes to stderr.
- The style atlas generator writes the canonical, `og:url` and `og:image` tags that its example carries.
- `check_layout`, `check_a11y` and `check_journeys` FAIL a route that answers 404 or is not HTML, instead of measuring the error page as a pass. `check_layout --wireframes` finds `wireframes/index.html` for a one-template site, as `check_plan` does.
- `check_a11y` runs axe-core on a page with a strict Content-Security-Policy (it used to crash); the hash check is unchanged.
- The overlap check catches text painted on top of other text at the same spot (two slides left visible) and ignores text made invisible by an ancestor's opacity.
- `check_meta` judges robots.txt by the group for every crawler, so blocking one named bot is not a failure; it reads an `og:image` with a query string from its file, and fails a sitemap with relative addresses. `build_sitemap` refuses to write one without `site.origin`.
- `check_plan` decodes encoded and non-ASCII link paths, and fails a built site that still carries the dev-only tuning panel. Wrong field types in `routes.json` are refused with a message instead of a crash.
- `check_journeys` fails a journey with no expectation and an unknown viewport name (one journey, not the whole run), sends an expectation already true before the steps to REVIEW, and can expect an anchor (`"url": "/#when"`). The template journey now expects the anchor its link leads to.
- `--out=dir` works, a value option with nothing after it is an error, and an unusable `--widths` or `--themes` stops the run instead of printing PASS over nothing.
- `check_links` tells a bot check from a page that really answers 403, which now counts like a dead link.
- The checkers' static server refuses symlinks that point out of its folder and answers a malformed address with 400. The one-time playwright-core install repairs a broken copy, removes old copies, and starts npm without a shell.
- Naming Tweakpane in a credits page no longer counts as shipping the tuning panel.
- The tests run from a folder whose path has a space, a browser test fails (not skips) when a checker crashes, and CI prints failing and skipped tests instead of discarding them.

## [1.0.0] - 2026-11-18

brief2motion grows from one effect (dust that forms a picture) into a skill for web motion in general. It reads the brief, picks the stack and the style, and checks the result the same way whatever it built.

### Added
- **A router.** `scripts/route.mjs` reads a brief and proposes a motion stack and a visual style, quoting the words that led there. Rules live in `references/routing.json`.
- **Ten stack references** in `references/stacks/`: plain CSS and JavaScript, GSAP with ScrollTrigger and Lenis, Motion (vanilla and React), three.js and React Three Fiber, the dust engine, SVG with Lottie and Rive, the View Transitions API, kinetic type, scroll storytelling, and a note on WebAssembly. Their code comes from the tested examples.
- **A style system.** 32 visual styles and approaches, each checked against a published source, each with tokens, tested CSS, the motion that fits, accessibility traps and when to choose it. One data file (`references/styles.json`) generates the index, the 32 pages and a live atlas.
- **Design, accessibility and performance references** that apply to every site: hierarchy, type, spacing, contrast, breakpoints, Core Web Vitals, motion principles, landing page structure.
- **A shared kit** (`kit/`, no dependencies): reduced-motion switch and state signal, frame loops that stop when hidden, scroll progress, accessible split text, reveals, counters, SVG line drawing, a picture-sequence scrubber, view-transition helpers, a three.js stage, Lottie and Rive loaders, and a CSS accessibility floor.
- **Eight new examples**, each a complete site with its brief and passing report: `halden-one` (three.js product turntable), `tidewater` (GSAP scroll story), `relay` (kinetic type with Motion), `halvorsen` (multi-page portfolio with view transitions), `keeling` (data story on NOAA's CO2 record), `mise` (React and Motion for React), `sprout` (SVG, Lottie, native scroll-driven CSS), `style-atlas` (28 styles live).
- **`check_site.mjs`**, a checker for any site: frame time on desktop and an emulated phone, sideways scroll at three widths, tap targets, reduced motion (state, running animations, stillness, visible text, scrolling), no WebGL, no JavaScript, text contrast with see-through panels blended, keyboard focus, page basics, weight, third-party hosts and console errors. `--pages` checks several pages; `--no-perf` skips frame budgets on machines with no GPU.
- **`capture_site.mjs`**: screenshots, a contact sheet and a short film of any site.
- **Tests.** 43 unit tests (router, kit, measuring code, style data), a real-browser smoke test per stack, test pages for React Three Fiber, Rive and a three.js model and post-processing pipeline, and `tests/check_examples.sh`.
- **A learning guide** as a PDF with editable HTML, CSS and Python source in `docs/guide/`.
- A logo, a banner and an architecture diagram with their sources in `docs/diagrams/`; `NOTICE`; a reading list in `RESOURCES.md`.

### Changed
- `SKILL.md` now runs route, spec, build, check, fix, deliver, and the spec template has a design plan and a motion plan.
- The dust engine template reports its motion state like every other page (`<html data-motion>`), marks its canvas and fallback for the general checker, and loads GSAP 3.15.1.
- README rewritten around what the skill makes now.

### Fixed
- Template: the brand link in the nav was 20 px tall, under the 24 px tap-target minimum.
- Template: with reduced motion on, the nav's background still faded for 1.1 s when the page scrolled. CSS transitions and animations are now cut for reduced motion.
- Both were found by running the new checker on the old example.

### Notes
- Tested on macOS with Chrome 157. Windows, Linux, real phones and Codex are not verified.
- React stacks (Motion for React, React Three Fiber) should be built by the project's bundler. The React example and the test page run from CDN modules to stay build-free, which depends on pinned versions.
- `brief2mp4`'s marketplace file still lists brief2motion at 0.1.0. Bump that entry in the same release.

## [0.2.0] - 2026-11-17

### Fixed
- **The page now opens.** Opening `site/index.html` from the file gave a blank page, because browsers refuse ES modules over `file://`. New `scripts/serve.py` (Python 3 standard library only) and `scripts/serve.mjs` (Node) serve the folder at `http://localhost:PORT/`. The skill, the doctor and the checker now hand over that command, and the README says why.
- **The template runs as shipped.** It had pointed at images that were not in it. The template is now neutral (the dust forms a word, chapters show colour swatches, no images needed) and passes the checker unchanged. The Copper No. 7 site with its photos, captions and sequence moved to `examples/copper-no-7/`, complete and runnable, with credits and the report from its passing check.
- **The code that was tested is the code in the repo.** The tested engine (caption cards, colour grading, sequence of up to four shapes) is the template engine now, and the example runs the template files unchanged. `tests/run_checks.sh` fails if they drift apart.
- Without WebGL, or after a runtime error, the headline and buttons were invisible and the still image had the nav bar baked into it. The words now show over the image, and `fallback.png` is a photograph of the canvas alone, made by setting the finished state directly instead of searching for a scroll position.
- Reduced motion: a resize cleared the canvas and nothing redrew it. It redraws now.
- A blocked CDN or a runtime error left an empty page. The page text now renders first from `config.js`, and three.js loads after it; on failure the visitor gets the text and the still image. The four script tags are `defer`red and carry integrity hashes.
- The page no longer loads Google Fonts: it uses system fonts, so no request goes to a font service.
- The draw loop stopped only when the tab was hidden. It now also stops while the hero is scrolled out of view, and a `destroy()` releases the WebGL context, listeners and timelines.
- The page used to shed up to 80% of its dots on its own when frames ran long and never brought them back, which let a page pass the frame budget by drawing less. It no longer sheds for a steady 30 fps cap, restores dots after a clean stretch, and the checker fails a page that sheds on desktop or keeps under 60% of its dots on the phone run.
- `to_video.sh` and `capture_frames.mjs` ran the dust on real time, so the swirl differed between runs. They now step a virtual clock (frame / fps) and switch off CSS transitions during capture: two captures of the same page match pixel for pixel. `to_video.sh` accepts `--mode play|scroll`, and bad arguments get a plain message.
- `cutout.swift` now honours a phone photo's rotation, needs and says macOS 14, prints errors to stderr and exits 1 or 2.
- The checker started only Google Chrome. It now tries `BRIEF2MOTION_CHROME`, Google Chrome, `chromium` or `google-chrome` on PATH, then Playwright's Chromium, and the doctor tests the same list and says which it found. `playwright-core` is pinned at 1.65.1, installed without running install scripts, and the doctor shows whether it is there. Windows uses `npm.cmd`.
- Page weight is checked on the phone run too, and the template's image advice now fits the 1.5 MiB budget (chapter pictures 1200 px with a 720 px `srcset`, collection 600 px, shape sources 512 px). The example weighs about 0.35 MiB on desktop.
- A wide word pushed sideways by `offsetX` ran off the right edge of the screen. The shape now shrinks to stay inside the frame after the move, and the starter's default word is sized and placed clear of the headline.
- Config mistakes (empty `targets`, a bad `sequence`, a missing `points`) now stop with a plain sentence instead of a TypeError. Targets are built in order, so a seed always gives the same dots.
- Accessibility: the default accent has 5.7:1 contrast on paper, a skip link, hidden hero links leave the tab order, and the nav gets its background with reduced motion on.

### Added
- The `page` block (nav, hero, chapters, collection, details, process, call to action, footer), `assemble.sequence`, `captions`, `offsetX`, `offsetY` (new), `assembleOnLoad`, `fill` and `srcset` support, all documented in `config.js`, `SKILL.md` and `references/brief-words.md`. One limit everywhere: up to four distinct shapes, and a `sequence` may repeat them.
- New checker checks: the finished shape drawn on the canvas alone in reduced motion and after a resize, headline readable in reduced motion and without WebGL, no shed dots, phone page weight, third-party requests only to `cdn.jsdelivr.net`, console errors in all four runs. It prints WARN lines for template text left in `index.html` or `config.js`. Reports no longer contain absolute paths; the default output folder is `check/` next to the site, not inside it.
- `examples/copper-no-7/` with `CREDITS.md` and `motion-report.json`.
- `CHANGELOG.md`, `tests/run_checks.sh` and a CI workflow that runs it.
- README rewritten to match the brief2mp4 layout, with Codex install steps, a troubleshooting section, an FAQ and full image credits.

### Notes
- `brief2mp4`'s marketplace file still lists brief2motion at 0.1.0. Bump that entry (or drop its `version` field) in the same release.
- Codex support is a manifest and a marketplace file. The skill was built and checked from Claude Code; no Codex run is recorded.

## [0.1.0] - 2026-11-16

First release. A plain brief in, a web page with dust that forms a face, product or logo, a paper plane across the page, and scroll-driven scenes out, checked in a real browser.
