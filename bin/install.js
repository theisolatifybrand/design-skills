#!/usr/bin/env node
'use strict';

/**
 * Isolatify Design Skills — installer.
 * Copies the bundled skills into the folders that coding agents read.
 * No dependencies.
 */

const fs = require('fs');
const path = require('path');
const os = require('os');

const PKG = require('../package.json');
const SRC = path.join(__dirname, '..', 'skills');

const C = {
  reset: '\x1b[0m',
  dim: '\x1b[2m',
  bold: '\x1b[1m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  red: '\x1b[31m',
  cyan: '\x1b[36m'
};
const paint = (c, s) => (process.stdout.isTTY ? c + s + C.reset : s);

/**
 * Every agent that reads SKILL.md folders, with the path it reads.
 * `core: true` targets are installed when no target is given.
 * Paths are relative to the home folder (global) or the project (project).
 */
const TARGETS = {
  claude: { label: 'Claude Code', global: '.claude/skills', project: '.claude/skills', core: true },
  agents: {
    label: 'Codex, Cursor, Copilot, Gemini (.agents)',
    global: '.agents/skills',
    project: '.agents/skills',
    core: true
  },
  cursor: { label: 'Cursor', global: '.cursor/skills', project: '.cursor/skills', core: true },
  opencode: {
    label: 'OpenCode',
    global: '.config/opencode/skills',
    project: '.opencode/skills',
    core: true
  },
  gemini: { label: 'Gemini CLI', global: '.gemini/skills', project: '.gemini/skills', core: true },
  antigravity: {
    label: 'Google Antigravity',
    global: '.gemini/config/skills',
    project: '.agent/skills',
    core: true
  },
  copilot: {
    label: 'GitHub Copilot',
    global: '.copilot/skills',
    project: '.github/skills',
    core: true
  },
  windsurf: {
    label: 'Windsurf / Devin',
    global: '.config/devin/skills',
    project: '.devin/skills',
    core: true
  },
  codex: { label: 'Codex CLI (legacy path)', global: '.codex/skills', project: '.codex/skills' },
  kiro: { label: 'Kiro', global: '.kiro/skills', project: '.kiro/skills' },
  trae: { label: 'Trae', global: '.trae/skills', project: '.trae/skills' },
  'trae-cn': { label: 'Trae China', global: '.trae-cn/skills', project: '.trae-cn/skills' },
  qoder: { label: 'Qoder', global: '.qoder/skills', project: '.qoder/skills' },
  rovodev: { label: 'Rovo Dev', global: '.rovodev/skills', project: '.rovodev/skills' },
  vibe: { label: 'Mistral Vibe', global: '.vibe/skills', project: '.vibe/skills' },
  pi: { label: 'Pi', global: '.pi/skills', project: '.pi/skills' },
  hermes: { label: 'Hermes Agent', global: '.hermes/skills', project: '.hermes/skills' },
  grok: { label: 'Grok Build', global: '.grok/skills', project: '.grok/skills' },
  dsh: { label: 'DeepSeek Harness', global: '.dsh/skills', project: '.dsh/skills' },
  muse: { label: 'Muse', global: 'workspace/custom-skills', project: 'workspace/custom-skills' }
};

const ALIASES = {
  '--claude': 'claude',
  '--codex': 'codex',
  '--agents': 'agents',
  '--cursor': 'cursor',
  '--gemini': 'gemini',
  '--antigravity': 'antigravity',
  '--agy': 'antigravity',
  '--opencode': 'opencode',
  '--copilot': 'copilot',
  '--windsurf': 'windsurf',
  '--devin': 'windsurf',
  '--muse': 'muse',
  '--kiro': 'kiro',
  '--trae': 'trae',
  '--vibe': 'vibe',
  '--pi': 'pi',
  '--hermes': 'hermes',
  '--grok': 'grok',
  '--qoder': 'qoder',
  '--rovodev': 'rovodev'
};

function parseArgs(argv) {
  const opts = {
    scope: 'global',
    targets: [],
    dryRun: false,
    force: false,
    list: false,
    help: false,
    uninstall: false,
    dest: null,
    dir: null
  };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--global' || a === '-g') opts.scope = 'global';
    else if (a === '--project' || a === '-p') opts.scope = 'project';
    else if (a === '--all') opts.targets = Object.keys(TARGETS);
    else if (ALIASES[a]) opts.targets.push(ALIASES[a]);
    else if (a === '--targets') {
      const v = argv[++i] || '';
      opts.targets.push(...v.split(',').map((s) => s.trim()).filter(Boolean));
    } else if (a === '--dry-run' || a === '-n') opts.dryRun = true;
    else if (a === '--force' || a === '-f') opts.force = true;
    else if (a === '--list' || a === '-l') opts.list = true;
    else if (a === '--uninstall') opts.uninstall = true;
    else if (a === '--dest') opts.dest = argv[++i];
    else if (a === '--dir') opts.dir = argv[++i];
    else if (a === '--help' || a === '-h') opts.help = true;
    else if (a.startsWith('-')) {
      console.error(paint(C.red, 'Unknown option: ' + a));
      opts.help = true;
    }
  }
  if (!opts.targets.length) {
    opts.targets = Object.keys(TARGETS).filter((k) => TARGETS[k].core);
  }
  const unknown = opts.targets.filter((t) => !TARGETS[t]);
  if (unknown.length) {
    console.error(paint(C.red, 'Unknown target: ' + unknown.join(', ')));
    console.error(paint(C.dim, 'Known: ' + Object.keys(TARGETS).join(', ')));
    opts.help = true;
  }
  return opts;
}

function help() {
  console.log(`
${paint(C.bold, 'Isolatify Design Skills')} ${paint(C.dim, 'v' + PKG.version)}

Design skills that make an AI agent build distinctive, high-craft websites
instead of AI slop. One folder format, every agent that reads SKILL.md.

${paint(C.bold, 'Usage')}
  npx isolatify-design-skills [options]

${paint(C.bold, 'Options')}
  -g, --global        Install for every project (default)
  -p, --project       Install into the current folder
      --all           Target every agent in the table below
      --targets a,b   Target named agents (claude,codex,cursor,...)
      --claude --codex --cursor --gemini --antigravity --opencode
      --copilot --windsurf --muse --kiro --trae --vibe --pi --hermes
      --grok --qoder --rovodev
  -n, --dry-run       Show what would be written, change nothing
  -f, --force         Overwrite skills that already exist
  -l, --list          List the bundled skills and targets
      --uninstall     Remove the bundled skills from the targets
      --dest <dir>    Use <dir> as the base instead of home / cwd
      --dir <path>    Install the skill folders straight into <path>
  -h, --help          Show this help

${paint(C.bold, 'Default targets')} (8 folders, covers most agents)
  Claude Code            ~/.claude/skills
  Codex, Cursor, Copilot, Gemini, Antigravity
                         ~/.agents/skills
  Cursor                 ~/.cursor/skills
  OpenCode               ~/.config/opencode/skills
  Gemini CLI             ~/.gemini/skills
  Google Antigravity     ~/.gemini/config/skills
  GitHub Copilot         ~/.copilot/skills
  Windsurf / Devin       ~/.config/devin/skills

${paint(C.bold, 'More targets')}
  --all                  adds Kiro, Trae, Trae China, Qoder, Rovo Dev,
                         Mistral Vibe, Pi, Hermes, Grok Build,
                         DeepSeek Harness, Muse and the legacy Codex path

${paint(C.bold, 'Examples')}
  npx isolatify-design-skills
  npx isolatify-design-skills --project
  npx isolatify-design-skills --all
  npx isolatify-design-skills --targets claude,codex --force
  npx isolatify-design-skills --dir ./design-skills
  npx isolatify-design-skills --list
`);
}

function readFrontmatter(file) {
  const text = fs.readFileSync(file, 'utf8');
  const m = text.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  const out = {};
  if (!m) return out;
  let key = null;
  for (const line of m[1].split(/\r?\n/)) {
    const kv = line.match(/^([A-Za-z0-9_-]+):\s*(.*)$/);
    if (kv) {
      key = kv[1];
      out[key] = kv[2].replace(/^["']|["']$/g, '');
    } else if (key && /^\s+/.test(line)) {
      out[key] = (out[key] ? out[key] + ' ' : '') + line.trim();
    }
  }
  return out;
}

function bundledSkills() {
  if (!fs.existsSync(SRC)) return [];
  return fs
    .readdirSync(SRC, { withFileTypes: true })
    .filter((d) => d.isDirectory() && fs.existsSync(path.join(SRC, d.name, 'SKILL.md')))
    .map((d) => {
      const dir = path.join(SRC, d.name);
      const fm = readFrontmatter(path.join(dir, 'SKILL.md'));
      return { id: d.name, dir, description: fm.description || '' };
    });
}

function wrap(text, width, indent) {
  const words = text.split(/\s+/);
  const lines = [];
  let line = '';
  for (const w of words) {
    if ((line + ' ' + w).trim().length > width) {
      lines.push(indent + line.trim());
      line = w;
    } else line += ' ' + w;
  }
  if (line.trim()) lines.push(indent + line.trim());
  return lines.join('\n');
}

function listAll() {
  console.log('\n' + paint(C.bold, 'Bundled skills') + '\n');
  for (const s of bundledSkills()) {
    console.log('  ' + paint(C.cyan, s.id));
    console.log(paint(C.dim, wrap(s.description, 72, '    ')));
    console.log('');
  }
  console.log(paint(C.bold, 'Targets') + '\n');
  for (const [key, t] of Object.entries(TARGETS)) {
    const mark = t.core ? paint(C.green, 'core ') : paint(C.dim, 'more ');
    console.log('  ' + mark + paint(C.cyan, key.padEnd(12)) + paint(C.dim, t.global));
  }
  console.log('');
  console.log(paint(C.dim, '  Install with: npx isolatify-design-skills --all\n'));
}

function copyDir(from, to) {
  fs.mkdirSync(to, { recursive: true });
  for (const entry of fs.readdirSync(from, { withFileTypes: true })) {
    const a = path.join(from, entry.name);
    const b = path.join(to, entry.name);
    if (entry.isDirectory()) copyDir(a, b);
    else fs.copyFileSync(a, b);
  }
}

function removeDir(dir) {
  if (fs.existsSync(dir)) fs.rmSync(dir, { recursive: true, force: true });
}

function main() {
  const opts = parseArgs(process.argv.slice(2));
  if (opts.help) return help();
  if (opts.list) return listAll();

  const skills = bundledSkills();
  if (!skills.length) {
    console.error(paint(C.red, 'No skills found in ' + SRC));
    process.exit(1);
  }

  const base = opts.dest
    ? path.resolve(opts.dest)
    : opts.scope === 'project'
      ? process.cwd()
      : os.homedir();

  const where = opts.dir ? path.resolve(opts.dir) : base;
  const scopeLabel = opts.dir ? 'custom folder' : opts.scope;
  console.log('');
  console.log(
    paint(C.bold, 'Isolatify Design Skills') +
      paint(C.dim, '  v' + PKG.version + '  ·  ' + scopeLabel + '  ·  ' + where)
  );
  console.log('');

  let written = 0;
  let skipped = 0;

  const place = (s, root) => {
    const dest = path.join(root, s.id);
    const exists = fs.existsSync(dest);
    if (opts.uninstall) {
      if (exists) {
        if (!opts.dryRun) removeDir(dest);
        console.log('  ' + paint(C.yellow, 'removed ') + s.id);
      }
      return;
    }
    if (exists && !opts.force) {
      skipped++;
      console.log('  ' + paint(C.yellow, 'skip    ') + s.id + paint(C.dim, '  (exists, use --force)'));
      return;
    }
    if (!opts.dryRun) {
      removeDir(dest);
      copyDir(s.dir, dest);
    }
    written++;
    console.log('  ' + paint(C.green, exists ? 'replace ' : 'install ') + s.id);
  };

  if (opts.dir) {
    const root = path.resolve(opts.dir);
    console.log(paint(C.bold, 'Custom folder') + paint(C.dim, '  →  ' + root));
    for (const s of skills) place(s, root);
    console.log('');
  } else {
    // One physical folder can serve several agents. Write it once.
    const roots = new Map();
    for (const key of opts.targets) {
      const t = TARGETS[key];
      if (!t) continue;
      const rel = t[opts.scope];
      if (!rel) continue;
      const abs = path.join(base, rel);
      const id = path.resolve(abs);
      if (!roots.has(id)) roots.set(id, { abs, labels: [] });
      roots.get(id).labels.push(t.label);
    }

    for (const { abs, labels } of roots.values()) {
      console.log(
        paint(C.bold, labels.join(' · ')) + '\n' + paint(C.dim, '  →  ' + abs)
      );
      for (const s of skills) place(s, abs);
      console.log('');
    }
  }

  if (opts.dryRun) {
    console.log(paint(C.yellow, 'Dry run — nothing was written.') + '\n');
  } else if (opts.uninstall) {
    console.log(paint(C.green, 'Done.') + ' Skills removed.\n');
  } else {
    console.log(
      paint(C.green, 'Done.') + ' ' + written + ' installed, ' + skipped + ' skipped.\n'
    );
    console.log(paint(C.dim, 'Restart the agent, then ask:'));
    console.log(paint(C.dim, '  "Build me a finance website using the Isolatify Design Skill."\n'));
  }
}

main();
