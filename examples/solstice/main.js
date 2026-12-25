/* Motion plan (Solstice, brief2motion 2.0.0):
   - On load: WebGL2 hero shader (fluted-glass default) renders synchronously at frame 0 with pointer ripple; reduced motion holds one still frame.
   - On scroll: sticky navbar morphs into a compact frosted glass pill past 48 px.
   - On input: 4-shader switcher, 7d/30d/90d telemetry console tabs, status filter pills, Cmd+K native dialog, monthly/annual billing toggle, and fine-pointer bento spotlights.
*/
import { signal, reducedMotion } from './kit/motion-core.js';
import { createShaderBg } from './kit/shader-bg.js';

const RANGES = {
  '7d': {
    frame: ['14.2 ms', 'Budget <= 20 ms', 'M2 22 L28 19 L56 17 L86 13 L118 10'],
    pass: ['99.6%', '+1.4% vs prior', 'M2 24 L28 21 L56 16 L86 11 L118 7'],
    builds: ['418', '0 regressions', 'M2 25 L28 20 L56 18 L86 12 L118 8'],
  },
  '30d': {
    frame: ['15.1 ms', 'Budget <= 20 ms', 'M2 24 L28 21 L56 19 L86 16 L118 13'],
    pass: ['99.2%', '+2.1% vs prior', 'M2 26 L28 22 L56 18 L86 14 L118 9'],
    builds: ['1,840', '2 caught in CI', 'M2 27 L28 22 L56 16 L86 13 L118 6'],
  },
  '90d': {
    frame: ['16.4 ms', 'Down from 23 ms', 'M2 27 L28 24 L56 20 L86 15 L118 11'],
    pass: ['98.9%', '+4.6% over 90d', 'M2 27 L28 23 L56 19 L86 13 L118 8'],
    builds: ['5,290', '14 caught in CI', 'M2 28 L28 24 L56 17 L86 11 L118 5'],
  },
};

const PRESET_PALETTES = {
  'fluted-glass': ['#090d16', '#f97316', '#ec4899', '#3b82f6'],
  aurora: ['#070b1a', '#1d4ed8', '#9333ea', '#f59e0b'],
  'liquid-metal': ['#090c14', '#38bdf8', '#e2e8f0', '#6366f1'],
  'silk-warp': ['#100919', '#7c3aed', '#ec4899', '#f97316'],
};

const shader = createShaderBg(document.querySelector('.hero-bg canvas'), {
  preset: 'fluted-glass',
  colors: PRESET_PALETTES['fluted-glass'],
  speed: 0.3,
  stillTime: 5.4,
});
if (shader) document.documentElement.classList.add('has-stage');

// Sticky glass pill navbar morph
const nav = document.querySelector('[data-nav]');
const syncNav = () => nav?.classList.toggle('is-scrolled', window.scrollY > 48);
addEventListener('scroll', syncNav, { passive: true });
syncNav();

// Live shader preset switcher
const shaderBtns = [...document.querySelectorAll('[data-shader]')];
for (const btn of shaderBtns) {
  btn.addEventListener('click', () => {
    const id = btn.dataset.shader;
    shaderBtns.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
    shader?.setPreset(id, PRESET_PALETTES[id]);
  });
}

// Telemetry console timeframe tabs
const tabBtns = [...document.querySelectorAll('[data-range]')];
const consoleStatus = document.querySelector('[data-console-status]');
for (const btn of tabBtns) {
  btn.addEventListener('click', () => {
    const key = btn.dataset.range;
    const data = RANGES[key];
    if (!data) return;
    tabBtns.forEach((b) => b.setAttribute('aria-selected', String(b === btn)));
    for (const metric of ['frame', 'pass', 'builds']) {
      const [val, delta, d] = data[metric];
      const vEl = document.querySelector(`[data-kpi="${metric}"]`);
      const dEl = document.querySelector(`[data-delta="${metric}"]`);
      const pEl = document.querySelector(`[data-spark="${metric}"]`);
      if (vEl) vEl.textContent = val;
      if (dEl) dEl.textContent = delta;
      if (pEl) pEl.setAttribute('d', d);
    }
    if (consoleStatus) consoleStatus.textContent = `Showing ${key} sample telemetry: ${data.frame[0]} desktop p95.`;
  });
}

// Route check filter pills
const filterBtns = [...document.querySelectorAll('[data-filter]')];
const rows = [...document.querySelectorAll('[data-runs] li')];
for (const btn of filterBtns) {
  btn.addEventListener('click', () => {
    const f = btn.dataset.filter;
    filterBtns.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
    rows.forEach((row) => { row.hidden = f !== 'all' && row.dataset.status !== f; });
  });
}

// Monthly / annual billing toggle
const billBtns = [...document.querySelectorAll('[data-bill]')];
const prices = [...document.querySelectorAll('[data-price]')];
const billStatus = document.querySelector('[data-billing-status]');
for (const btn of billBtns) {
  btn.addEventListener('click', () => {
    const mode = btn.dataset.bill;
    billBtns.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
    prices.forEach((p) => { p.textContent = p.dataset[mode] || p.textContent; });
    if (billStatus) billStatus.textContent = `Switched pricing to ${mode} billing.`;
  });
}

// Native Cmd+K quick-jump dialog
const dlg = document.querySelector('[data-cmd-dialog]');
document.querySelector('[data-open-cmd]')?.addEventListener('click', () => dlg?.showModal());
document.querySelector('[data-close-cmd]')?.addEventListener('click', () => dlg?.close());
dlg?.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
for (const a of document.querySelectorAll('[data-cmd-link]')) a.addEventListener('click', () => dlg?.close());
addEventListener('keydown', (e) => {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); dlg?.open ? dlg.close() : dlg?.showModal(); }
});

// Fine-pointer bento card spotlight
if (!reducedMotion() && matchMedia('(pointer: fine)').matches) {
  for (const card of document.querySelectorAll('[data-spotlight]')) {
    card.addEventListener('pointermove', (e) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - r.left}px`);
      card.style.setProperty('--my', `${e.clientY - r.top}px`);
    }, { passive: true });
  }
}

signal(shader ? (shader.still ? 'reduced' : 'ready') : 'static');
