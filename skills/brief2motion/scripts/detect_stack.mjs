#!/usr/bin/env node
// detect_stack.mjs: inspect a project directory and report its web framework, styling, UI system, and motion libs.
//   node detect_stack.mjs [project-dir] [--json]
// Helps the agent decide between Component/Section Mode (adding blocks into an existing Next.js/React/Vite/Astro/Vue/Svelte app)
// and Standalone Site Mode (building a zero-build static site from scratch).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const readJson = (p) => { try { return JSON.parse(fs.readFileSync(p, 'utf8')); } catch { return null; } };
const exists = (dir, ...names) => names.some((n) => fs.existsSync(path.join(dir, n)));

export function detectStack(dir = '.') {
  const root = path.resolve(dir);
  const pkg = readJson(path.join(root, 'package.json'));
  const deps = { ...(pkg?.dependencies || {}), ...(pkg?.devDependencies || {}) };
  const has = (name) => Object.prototype.hasOwnProperty.call(deps, name);

  let framework = 'vanilla-html';
  if (has('next')) {
    const appDir = exists(root, 'app/layout.tsx', 'app/layout.jsx', 'src/app/layout.tsx', 'src/app/layout.jsx');
    framework = appDir ? 'nextjs-app' : 'nextjs-pages';
  } else if (has('astro')) framework = 'astro';
  else if (has('@sveltejs/kit') || has('svelte')) framework = 'svelte';
  else if (has('nuxt')) framework = 'nuxt';
  else if (has('vue')) framework = 'vue';
  else if (has('react') && has('vite')) framework = 'react-vite';
  else if (has('react')) framework = 'react';

  const twSpec = deps.tailwindcss || '';
  let styling = 'plain-css';
  if (has('tailwindcss')) styling = /(^|[^\d])4\./.test(String(twSpec)) || has('@tailwindcss/postcss') || has('@tailwindcss/vite') ? 'tailwind-v4' : 'tailwind-v3';
  else if (has('unocss')) styling = 'unocss';

  const shadcnCfg = readJson(path.join(root, 'components.json'));
  const ui = [];
  if (shadcnCfg) ui.push('shadcn');
  if (Object.keys(deps).some((k) => k.startsWith('@radix-ui/'))) ui.push('radix');
  if (has('@base-ui-components/react') || has('@base-ui/react')) ui.push('base-ui');

  const motionLibs = ['motion', 'framer-motion', 'gsap', 'lenis', 'three', '@react-three/fiber', '@react-three/drei', '@paper-design/shaders', '@paper-design/shaders-react', 'animejs', 'cobe', '@number-flow/react', 'number-flow', 'lucide-react', '@rive-app/react-canvas', 'lottie-web'].filter(has);

  let packageManager = 'none';
  if (pkg) {
    if (exists(root, 'pnpm-lock.yaml')) packageManager = 'pnpm';
    else if (exists(root, 'bun.lock', 'bun.lockb')) packageManager = 'bun';
    else if (exists(root, 'yarn.lock')) packageManager = 'yarn';
    else packageManager = 'npm';
  }

  const typescript = exists(root, 'tsconfig.json') || has('typescript');
  const existingApp = framework !== 'vanilla-html' || exists(root, 'index.html', 'site/index.html');
  const mode = framework !== 'vanilla-html' ? 'component-or-app' : (exists(root, 'index.html', 'site/index.html') ? 'existing-html' : 'standalone-new');
  const isReact = ['nextjs-app', 'nextjs-pages', 'react-vite', 'react'].includes(framework);
  const installCmd = packageManager === 'pnpm' ? 'pnpm add' : packageManager === 'bun' ? 'bun add' : packageManager === 'yarn' ? 'yarn add' : 'npm install';

  return {
    root, framework, isReact, typescript, styling, ui, motionLibs, packageManager, existingApp, mode,
    recommendedRefs: [
      isReact ? 'stacks/react-next.md' : 'stacks/vanilla.md',
      'typography.md',
      'shaders.md',
    ],
    installHint: isReact ? `${installCmd} motion lucide-react` : 'No npm install required (uses kit/ and pinned CDN modules).',
  };
}

export function formatStack(info) {
  const lines = [
    `Project: ${info.root}`,
    `Framework: ${info.framework}${info.typescript ? ' (TypeScript)' : ''}`,
    `Styling: ${info.styling}`,
    `UI system: ${info.ui.length ? info.ui.join(', ') : 'none'}`,
    `Motion/3D libs: ${info.motionLibs.length ? info.motionLibs.join(', ') : 'none installed'}`,
    `Package manager: ${info.packageManager}`,
    `Suggested mode: ${info.mode}`,
    `Read: ${info.recommendedRefs.map((r) => `references/${r}`).join(', ')}`,
    `Install hint: ${info.installHint}`,
  ];
  return lines.join('\n');
}

if (process.argv[1] && fs.realpathSync(path.resolve(process.argv[1])) === fs.realpathSync(fileURLToPath(import.meta.url))) {
  const args = process.argv.slice(2);
  if (args.includes('-h') || args.includes('--help')) {
    console.log('usage: node detect_stack.mjs [project-dir] [--json]\n  Detects framework (Next.js, React/Vite, Astro, Vue, Svelte, vanilla HTML), Tailwind, shadcn, and motion libs.');
    process.exit(0);
  }
  const dir = args.find((a) => !a.startsWith('--')) || '.';
  const info = detectStack(dir);
  console.log(args.includes('--json') ? JSON.stringify(info, null, 2) : formatStack(info));
}
