#!/usr/bin/env node
// @qualixar/brief2motion CLI: install the brief2motion skill into coding-agent harnesses
// (Claude Code, Codex, Cursor, Windsurf, Antigravity, Hermes, Qoder) or run bundled scripts directly.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const PKG_ROOT = path.resolve(HERE, '..');
const SKILL_SRC = path.join(PKG_ROOT, 'skills', 'brief2motion');
const PKG = JSON.parse(fs.readFileSync(path.join(PKG_ROOT, 'package.json'), 'utf8'));
const HOME = os.homedir();

const HARNESSES = [
  { id: 'claude', flag: '--claude', label: 'Claude Code', probe: path.join(HOME, '.claude'), dest: path.join(HOME, '.claude', 'skills', 'brief2motion') },
  { id: 'codex', flag: '--codex', label: 'Codex', probe: path.join(HOME, '.codex'), dest: path.join(HOME, '.codex', 'skills', 'brief2motion') },
  { id: 'cursor', flag: '--cursor', label: 'Cursor', probe: path.join(HOME, '.cursor'), dest: path.join(HOME, '.cursor', 'skills', 'brief2motion') },
  { id: 'windsurf', flag: '--windsurf', label: 'Windsurf', probe: path.join(HOME, '.codeium', 'windsurf'), dest: path.join(HOME, '.codeium', 'windsurf', 'skills', 'brief2motion') },
  { id: 'antigravity', flag: '--antigravity', label: 'Antigravity', probe: path.join(HOME, '.gemini'), dest: path.join(HOME, '.gemini', 'config', 'skills', 'brief2motion') },
  { id: 'hermes', flag: '--hermes', label: 'Hermes', probe: path.join(HOME, '.hermes'), dest: path.join(HOME, '.hermes', 'skills', 'brief2motion') },
  { id: 'qoder', flag: '--qoder', label: 'Qoder', probe: path.join(HOME, '.qoder'), dest: path.join(HOME, '.qoder', 'skills', 'brief2motion') },
  { id: 'agents', flag: '--agents', label: 'Agent Skills (~/.agents)', probe: path.join(HOME, '.agents'), dest: path.join(HOME, '.agents', 'skills', 'brief2motion') },
];

function usage() {
  console.log(`@qualixar/brief2motion v${PKG.version}
Studio-grade website motion, 12 WebGL2 shaders, React/Next.js parity, and real-Chrome checks.

Usage:
  npx @qualixar/brief2motion [install] [options]   Install the skill into detected AI harnesses
  npx @qualixar/brief2motion detect [dir]          Inspect a project's framework & motion stack
  npx @qualixar/brief2motion route <BRIEF.md>      Recommend stack, style, shaders, and UI blocks
  npx @qualixar/brief2motion font --list           List 10 curated self-hosted SIL OFL font pairs
  npx @qualixar/brief2motion check <dir | url>     Run real-Chrome FPS, layout, a11y & fallback QA
  npx @qualixar/brief2motion serve <site-dir>      Start a local localhost preview server
  npx @qualixar/brief2motion doctor                Check Node.js, Chrome, and optional tools

Install options:
  --all                 Install into every harness folder that exists on this machine (default)
  --claude --codex --cursor --windsurf --antigravity --hermes --qoder --agents
  --target <dir>        Copy the skill directly into a custom folder
  --dry-run             Show what would be installed without writing files
  -v, --version         Print version
  -h, --help            Show this help`);
}

function copyDirClean(src, dest) {
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.rmSync(dest, { recursive: true, force: true });
  fs.cpSync(src, dest, { recursive: true });
}

function runNodeScript(rel, scriptArgs) {
  const r = spawnSync(process.execPath, [path.join(SKILL_SRC, 'scripts', rel), ...scriptArgs], { stdio: 'inherit' });
  process.exit(r.status ?? 1);
}

function runInstall(args) {
  const dryRun = args.includes('--dry-run');
  const targetIdx = args.indexOf('--target');
  const customTarget = targetIdx >= 0 ? args[targetIdx + 1] : null;
  if (targetIdx >= 0 && !customTarget) {
    console.error('Error: --target requires a directory path.');
    process.exit(2);
  }

  let targets = [];
  if (customTarget) {
    targets = [{ label: 'Custom target', dest: path.resolve(customTarget) }];
  } else {
    const explicit = HARNESSES.filter((h) => args.includes(h.flag));
    if (explicit.length > 0) {
      targets = explicit;
    } else {
      targets = HARNESSES.filter((h) => fs.existsSync(h.probe));
      if (targets.length === 0) {
        targets = [HARNESSES.find((h) => h.id === 'agents')];
      }
    }
  }

  console.log(`\n@qualixar/brief2motion v${PKG.version}`);
  console.log(dryRun ? 'Dry run (no files written):' : 'Installing brief2motion skill:');
  for (const t of targets) {
    if (!dryRun) copyDirClean(SKILL_SRC, t.dest);
    console.log(`  ${dryRun ? '[dry-run]' : '✓'} ${t.label} -> ${t.dest}`);
  }
  console.log('\nNext steps:');
  console.log('  1. Restart or open a new session in your coding agent so it loads brief2motion 2.0.0.');
  console.log('  2. Check machine requirements: npx @qualixar/brief2motion doctor');
  console.log('  3. Want the sister video & anime skill too? Run: npx @qualixar/brief2mp4\n');
}

const argv = process.argv.slice(2);
const cmd = argv[0];

if (argv.includes('-v') || argv.includes('--version')) {
  console.log(PKG.version);
  process.exit(0);
}
if (argv.includes('-h') || argv.includes('--help')) {
  usage();
  process.exit(0);
}

if (!cmd || cmd === 'install' || cmd.startsWith('--')) {
  runInstall(cmd === 'install' ? argv.slice(1) : argv);
} else if (cmd === 'detect') {
  runNodeScript('detect_stack.mjs', argv.slice(1));
} else if (cmd === 'route') {
  runNodeScript('route.mjs', argv.slice(1));
} else if (cmd === 'font') {
  runNodeScript('fetch_font.mjs', argv.slice(1));
} else if (cmd === 'check') {
  runNodeScript('check_site.mjs', argv.slice(1));
} else if (cmd === 'serve') {
  runNodeScript('serve.mjs', argv.slice(1));
} else if (cmd === 'doctor') {
  if (process.platform === 'win32') {
    console.log(`Node.js: ${process.version}`);
    console.log('Chrome / Chromium: install via `winget install -e --id Google.Chrome` if not already installed.');
    console.log('Run `npx @qualixar/brief2motion check <site-dir>` to auto-cache playwright-core and verify Chrome.');
    process.exit(0);
  }
  const r = spawnSync('bash', [path.join(SKILL_SRC, 'scripts', 'doctor.sh')], { stdio: 'inherit' });
  process.exit(r.status ?? 1);
} else {
  console.error(`Unknown command: ${cmd}\n`);
  usage();
  process.exit(2);
}
