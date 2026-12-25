# Typography & Anti-Generic Craft

Nothing makes an AI-built website look generic faster than default system Georgia/Arial on a flat solid background. Conversely, loading unverified third-party font CDNs leaks visitor IP addresses and breaks offline builds. brief2motion solves both by **self-hosting curated SIL OFL font pairings locally** via `scripts/fetch_font.mjs` (or `next/font` in Next.js).

## 1. Curated Studio Font Pairings (`scripts/fetch_font.mjs`)

Run `node <skill>/scripts/fetch_font.mjs --pair <id> --out site` to download latin `.woff2` subsets from Fontsource (`cdn.jsdelivr.net`, MIT packaging, SIL OFL fonts), generate `site/fonts.css`, and write `site/fonts/OFL-NOTICE.txt`. Because the files live inside `site/fonts/`, the shipped site makes **zero third-party font requests** and stays well within the 1.5 MiB weight budget (typically 60 to 140 KB total).

| Pair ID | Display Face | Body / Mono Face | Best For |
|---|---|---|---|
| `editorial-serif` | Instrument Serif | Plus Jakarta Sans | Editorial stories, luxury, calm high-craft SaaS |
| `neo-grotesk` | Bricolage Grotesque | Inter | AI products, modern startups, crisp landing pages |
| `swiss-grid` | Space Grotesk | Inter + IBM Plex Mono | Fintech, engineering, architecture, data stories |
| `studio-display` | Syne | DM Sans | Creative studios, portfolios, kinetic typography |
| `warm-craft` | Fraunces | Outfit | Artisan brands, hospitality, food, consumer hardware |
| `kinetic-condensed` | Archivo Black | Manrope | Loud hero headlines, marquees, neubrutalism |
| `cyber-mono` | Chakra Petch | Inter + JetBrains Mono | Devtools, dashboards, observability, dark terminals |
| `humanist-saas` | Sora | Inter | B2B SaaS, interactive app screens, pricing pages |
| `luxury-contrast` | Cormorant Garamond | Jost | Fashion, fragrance, boutique hotels, galleries |
| `playful-round` | Fredoka | Nunito | Consumer apps, 3D icons, claymorphism, onboarding |

### Fontshare (`fontshare.com`) option

Indian Type Foundry's Fontshare offers 100 free commercial-use fonts and 100 curated pairs (Satoshi, Clash Display, General Sans, Cabinet Grotesk, Ranade, Boska, Zodiak, Telma, Gambetta, Switzer). Fontshare's closed-source faces carry the **ITF Free Font License** (free for personal and commercial web use, including self-hosting `.woff2` files, but no modifying or redistributing the font files as standalone products); its open-source faces carry the **SIL OFL**. Download the `.woff2` kit into `site/fonts/` and include its license file, or if the user explicitly asks to load `api.fontshare.com`, pass `--allow-hosts api.fontshare.com,cdn.fontshare.com` to `check_site.mjs`.

## 2. Type Scale & Rhythm That Feels Designed

- **Tight display tracking:** large display headlines (`>= 48 px`) need negative letter-spacing (`-0.025em` to `-0.045em`) and tight leading (`0.94` to `1.08`). Leaving default `0` tracking and `1.4` line-height on an `<h1>` immediately reads as unpolished.
- **High display-to-body contrast:** pair a confident display headline (`clamp(2.6rem, 6vw, 5.25rem)`) with calm, readable body copy (`clamp(1rem, 0.95rem + 0.25vw, 1.125rem)` at `1.55` line-height and `max-width: 58ch`).
- **Tabular numbers everywhere metrics move:** set `font-variant-numeric: tabular-nums` on counters, prices, timers, and dashboard KPIs so digits never jitter sideways mid-animation.
- **Optical eyebrows & badges:** uppercase eyebrows (`0.75rem`, `letter-spacing: 0.12em`, `font-weight: 600`) work best sparingly above display headings, never on long sentences.
- **Balanced wrapping:** use `text-wrap: balance` on headlines and `text-wrap: pretty` on body paragraphs.

## 3. Anti-Generic Visual Craft Checklist (Run Before Calling Any Page Done)

Before `check_site.mjs` runs, inspect the layout against these six studio-craft rules:

1. **Lighting & surface depth, never flat uniform boxes:** separate canvas, raised surface, and elevated card with subtle luminance steps, crisp 1 px hairline borders (`rgb(255 255 255 / 0.10)` on dark, `rgb(15 23 42 / 0.09)` on light), and soft layered shadows instead of heavy generic drop shadows.
2. **Real frame-0 composition:** the very first frame above the fold must show the headline, primary action, and visual focal point immediately. Never ship a blank dark hero waiting for scroll or a delayed entrance.
3. **One focal visual anchor per band:** hero gets a shader, 3D stage, or interactive product preview; mid-page gets a bento grid or interactive dashboard widget; footer gets an oversized wordmark or atmospheric close.
4. **Deliberate palette restraint:** 1 dark or light ground, 1 elevated surface, 1 ink + 1 muted ink, 1 signature accent. Never throw rainbow gradients on every card.
5. **Interactive product proof over empty marketing cards:** whenever the brief is for a software product, show a real interactive miniature of the interface (clickable tabs, live filter, billing switch, command search) instead of three generic icon+text cards.
6. **Consistent icon language:** pick one icon family (`lucide`, animated SVG strokes, or CC0 `3dicons`) and keep stroke weight, optical padding, and alignment uniform across the page.
