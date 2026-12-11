# Changelog

## 1.2.0 — 2026-12-11

- Install with `npx skills add theisolatifybrand/design-skills`. The skills CLI reads the repo from GitHub.
- The npm package is gone. The folder installer still runs from GitHub with `npx --yes github:theisolatifybrand/design-skills`.

## 1.1.0 — 2026-12-11

### The skill asks first

- New hard gate at the top of the main skill: the first message is the questions, not a
  plan and not code.
- Three rounds of four questions, one message per round, a default on every question:
  company, offer, action, audience, assets, references, anti-references, feel, colour,
  typeface, must-keep, scope, constraints, sign-off.
- New `references/discovery.md`: question script, question menu, branching, how to read
  references and assets, tone rules, a worked example.
- The Design Brief Card gains `ASSETS`, `INSPIRATION` and `BLENDED` lines.
- `isolatify-motion`, `isolatify-3d-stage` and `isolatify-critique` each ask two or three
  questions before they start.

### It blends the skills on your machine

- New `references/blend.md`: where to find other agent skills, how to scan them cheaply,
  what to take from each type, how to resolve conflicts, and how to record the blend.
- Three skills maximum. Rules, not styles. Paid tools need permission.

### Every agent

- The installer now writes to 20 agent folders, with a target table and deduplicated
  roots. Default is eight folders that cover most agents. `--all` covers everything.
- New targets: Codex, Gemini CLI, GitHub Copilot, Windsurf / Devin, Kiro, Trae,
  Trae China, Qoder, Rovo Dev, Mistral Vibe, Pi, Hermes Agent, Grok Build, DeepSeek
  Harness, Muse.
- New flags: `--targets a,b`, plus one flag per agent.
- `--list` now shows the targets and the skills.

### Distribution

- npm package: `isolatify-design-skills`, binary `isolatify`.
- Claude Code plugin: `.claude-plugin/marketplace.json` and `plugin.json`.
- Codex plugin: `.codex-plugin/plugin.json`.
- New README with the conversation, the agent table and the install paths.

## 1.0.0 — 2026-12-11

- First release. Four skills: `isolatify-design`, `isolatify-motion`,
  `isolatify-3d-stage`, `isolatify-critique`.
- Eleven reference files, a validator, an installer and a worked case study.
