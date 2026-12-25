// brief2motion kit: shader-bg.js. MIT.
// Zero-dependency WebGL2 animated shader background engine with 12 clean-room presets.
// Caps DPR, pauses off-screen and in hidden tabs, holds one deterministic frame for reduced motion,
// recovers from WebGL context loss, and returns null cleanly when WebGL2 is unavailable (so [data-fallback] stays visible).
import { reducedMotion } from './motion-core.js';

export const SHADER_PRESETS = Object.freeze({
  aurora: {
    name: 'Aurora Bloom',
    mood: 'atmospheric, flowing curtains of luminous color with soft film grain',
    defaults: { colors: ['#070b1a', '#1d4ed8', '#9333ea', '#f59e0b'], speed: 0.35, scale: 1.1, grain: 0.05 },
  },
  'liquid-metal': {
    name: 'Liquid Metal',
    mood: 'iridescent specular chrome folds that ripple gently toward the pointer',
    defaults: { colors: ['#0a0a0f', '#38bdf8', '#e2e8f0', '#6366f1'], speed: 0.4, scale: 1.2, grain: 0.03 },
  },
  'fluted-glass': {
    name: 'Fluted Glass',
    mood: 'vertical architectural glass ribs refracting slow studio light bands',
    defaults: { colors: ['#090d16', '#f97316', '#ec4899', '#3b82f6'], speed: 0.3, scale: 1.0, grain: 0.04 },
  },
  'grain-mesh': {
    name: 'Grain Mesh',
    mood: 'soft organic multi-point mesh gradient with subtle anti-banding print grain',
    defaults: { colors: ['#0f172a', '#ef4444', '#f59e0b', '#8b5cf6'], speed: 0.25, scale: 1.0, grain: 0.07 },
  },
  'halftone-wave': {
    name: 'Halftone Wave',
    mood: 'print-inspired halftone dot field pulsing on a smooth travelling wave',
    defaults: { colors: ['#0d0d12', '#f97316', '#fbbf24', '#fafafa'], speed: 0.45, scale: 1.0, grain: 0.02 },
  },
  'voronoi-caustics': {
    name: 'Voronoi Caustics',
    mood: 'crystalline cellular light ridges like sunlit water reflections',
    defaults: { colors: ['#050b18', '#0284c7', '#7dd3fc', '#e0f2fe'], speed: 0.35, scale: 1.2, grain: 0.03 },
  },
  'dither-matrix': {
    name: 'Dither Matrix',
    mood: '4x4 ordered Bayer dither over shifting geometric bands for crisp retro-tech heroes',
    defaults: { colors: ['#09090b', '#f97316', '#fb7185', '#fef3c7'], speed: 0.35, scale: 1.0, grain: 0.0 },
  },
  'paper-canyon': {
    name: 'Paper Canyon',
    mood: 'layered topographic paper cut-out strata with soft directional drop shadows',
    defaults: { colors: ['#1c1917', '#c2410c', '#ea580c', '#fed7aa'], speed: 0.22, scale: 1.0, grain: 0.05 },
  },
  'nebula-smoke': {
    name: 'Nebula Smoke',
    mood: 'drifting volumetric ink-and-nebula ribbons with sparse starlight',
    defaults: { colors: ['#05040b', '#4c1d95', '#db2777', '#fde68a'], speed: 0.28, scale: 1.15, grain: 0.04 },
  },
  'iso-swell': {
    name: 'Isometric Swell',
    mood: 'geometric tiled field lifted by a travelling elevation wave',
    defaults: { colors: ['#090d1a', '#1e3a8a', '#2563eb', '#93c5fd'], speed: 0.4, scale: 1.0, grain: 0.03 },
  },
  'silk-warp': {
    name: 'Silk Warp',
    mood: 'smooth curl-warped satin ribbons with luminous highlights',
    defaults: { colors: ['#110a1a', '#7c3aed', '#ec4899', '#fb923c'], speed: 0.3, scale: 1.05, grain: 0.04 },
  },
  'phosphor-grid': {
    name: 'Phosphor Grid',
    mood: 'technical terminal scanlines and warm amber/emerald signal pulse',
    defaults: { colors: ['#06080a', '#14532d', '#22c55e', '#bbf7d0'], speed: 0.45, scale: 1.0, grain: 0.03 },
  },
});

export function listShaders() { return Object.keys(SHADER_PRESETS); }
export function getShaderPreset(id) { return SHADER_PRESETS[id] || null; }

export function parseHexColor(hex, fallback = [0.1, 0.1, 0.15]) {
  if (Array.isArray(hex) && hex.length >= 3) return hex.slice(0, 3).map((v) => Math.max(0, Math.min(1, Number(v) || 0)));
  const s = String(hex || '').trim().replace(/^#/, '');
  if (!/^[0-9a-f]{3}([0-9a-f]{3})?$/i.test(s)) return fallback.slice();
  const full = s.length === 3 ? s.split('').map((c) => c + c).join('') : s;
  return [0, 2, 4].map((i) => parseInt(full.slice(i, i + 2), 16) / 255);
}

const VERT_SRC = `#version 300 es
in vec2 aPos;
out vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`;

const FRAG_COMMON = `#version 300 es
precision highp float;
in vec2 vUv;
out vec4 fragColor;
uniform float uTime;
uniform vec2 uRes;
uniform vec2 uMouse;
uniform float uScale;
uniform float uGrain;
uniform vec3 uC0;
uniform vec3 uC1;
uniform vec3 uC2;
uniform vec3 uC3;

float hash21(vec2 p) {
  p = fract(p * vec2(234.34, 435.345));
  p += dot(p, p + 34.23);
  return fract(p.x * p.y);
}
vec2 hash22(vec2 p) {
  vec3 a = fract(p.xyx * vec3(123.34, 234.34, 345.65));
  a += dot(a, a + 34.45);
  return fract(vec2(a.x * a.y, a.y * a.z));
}
float vnoise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash21(i), hash21(i + vec2(1.0, 0.0)), u.x),
    mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}
float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  mat2 m = mat2(0.8, 0.6, -0.6, 0.8);
  for (int i = 0; i < 4; i++) { v += a * vnoise(p); p = m * p * 2.02; a *= 0.5; }
  return v;
}
vec3 palette4(float t) {
  t = clamp(t, 0.0, 1.0);
  if (t < 0.33) return mix(uC0, uC1, t / 0.33);
  if (t < 0.68) return mix(uC1, uC2, (t - 0.33) / 0.35);
  return mix(uC2, uC3, (t - 0.68) / 0.32);
}
vec3 applyGrain(vec3 col, vec2 uv) {
  float g = (hash21(uv * uRes + fract(uTime * 0.13)) - 0.5) * uGrain;
  return clamp(col + g, 0.0, 1.0);
}
`;

const FRAG_BODIES = {
  aurora: `
void main() {
  vec2 aspect = vec2(uRes.x / max(uRes.y, 1.0), 1.0);
  vec2 p = (vUv - 0.5) * aspect * 2.2 * uScale + (uMouse - 0.5) * 0.18;
  float t = uTime * 0.25;
  vec2 q = vec2(fbm(p + vec2(t, 0.3)), fbm(p + vec2(-t * 0.7, 1.9)));
  float curtain = fbm(p * vec2(1.3, 0.65) + q * 1.4 + vec2(0.0, -t * 0.6));
  float band = smoothstep(0.15, 0.88, curtain) * smoothstep(1.15, -0.25, abs(vUv.y - 0.45 + (q.x - 0.5) * 0.35));
  vec3 col = mix(uC0, uC1, smoothstep(0.05, 0.55, band));
  col = mix(col, uC2, smoothstep(0.35, 0.82, band * curtain * 1.35));
  col += uC3 * pow(max(0.0, band * curtain), 3.0) * 0.55;
  fragColor = vec4(applyGrain(col, vUv), 1.0);
}`,
  'liquid-metal': `
void main() {
  vec2 aspect = vec2(uRes.x / max(uRes.y, 1.0), 1.0);
  vec2 p = (vUv - 0.5) * aspect * 2.6 * uScale;
  float t = uTime * 0.35;
  vec2 m = (uMouse - 0.5) * aspect;
  float ripple = exp(-length(p - m * 1.6) * 1.8) * 0.35;
  vec2 w = p + vec2(sin(p.y * 2.2 + t), cos(p.x * 2.0 - t * 0.8)) * (0.45 + ripple);
  float h1 = fbm(w * 1.4 + t * 0.18);
  float h2 = fbm(w * 1.4 + vec2(0.03, 0.0) + t * 0.18);
  float h3 = fbm(w * 1.4 + vec2(0.0, 0.03) + t * 0.18);
  vec3 n = normalize(vec3((h1 - h2) * 18.0, (h1 - h3) * 18.0, 1.0));
  vec3 light = normalize(vec3(0.45 + m.x * 0.5, 0.6 - m.y * 0.5, 0.85));
  float spec = pow(max(dot(n, light), 0.0), 10.0);
  float fresnel = pow(1.0 - max(n.z, 0.0), 2.4);
  vec3 base = mix(uC0, uC1, smoothstep(0.2, 0.85, h1));
  vec3 col = base + uC3 * fresnel * 0.75 + uC2 * spec * 1.15;
  fragColor = vec4(applyGrain(col, vUv), 1.0);
}`,
  'fluted-glass': `
void main() {
  float ribs = floor(22.0 * uScale);
  float cell = fract(vUv.x * ribs);
  float refractX = (cell - 0.5) * 0.075 + sin(cell * 6.2831) * 0.015;
  vec2 uv = vec2(vUv.x + refractX, vUv.y);
  float t = uTime * 0.3;
  vec2 c1 = vec2(0.28 + 0.22 * sin(t), 0.45 + 0.2 * cos(t * 0.7));
  vec2 c2 = vec2(0.72 + 0.18 * cos(t * 0.9), 0.55 + 0.22 * sin(t * 0.8));
  vec2 c3 = mix(vec2(0.5, 0.25), uMouse, 0.35);
  float d1 = exp(-dot(uv - c1, uv - c1) * 4.8);
  float d2 = exp(-dot(uv - c2, uv - c2) * 4.5);
  float d3 = exp(-dot(uv - c3, uv - c3) * 5.2);
  vec3 col = uC0 + uC1 * d1 * 1.05 + uC2 * d2 * 0.95 + uC3 * d3 * 0.85;
  float edge = pow(abs(cell - 0.5) * 2.0, 4.0);
  col = mix(col, col * 1.22 + vec3(0.05), edge * 0.35);
  fragColor = vec4(applyGrain(col, vUv), 1.0);
}`,
  'grain-mesh': `
void main() {
  vec2 aspect = vec2(uRes.x / max(uRes.y, 1.0), 1.0);
  vec2 uv = vUv * aspect;
  float t = uTime * 0.28;
  vec2 p1 = aspect * vec2(0.22 + 0.16 * sin(t), 0.32 + 0.18 * cos(t * 0.8));
  vec2 p2 = aspect * vec2(0.78 + 0.14 * cos(t * 0.7), 0.28 + 0.2 * sin(t * 0.9));
  vec2 p3 = aspect * vec2(0.5 + 0.22 * sin(t * 0.6 + 1.4), 0.76 + 0.12 * cos(t));
  vec2 pm = uMouse * aspect;
  float w1 = exp(-dot(uv - p1, uv - p1) * 2.6);
  float w2 = exp(-dot(uv - p2, uv - p2) * 2.4);
  float w3 = exp(-dot(uv - p3, uv - p3) * 2.5);
  float wm = exp(-dot(uv - pm, uv - pm) * 4.5) * 0.45;
  vec3 col = uC0;
  col = mix(col, uC1, clamp(w1 * 1.1, 0.0, 1.0));
  col = mix(col, uC2, clamp(w2 * 1.0, 0.0, 1.0));
  col = mix(col, uC3, clamp((w3 + wm) * 0.95, 0.0, 1.0));
  fragColor = vec4(applyGrain(col, vUv), 1.0);
}`,
  'halftone-wave': `
void main() {
  vec2 aspect = vec2(uRes.x / max(uRes.y, 1.0), 1.0);
  float density = 34.0 * uScale;
  vec2 grid = vUv * aspect * density;
  vec2 cell = floor(grid);
  vec2 f = fract(grid) - 0.5;
  vec2 np = cell / density;
  float t = uTime * 0.7;
  float wave = 0.5 + 0.5 * sin(np.x * 5.0 - t + sin(np.y * 4.0 + t * 0.6) * 1.3);
  float mdist = exp(-length(np - uMouse * aspect) * 3.0) * 0.35;
  float radius = clamp(0.12 + 0.36 * wave + mdist, 0.08, 0.48);
  float dotMask = 1.0 - smoothstep(radius - 0.06, radius + 0.04, length(f));
  vec3 ink = mix(uC1, uC2, smoothstep(0.25, 0.85, wave));
  ink = mix(ink, uC3, smoothstep(0.78, 1.0, wave + mdist));
  vec3 col = mix(uC0, ink, dotMask);
  fragColor = vec4(applyGrain(col, vUv), 1.0);
}`,
  'voronoi-caustics': `
void main() {
  vec2 aspect = vec2(uRes.x / max(uRes.y, 1.0), 1.0);
  vec2 p = vUv * aspect * 4.2 * uScale + (uMouse - 0.5) * 0.25;
  vec2 ip = floor(p), fp = fract(p);
  float d1 = 8.0, d2 = 8.0;
  float t = uTime * 0.55;
  for (int y = -1; y <= 1; y++) {
    for (int x = -1; x <= 1; x++) {
      vec2 g = vec2(float(x), float(y));
      vec2 o = hash22(ip + g);
      o = 0.5 + 0.42 * sin(t + 6.2831 * o);
      float d = length(g + o - fp);
      if (d < d1) { d2 = d1; d1 = d; } else if (d < d2) { d2 = d; }
    }
  }
  float ridge = smoothstep(0.24, 0.0, d2 - d1);
  vec3 col = mix(uC0, uC1, smoothstep(0.8, 0.05, d1));
  col = mix(col, uC2, ridge * 0.85);
  col += uC3 * pow(ridge, 3.0) * 0.7;
  fragColor = vec4(applyGrain(col, vUv), 1.0);
}`,
  'dither-matrix': `
float bayer4(vec2 p) {
  ivec2 q = ivec2(mod(p, 4.0));
  int idx = q.y * 4 + q.x;
  float m[16] = float[16](
    0.0, 8.0, 2.0, 10.0,
    12.0, 4.0, 14.0, 6.0,
    3.0, 11.0, 1.0, 9.0,
    15.0, 7.0, 13.0, 5.0
  );
  return (m[idx] + 0.5) / 16.0;
}
void main() {
  vec2 aspect = vec2(uRes.x / max(uRes.y, 1.0), 1.0);
  vec2 p = (vUv - 0.5) * aspect * 2.0 * uScale;
  float t = uTime * 0.35;
  float field = 0.5 + 0.32 * sin(p.x * 2.4 + t) * cos(p.y * 2.1 - t * 0.7) + 0.24 * fbm(p * 1.8 + t * 0.25);
  float px = max(2.0, floor(min(uRes.x, uRes.y) / 220.0));
  float threshold = bayer4(floor(gl_FragCoord.xy / px));
  float levels = 3.0;
  float q = floor(clamp(field, 0.0, 0.999) * levels + threshold) / levels;
  fragColor = vec4(palette4(q), 1.0);
}`,
  'paper-canyon': `
void main() {
  vec2 aspect = vec2(uRes.x / max(uRes.y, 1.0), 1.0);
  vec2 p = vUv * aspect * 2.2 * uScale;
  float t = uTime * 0.18;
  float h = vUv.y + 0.22 * sin(p.x * 1.6 + t) + 0.14 * fbm(vec2(p.x * 1.5 - t * 0.5, vUv.y * 1.4));
  float bands = 6.0;
  float bh = h * bands;
  float layer = floor(bh);
  float frac = fract(bh);
  float shadow = smoothstep(0.0, 0.22, frac);
  float edgeHi = smoothstep(0.92, 1.0, frac) * 0.12;
  vec3 col = palette4(clamp(layer / bands, 0.0, 1.0));
  col *= 0.72 + 0.28 * shadow;
  col += edgeHi;
  fragColor = vec4(applyGrain(col, vUv), 1.0);
}`,
  'nebula-smoke': `
void main() {
  vec2 aspect = vec2(uRes.x / max(uRes.y, 1.0), 1.0);
  vec2 p = (vUv - 0.5) * aspect * 2.4 * uScale;
  float t = uTime * 0.22;
  float f1 = fbm(p + vec2(t * 0.4, -t * 0.25));
  float f2 = fbm(p * 1.8 + vec2(f1 * 1.6, -f1 * 1.1) + t * 0.18);
  float smoke = smoothstep(0.22, 0.85, f2);
  vec3 col = mix(uC0, uC1, smoothstep(0.1, 0.65, f1));
  col = mix(col, uC2, smoke * 0.9);
  col += uC3 * pow(smoke, 3.2) * 0.55;
  vec2 sg = floor(vUv * aspect * 90.0);
  float star = step(0.994, hash21(sg)) * (0.5 + 0.5 * sin(uTime * 2.0 + hash21(sg + 7.1) * 6.28));
  col += uC3 * star * (1.0 - smoke * 0.6) * 0.8;
  fragColor = vec4(applyGrain(col, vUv), 1.0);
}`,
  'iso-swell': `
void main() {
  vec2 aspect = vec2(uRes.x / max(uRes.y, 1.0), 1.0);
  vec2 p = vUv * aspect * 10.0 * uScale;
  vec2 iso = vec2(p.x + p.y * 0.58, p.y * 1.15 - p.x * 0.58);
  vec2 id = floor(iso);
  vec2 f = fract(iso);
  float t = uTime * 0.85;
  float swell = 0.5 + 0.5 * sin(id.x * 0.45 + id.y * 0.35 - t);
  float top = step(f.x + f.y, 1.0);
  float side = step(f.x, f.y);
  vec3 base = mix(uC0, uC2, swell);
  vec3 col = top > 0.5 ? mix(base, uC3, 0.35 * swell) : (side > 0.5 ? base * 0.72 : mix(uC0, uC1, 0.6 + 0.3 * swell));
  float seam = smoothstep(0.0, 0.06, min(min(f.x, 1.0 - f.x), min(f.y, 1.0 - f.y)));
  col *= 0.86 + 0.14 * seam;
  fragColor = vec4(applyGrain(col, vUv), 1.0);
}`,
  'silk-warp': `
void main() {
  vec2 aspect = vec2(uRes.x / max(uRes.y, 1.0), 1.0);
  vec2 p = (vUv - 0.5) * aspect * 2.4 * uScale;
  float t = uTime * 0.3;
  for (int i = 0; i < 3; i++) {
    float fi = float(i + 1);
    p += vec2(sin(p.y * 1.8 * fi + t), cos(p.x * 1.6 * fi - t * 0.8)) * (0.28 / fi);
  }
  float sheen = 0.5 + 0.5 * sin(p.x * 3.2 + p.y * 2.4);
  vec3 col = palette4(smoothstep(0.05, 0.95, sheen));
  col += uC3 * pow(sheen, 6.0) * 0.35;
  fragColor = vec4(applyGrain(col, vUv), 1.0);
}`,
  'phosphor-grid': `
void main() {
  vec2 aspect = vec2(uRes.x / max(uRes.y, 1.0), 1.0);
  vec2 uv = vUv * aspect;
  float t = uTime * 0.5;
  vec2 g = fract(uv * 16.0 * uScale);
  float line = smoothstep(0.07, 0.0, min(g.x, g.y));
  float scan = 0.88 + 0.12 * sin(vUv.y * uRes.y * 0.75);
  float pulse = 0.5 + 0.5 * sin(length(uv - aspect * 0.5) * 6.0 - t * 2.2);
  float glow = exp(-length(uv - uMouse * aspect) * 2.8) * 0.6;
  vec3 col = mix(uC0, uC1, 0.25 + 0.45 * pulse);
  col += uC2 * line * (0.35 + 0.55 * pulse + glow);
  col += uC3 * pow(max(0.0, pulse * line), 2.0) * 0.45;
  col *= scan;
  fragColor = vec4(applyGrain(col, vUv), 1.0);
}`,
};

function compile(gl, type, src) {
  const sh = gl.createShader(type);
  gl.shaderSource(sh, src);
  gl.compileShader(sh);
  if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
    const info = gl.getShaderInfoLog(sh) || 'shader compile error';
    gl.deleteShader(sh);
    throw new Error(info);
  }
  return sh;
}

export function createShaderBg(canvas, opts = {}) {
  if (!canvas || typeof canvas.getContext !== 'function') return null;
  const presetId = opts.preset && FRAG_BODIES[opts.preset] ? opts.preset : 'aurora';
  const preset = SHADER_PRESETS[presetId];
  const gl = canvas.getContext('webgl2', { alpha: false, antialias: false, depth: false, stencil: false, powerPreference: 'low-power' });
  if (!gl) return null;

  const still = reducedMotion();
  const cfg = {
    preset: presetId,
    colors: (opts.colors || preset.defaults.colors).slice(0, 4),
    speed: opts.speed ?? preset.defaults.speed,
    scale: opts.scale ?? preset.defaults.scale,
    grain: opts.grain ?? preset.defaults.grain,
    stillTime: opts.stillTime ?? 6.5,
    dprCap: opts.dprCap ?? (matchMedia('(pointer: coarse)').matches ? 1 : 1.5),
  };

  let program = null, buf = null, uniforms = {};
  const initProgram = (id) => {
    const body = FRAG_BODIES[id] || FRAG_BODIES.aurora;
    const vs = compile(gl, gl.VERTEX_SHADER, VERT_SRC);
    const fs = compile(gl, gl.FRAGMENT_SHADER, FRAG_COMMON + body);
    const p = gl.createProgram();
    gl.attachShader(p, vs); gl.attachShader(p, fs); gl.linkProgram(p);
    gl.deleteShader(vs); gl.deleteShader(fs);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p) || 'link error');
    if (program) gl.deleteProgram(program);
    program = p;
    gl.useProgram(program);
    if (!buf) {
      buf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    }
    const loc = gl.getAttribLocation(program, 'aPos');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    uniforms = Object.fromEntries(['uTime', 'uRes', 'uMouse', 'uScale', 'uGrain', 'uC0', 'uC1', 'uC2', 'uC3']
      .map((n) => [n, gl.getUniformLocation(program, n)]));
  };

  try { initProgram(cfg.preset); } catch (err) { console.warn('shader-bg:', err); return null; }

  const mouse = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 };
  let raf = 0, last = 0, elapsed = 0, visible = true, tabHidden = document.hidden, dead = false;
  const size = { w: 1, h: 1 };

  const resize = () => {
    const r = canvas.getBoundingClientRect();
    const dpr = Math.min(devicePixelRatio || 1, cfg.dprCap);
    size.w = Math.max(1, Math.round(r.width * dpr));
    size.h = Math.max(1, Math.round(r.height * dpr));
    if (canvas.width !== size.w || canvas.height !== size.h) { canvas.width = size.w; canvas.height = size.h; }
    gl.viewport(0, 0, size.w, size.h);
  };

  const render = (t) => {
    if (dead || gl.isContextLost()) return;
    const c = [0, 1, 2, 3].map((i) => parseHexColor(cfg.colors[i] || preset.defaults.colors[i]));
    gl.useProgram(program);
    gl.uniform1f(uniforms.uTime, still ? cfg.stillTime : t * cfg.speed);
    gl.uniform2f(uniforms.uRes, size.w, size.h);
    gl.uniform2f(uniforms.uMouse, mouse.x, mouse.y);
    gl.uniform1f(uniforms.uScale, cfg.scale);
    gl.uniform1f(uniforms.uGrain, cfg.grain);
    gl.uniform3fv(uniforms.uC0, c[0]); gl.uniform3fv(uniforms.uC1, c[1]);
    gl.uniform3fv(uniforms.uC2, c[2]); gl.uniform3fv(uniforms.uC3, c[3]);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  };

  const tick = (now) => {
    raf = 0;
    if (dead || still || !visible || tabHidden) return;
    const dt = last ? Math.min(0.05, (now - last) / 1000) : 0.016;
    last = now; elapsed += dt;
    mouse.x += (mouse.tx - mouse.x) * Math.min(1, dt * 6);
    mouse.y += (mouse.ty - mouse.y) * Math.min(1, dt * 6);
    render(elapsed);
    raf = requestAnimationFrame(tick);
  };

  const kick = () => { if (!dead && !still && visible && !tabHidden && !raf) { last = 0; raf = requestAnimationFrame(tick); } };
  const stop = () => { if (raf) { cancelAnimationFrame(raf); raf = 0; } };

  const onMove = (e) => {
    const r = canvas.getBoundingClientRect();
    if (!r.width || !r.height) return;
    mouse.tx = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width));
    mouse.ty = Math.max(0, Math.min(1, 1 - (e.clientY - r.top) / r.height));
  };
  const onVis = () => { tabHidden = document.hidden; tabHidden ? stop() : kick(); };
  const onLost = (e) => { e.preventDefault(); stop(); };
  const onRestored = () => { try { buf = null; initProgram(cfg.preset); resize(); render(elapsed); kick(); } catch { /* stay on fallback */ } };

  const ro = typeof ResizeObserver === 'function' ? new ResizeObserver(() => { resize(); render(elapsed); }) : null;
  if (ro) ro.observe(canvas);
  const io = typeof IntersectionObserver === 'function' ? new IntersectionObserver((entries) => {
    const v = entries.some((e) => e.isIntersecting);
    visible = v; v ? kick() : stop();
  }, { rootMargin: '80px' }) : null;
  if (io) io.observe(canvas);
  if (!still && matchMedia('(pointer: fine)').matches) addEventListener('pointermove', onMove, { passive: true });
  document.addEventListener('visibilitychange', onVis);
  canvas.addEventListener('webglcontextlost', onLost);
  canvas.addEventListener('webglcontextrestored', onRestored);

  resize();
  render(elapsed);
  if (!still) kick();

  return {
    still,
    get preset() { return cfg.preset; },
    setPreset(id, nextColors) {
      if (!FRAG_BODIES[id]) return false;
      cfg.preset = id;
      if (nextColors) cfg.colors = nextColors.slice(0, 4);
      else cfg.colors = SHADER_PRESETS[id].defaults.colors.slice();
      initProgram(id);
      render(elapsed);
      return true;
    },
    update(patch = {}) {
      if (patch.colors) cfg.colors = patch.colors.slice(0, 4);
      if (patch.speed != null) cfg.speed = Number(patch.speed);
      if (patch.scale != null) cfg.scale = Number(patch.scale);
      if (patch.grain != null) cfg.grain = Number(patch.grain);
      render(elapsed);
    },
    destroy() {
      dead = true; stop(); ro?.disconnect(); io?.disconnect();
      removeEventListener('pointermove', onMove);
      document.removeEventListener('visibilitychange', onVis);
      canvas.removeEventListener('webglcontextlost', onLost);
      canvas.removeEventListener('webglcontextrestored', onRestored);
      if (program) gl.deleteProgram(program);
      if (buf) gl.deleteBuffer(buf);
    },
  };
}
