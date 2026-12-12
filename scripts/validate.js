#!/usr/bin/env node
'use strict';

/**
 * Validate the bundled skills: frontmatter, naming, links, placeholders.
 * Reference links are checked in every markdown file, so a cross-skill link
 * (`../../isolatify-design/references/craft-floor.md`) breaks the build too.
 */

const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const SKILLS = path.join(ROOT, 'skills');
const errors = [];
const warnings = [];

function frontmatter(text) {
  const m = text.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!m) return null;
  const out = {};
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

/** Every markdown file under a skill folder, SKILL.md and references alike. */
function markdownFiles(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const abs = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...markdownFiles(abs));
    else if (entry.name.endsWith('.md')) out.push(abs);
  }
  return out;
}

const dirs = fs
  .readdirSync(SKILLS, { withFileTypes: true })
  .filter((d) => d.isDirectory())
  .map((d) => d.name);

if (!dirs.length) errors.push('no skills found');

for (const id of dirs) {
  const file = path.join(SKILLS, id, 'SKILL.md');
  if (!fs.existsSync(file)) {
    errors.push(id + ': missing SKILL.md');
    continue;
  }
  const text = fs.readFileSync(file, 'utf8');
  const fm = frontmatter(text);
  if (!fm) {
    errors.push(id + ': missing frontmatter');
    continue;
  }
  if (fm.name !== id) errors.push(id + ': frontmatter name "' + fm.name + '" must equal folder name');
  if (!fm.description) errors.push(id + ': missing description');
  else if (fm.description.length > 1024) errors.push(id + ': description is ' + fm.description.length + ' chars (max 1024)');
  if (text.length < 800) warnings.push(id + ': short skill body (' + text.length + ' chars)');

  for (const bad of ['TODO', 'FIXME', 'lorem ipsum dolor', 'your brand name']) {
    if (text.toLowerCase().includes(bad.toLowerCase())) {
      warnings.push(id + ': contains "' + bad + '" (check it is intentional)');
    }
  }
}

/*
 * Reference links, resolved from the file that holds them — not from the skill
 * folder. Both shapes are checked:
 *   references/craft-floor.md                        (same skill)
 *   ../../isolatify-design/references/craft-floor.md (another skill)
 * A link that climbs out of skills/ is an error: the pack ships as one folder.
 */
for (const id of dirs) {
  const dir = path.join(SKILLS, id);
  if (!fs.existsSync(dir)) continue;
  for (const file of markdownFiles(dir)) {
    const body = fs.readFileSync(file, 'utf8');
    const links = [...body.matchAll(/`([^`\n]*references\/[a-z0-9-]+\.md)`/g)].map((m) => m[1]);
    for (const link of new Set(links)) {
      const shown = path.relative(ROOT, file);
      // A link resolves from the file that holds it, or from the skill root:
      // `references/x.md` in a reference file means the same skill's folder.
      const candidates = [
        path.resolve(path.dirname(file), link),
        path.resolve(dir, link),
        path.resolve(ROOT, link)
      ];
      const target = candidates.find((p) => fs.existsSync(p));
      if (!target) {
        errors.push(id + ': broken reference ' + link + ' in ' + shown);
      } else if (!target.startsWith(SKILLS + path.sep)) {
        errors.push(id + ': reference ' + link + ' in ' + shown + ' points outside skills/');
      }
    }
  }
}

console.log('Skills: ' + dirs.length + ' (' + dirs.join(', ') + ')');
for (const w of warnings) console.log('warn  ' + w);
for (const e of errors) console.log('error ' + e);
if (errors.length) {
  console.log('\nValidation failed.');
  process.exit(1);
}
console.log('Validation passed.');
