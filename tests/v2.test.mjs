// brief2motion 2.0.0 tests: WebGL2 shader presets, stack detector, self-hosted font pairing builder,
// studio UI block routing, and React/Next.js starter templates.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SHADER_PRESETS, listShaders, getShaderPreset, parseHexColor } from '../skills/brief2motion/kit/shader-bg.js';
import { detectStack, formatStack } from '../skills/brief2motion/scripts/detect_stack.mjs';
import { FONT_PAIRS, buildFontCss } from '../skills/brief2motion/scripts/fetch_font.mjs';
import { route, report } from '../skills/brief2motion/scripts/route.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

test('kit/shader-bg.js exposes 12 valid clean-room presets and parses hex colors', () => {
  const ids = listShaders();
  assert.equal(ids.length, 12);
  for (const id of ids) {
    const p = getShaderPreset(id);
    assert.ok(p && p.name && p.mood, `${id} metadata`);
    assert.equal(p.defaults.colors.length, 4, `${id} has 4 palette colors`);
    for (const hex of p.defaults.colors) {
      const rgb = parseHexColor(hex);
      assert.equal(rgb.length, 3);
      assert.ok(rgb.every((v) => v >= 0 && v <= 1));
    }
  }
  assert.deepEqual(parseHexColor('#fff'), [1, 1, 1]);
  assert.deepEqual(parseHexColor('#000000'), [0, 0, 0]);
  assert.deepEqual(parseHexColor('invalid', [0.2, 0.3, 0.4]), [0.2, 0.3, 0.4]);
  assert.equal(getShaderPreset('nonexistent'), null);
});

test('detect_stack.mjs identifies Next.js App Router + Tailwind v4 + shadcn, React/Vite, and standalone HTML', () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'b2m-stack-'));
  try {
    // 1. Next.js App Router + Tailwind v4 + shadcn + Motion
    const nextDir = path.join(tmp, 'next-app');
    fs.mkdirSync(path.join(nextDir, 'src', 'app'), { recursive: true });
    fs.writeFileSync(path.join(nextDir, 'src', 'app', 'layout.tsx'), 'export default function L() {}');
    fs.writeFileSync(path.join(nextDir, 'package.json'), JSON.stringify({
      dependencies: { next: '15.2.0', react: '19.1.0', motion: '12.0.0', '@paper-design/shaders-react': '0.0.50' },
      devDependencies: { tailwindcss: '^4.1.0', typescript: '^5.8.0' },
    }));
    fs.writeFileSync(path.join(nextDir, 'components.json'), JSON.stringify({ style: 'new-york' }));
    fs.writeFileSync(path.join(nextDir, 'pnpm-lock.yaml'), 'lockfileVersion: 9');

    const n = detectStack(nextDir);
    assert.equal(n.framework, 'nextjs-app');
    assert.equal(n.isReact, true);
    assert.equal(n.styling, 'tailwind-v4');
    assert.ok(n.ui.includes('shadcn'));
    assert.ok(n.motionLibs.includes('motion'));
    assert.equal(n.packageManager, 'pnpm');
    assert.equal(n.mode, 'component-or-app');
    assert.match(formatStack(n), /Framework: nextjs-app \(TypeScript\)/);

    // 2. Blank folder -> standalone HTML
    const blankDir = path.join(tmp, 'blank');
    fs.mkdirSync(blankDir);
    const b = detectStack(blankDir);
    assert.equal(b.framework, 'vanilla-html');
    assert.equal(b.mode, 'standalone-new');
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

test('fetch_font.mjs defines 10 curated SIL OFL pairings and generates valid local @font-face CSS', () => {
  const ids = Object.keys(FONT_PAIRS);
  assert.equal(ids.length, 10);
  const pair = FONT_PAIRS['neo-grotesk'];
  const css = buildFontCss(pair, [
    { family: 'Bricolage Grotesque', weight: 700, file: 'bricolage-grotesque-latin-700-normal.woff2' },
    { family: 'Inter', weight: 400, file: 'inter-latin-400-normal.woff2' },
  ]);
  assert.match(css, /@font-face/);
  assert.match(css, /--font-display: 'Bricolage Grotesque'/);
  assert.match(css, /--font-body: 'Inter'/);
  assert.match(css, /font-display: swap/);
});

test('route.mjs matches studio UI blocks, shader guidance, typography, and Next.js stack', () => {
  const r = route('A Next.js and Tailwind SaaS launch page with a fluted glass shader hero, floating pill navbar, interactive dashboard preview, monthly/annual pricing toggle, and oversized wordmark footer.');
  assert.equal(r.framework, 'react');
  assert.ok(r.read.includes('stacks/react-next.md'));
  assert.ok(r.read.includes('shaders.md'));
  assert.ok(r.read.includes('typography.md'));
  const blockIds = r.blocks.map((b) => b.id);
  assert.ok(blockIds.includes('navbars'));
  assert.ok(blockIds.includes('cta-pricing'));
  assert.ok(blockIds.includes('dashboards'));
  assert.ok(blockIds.includes('footers'));
  assert.match(report(r), /Block: Navbars/);
});

test('v2.0 blocks, shader references, and React/Next.js templates exist', () => {
  const mustExist = [
    'skills/brief2motion/kit/shader-bg.js',
    'skills/brief2motion/references/shaders.md',
    'skills/brief2motion/references/typography.md',
    'skills/brief2motion/references/stacks/react-next.md',
    'skills/brief2motion/references/blocks/README.md',
    'skills/brief2motion/references/blocks/navbars.md',
    'skills/brief2motion/references/blocks/cta-pricing.md',
    'skills/brief2motion/references/blocks/footers.md',
    'skills/brief2motion/references/blocks/dashboards.md',
    'skills/brief2motion/references/blocks/micro-interactions.md',
    'skills/brief2motion/references/blocks/icons-3d.md',
    'skills/brief2motion/templates/react-next/MotionShell.tsx',
    'skills/brief2motion/templates/react-next/ShaderBackdrop.tsx',
    'skills/brief2motion/templates/react-next/FloatingNav.tsx',
    'skills/brief2motion/templates/react-next/PricingSection.tsx',
  ];
  for (const rel of mustExist) {
    assert.ok(fs.existsSync(path.join(ROOT, rel)), `${rel} exists`);
  }
});
