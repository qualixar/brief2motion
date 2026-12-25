/* Motion plan (Shader Atlas, brief2motion 2.0.0):
   - On load: live WebGL2 shader renders synchronously in the hero stage (aurora default, or ?preset=<id>); reduced motion holds one crisp frame.
   - On input: clicking any of the 12 tiles hot-swaps the GLSL program, resets defaults, updates code snippets, and sliders tune speed/scale/grain live.
*/
import { signal } from './kit/motion-core.js';
import { createShaderBg, SHADER_PRESETS } from './kit/shader-bg.js';

const params = new URLSearchParams(location.search);
const initial = SHADER_PRESETS[params.get('preset')] ? params.get('preset') : 'aurora';
const fallbackImg = document.querySelector('[data-fallback]');

const shader = createShaderBg(document.querySelector('.stage-bg canvas'), { preset: initial, stillTime: 5.5 });
if (shader) document.documentElement.classList.add('has-stage');

const activeName = document.querySelector('[data-active-name]');
const activeId = document.querySelector('[data-active-id]');
const activeMood = document.querySelector('[data-active-mood]');
const codeVanilla = document.querySelector('[data-code-vanilla]');
const codeReact = document.querySelector('[data-code-react]');
const tiles = [...document.querySelectorAll('[data-pick]')];
const ctrls = Object.fromEntries([...document.querySelectorAll('[data-ctrl]')].map((el) => [el.dataset.ctrl, el]));
const outs = Object.fromEntries([...document.querySelectorAll('[data-out]')].map((el) => [el.dataset.out, el]));

let currentId = initial;
function syncSnippet() {
  const s = Number(ctrls.speed.value), sc = Number(ctrls.scale.value), g = Number(ctrls.grain.value);
  outs.speed.textContent = s.toFixed(2);
  outs.scale.textContent = sc.toFixed(2);
  outs.grain.textContent = g.toFixed(2);
  if (codeVanilla) codeVanilla.textContent = `import { createShaderBg } from './kit/shader-bg.js';\ncreateShaderBg(canvas, { preset: '${currentId}', speed: ${s}, scale: ${sc}, grain: ${g} });`;
  if (codeReact) codeReact.textContent = `<ShaderBackdrop preset="${currentId}" speed={${s}} poster="/${currentId}.webp" />`;
}

function selectPreset(id) {
  const meta = SHADER_PRESETS[id];
  if (!meta) return;
  currentId = id;
  shader?.setPreset(id);
  if (fallbackImg) fallbackImg.src = `assets/${id}.webp`;
  if (activeName) activeName.textContent = meta.name;
  if (activeId) activeId.textContent = id;
  if (activeMood) activeMood.textContent = `${meta.mood[0].toUpperCase()}${meta.mood.slice(1)}.`;
  ctrls.speed.value = meta.defaults.speed;
  ctrls.scale.value = meta.defaults.scale;
  ctrls.grain.value = meta.defaults.grain;
  tiles.forEach((t) => t.setAttribute('aria-pressed', String(t.dataset.pick === id)));
  syncSnippet();
}

for (const tile of tiles) tile.addEventListener('click', () => selectPreset(tile.dataset.pick));
for (const [key, input] of Object.entries(ctrls)) {
  input.addEventListener('input', () => {
    shader?.update({ [key]: Number(input.value) });
    syncSnippet();
  });
}

selectPreset(initial);
signal(shader ? (shader.still ? 'reduced' : 'ready') : 'static');
