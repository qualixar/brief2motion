# React / Next.js + Tailwind v4 Starter Components

Drop-in TypeScript components for existing Next.js (App Router) and Vite + React projects.

- `MotionShell.tsx`: wraps your app root in `<MotionConfig reducedMotion="user">` and signals `<html data-motion>` for `check_site.mjs`.
- `ShaderBackdrop.tsx`: `"use client"` WebGL2 backdrop wrapping `kit/shader-bg.js` with `[data-fallback]` poster and reduced-motion held frame.
- `FloatingNav.tsx`: accessible scroll-morphing glass pill navbar with native mobile drawer and keyboard focus safety.
- `PricingSection.tsx`: interactive Monthly / Annual billing toggle with spring pill (`motion/react`), tabular pricing, and shimmer CTA.

Copy only the files you need into `components/motion/` and copy `skills/brief2motion/kit/shader-bg.js` + `motion-core.js` into `lib/motion/`.
