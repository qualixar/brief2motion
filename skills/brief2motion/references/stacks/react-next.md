# React, Next.js, Tailwind v4 and shadcn/ui

Use this stack whenever `scripts/detect_stack.mjs` detects a React, Vite, or Next.js codebase, or when the brief explicitly asks for React, Next.js, Tailwind, or shadcn/ui components. Never drop CDN `htm` workarounds into a real bundled app: write native TypeScript/JSX components that match the project's existing styling, router, and package manager.

## 1. Detect first, then pick the mode

Run `node <skill>/scripts/detect_stack.mjs .` before writing code:

- **Component / Section Mode (existing app):** the user already has a Next.js or Vite repo and wants one sharp piece (a shader hero, a floating morph navbar, a spring pricing toggle, a dashboard screen, or a signature footer). Match their existing `components.json` (shadcn/ui), Tailwind version (`v4` `@theme` CSS tokens vs `v3` config), and package manager. Never rewrite unrelated files.
- **Full App Mode (new React/Next.js project):** scaffold clean semantic layout (`app/layout.tsx` or `src/App.tsx`), configure local or `next/font` typography, wrap interactive trees in `<MotionConfig reducedMotion="user">`, and verify the built preview URL with `check_site.mjs http://localhost:PORT/`.

## 2. Next.js App Router rules (non-negotiable)

- **Server by default, `"use client"` at the leaves.** Keep page shells, copy, metadata, and static sections as Server Components so the page reads with JavaScript off and hits fast LCP. Put `"use client"` only on interactive motion wrappers, WebGL canvases, and stateful widgets.
- **WebGL & Three.js dynamic import:** load shaders, R3F canvases, and 3D globes via `next/dynamic(..., { ssr: false, loading: () => <img data-fallback ... /> })` so SSR never touches `window` or WebGL2, and the fallback poster reserves exact dimensions (zero CLS).
- **Signal motion readiness for `check_site.mjs`:** mount a tiny client effect once at layout level that sets `document.documentElement.dataset.motion = reduced ? 'reduced' : 'ready'`.

```tsx
'use client';
import { useEffect } from 'react';
import { MotionConfig, useReducedMotion } from 'motion/react';

export function MotionShell({ children }: { children: React.ReactNode }) {
  const reduced = useReducedMotion();
  useEffect(() => {
    document.documentElement.dataset.motion = reduced ? 'reduced' : 'ready';
  }, [reduced]);
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
```

## 3. Clean-room WebGL2 Shader component (zero Three.js overhead)

Wrap `kit/shader-bg.js` (or `@paper-design/shaders-react`, Apache-2.0) inside a `"use client"` component with a static `[data-fallback]` image beneath the canvas:

```tsx
'use client';
import { useEffect, useRef, useState } from 'react';
import { createShaderBg, type ShaderPreset } from '@/lib/shader-bg';

export function ShaderBackdrop({
  preset = 'aurora',
  colors,
  poster = '/shader-fallback.webp',
}: { preset?: ShaderPreset; colors?: string[]; poster?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [live, setLive] = useState(false);

  useEffect(() => {
    const el = canvasRef.current;
    if (!el) return;
    const bg = createShaderBg(el, { preset, colors });
    if (bg) setLive(true);
    return () => bg?.destroy();
  }, [preset, colors]);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <canvas ref={canvasRef} data-webgl className={`h-full w-full transition-opacity duration-500 ${live ? 'opacity-100' : 'opacity-0'}`} />
      <img data-fallback src={poster} alt="" className={`absolute inset-0 h-full w-full object-cover ${live ? 'opacity-0' : 'opacity-100'}`} />
    </div>
  );
}
```

## 4. Recommended 2026 MIT / Apache-2.0 React & Next.js Ecosystem

Ask the user before installing new npm packages; prefer what is already in `package.json`.

| Need | Package | License | Notes |
|---|---|---|---|
| Springs, layout morph, scroll, presence | `motion` (`motion/react`) | MIT | Standard React motion engine; pair with `<MotionConfig reducedMotion="user">`. |
| Scroll choreography & pinned timelines | `gsap` + `lenis` | GSAP Standard / MIT | Register plugins inside `useEffect` / `useGSAP`; always revert on unmount. |
| Zero-dep WebGL2 shader backgrounds | `kit/shader-bg.js` or `@paper-design/shaders-react` | MIT / Apache-2.0 | 12+ built-in shaders in the kit, or 30+ in Paper Shaders without Three.js. |
| Real 3D scenes & configurators | `three` + `@react-three/fiber` + `@react-three/drei` | MIT | Lazy-load with `next/dynamic(..., { ssr: false })`; cap `dpr={[1, 2]}`. |
| Lightweight interactive 3D globe (5 KB) | `cobe` | MIT | Great for global infra / latency / AI network sections; pause off-screen. |
| Rolling animated metrics & prices | `@number-flow/react` | MIT | Crisp odometer-style digit transitions for KPIs and monthly/annual pricing. |
| Accessible primitives & UI | `shadcn/ui` (Radix or `@base-ui/react`) | MIT | Copy-source architecture; pair with Tailwind v4 semantic `@theme` tokens. |
| Animated icons & crisp glyphs | `lucide-react` + `pqoqubbw/icons` | ISC / MIT | Subtle micro-animated SVG icons on hover/press; hide decorative icons from AT. |
| Tactile overlays & command menus | `sonner`, `vaul`, `cmdk` | MIT | Spring toasts, swipeable mobile drawers, `Cmd+K` command bars. |
| Curated MIT animated registries | `magicui`, `motion-primitives`, `cult-ui`, `originui` (`coss`), `kibo`, `tailark` | MIT | Compatible with `npx shadcn add`; always verify contrast, keyboard focus, and reduced motion. |

Note on `react-bits`: MIT + Commons Clause (allowed in end websites, never repackage or resell).

## 5. Tailwind CSS v4 motion & token discipline

- Define semantic color and font tokens inside `@theme` in `globals.css` (`--font-display`, `--font-body`, `--color-surface`, `--color-accent`).
- Use `next/font/google` or `next/font/local` (with self-hosted SIL OFL / Fontshare `.woff2` files) so zero layout shift occurs and zero third-party requests leak visitor IPs.
- Put `@media (prefers-reduced-motion: reduce)` guards on all custom `@keyframes` and CSS transitions.

## 6. Checking a React / Next.js build in real Chrome

Start the production preview (`npm run build && npm run start` or `npx vite preview --port 4173`), then run:

```bash
node <skill>/scripts/check_site.mjs http://127.0.0.1:4173/ --pages /pricing,/dashboard --out check
```

If the app intentionally loads approved external assets (for example an organization CDN), pass `--allow-hosts example.cdn.com` explicitly and record it in `REPORT.md`.
