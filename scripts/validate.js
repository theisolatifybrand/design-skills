#!/usr/bin/env node
'use strict';

/** Validate the bundled skills: frontmatter, naming, links, placeholders. */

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

  const refs = [...text.matchAll(/`?(references\/[a-z0-9-]+\.md)`?/g)].map((m) => m[1]);
  for (const ref of new Set(refs)) {
    if (!fs.existsSync(path.join(SKILLS, id, ref))) errors.push(id + ': broken reference ' + ref);
  }

  for (const bad of ['TODO', 'FIXME', 'lorem ipsum dolor', 'your brand name']) {
    if (text.toLowerCase().includes(bad.toLowerCase())) {
      warnings.push(id + ': contains "' + bad + '" (check it is intentional)');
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
