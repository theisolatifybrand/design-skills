# Changelog

## Unreleased

- Added `isolatify-design/references/web-experiences.md` for route-specific page jobs, shared shells, interactive state contracts, URL behavior, third-party component-catalog evaluation, and proportionate browser verification.
- Updated `isolatify-design` to cover multi-route and interactive products without forcing a generic page template.
- Added Motion for React and Next.js App Router guidance to `isolatify-motion`, including small client boundaries, reduced motion, and valid state when transitions are interrupted.
- Added multi-route interaction coverage to `isolatify-critique` and public component-catalog evaluation guidance to `isolatify-system`.
- Expanded the Next.js website with Home, Docs, Guide, and Changelog routes; interactive skill search and task tabs; a responsive shared topbar; and direct GitHub links.
- Published the website at https://isolatify-skills.vercel.app and linked it from the repository README and package homepage.
- Adapted the guide's tab pattern from publicly available 21st.dev references. The 21st.dev MCP and keyed component installation were not available, so no MCP collaboration or component installation is claimed.
- Verification: `npm test` passed; the live website routes and assets returned HTTP 200, and the browser search filter worked with no console errors.

## 3.0.0 — 2026-12-12

A context-led redesign informed by research across twelve design-skill repositories.

- Rewrote `isolatify-design` around the request, codebase, assets, product context, and proportionate verification; removed mandatory interviews, fixed design dials, and universal art-direction prescriptions.
- Reframed the craft floor to distinguish cited WCAG criteria, project constraints, and flexible visual heuristics. Corrected overbroad claims about target sizes, non-text contrast, reduced motion, color, and physical lighting.
- Rewrote `isolatify-critique` to scope reviews to available evidence and distinguish requirement failures, project inconsistencies, usability issues, recommendations, and unverified claims.
- Updated discovery and skill-blending guidance to avoid redundant questioning, forced skill quotas, copied reference layouts, and unauthorized third-party tools.
- Updated the motion, 3D-stage, copy, and design-system entry workflows to inspect context first and clarify only consequential unknowns.
- Updated README and plugin/package metadata to match the new behavior; kept the installer and six-skill distribution intact.
- Verification: `npm test` (see release result after edits).

## 2.0.1 — 2026-12-12

Consistency fixes. No skill changed its method.

- `craft-floor.md`: the truncation row carried the wrong label. Truncation and the en-dash
  rule are now two rows.
- One spacing scale. `isolatify-system` now uses the floor's
  `4 8 12 16 24 32 48 64 96 128`.
- One motion clock. `isolatify-system` durations now match the floor — tooltip 125ms, popover
  200ms, modal 250ms, toast 400ms, drawer 500ms — and the default curve is
  `ease-out cubic-bezier(0.23,1,0.32,1)`. Stagger is 30–80ms, ≤300ms in product UI.
- Press scale: `isolatify-motion` no longer allows 0.95. The range is 0.96–0.98.
- Findings count: the table takes up to 15, ranked by reach. The rubric names the 3–5 that
  carry the grade, and `SKILL.md` and `rubric.md` now say the same thing.
- `case-helio.md`: the bottle exit uses `--ease-out`, and the third family is numerals and
  labels only, as the floor allows.
- `scripts/validate.js`: reference links are checked in every markdown file, cross-skill
  paths included, and a link that points outside `skills/` fails the build.
- New `skills.sh.json`, which groups the six skills on the skills.sh repo page.

## 2.0.0 — 2026-12-12

Version 2 studies twelve open skill packs — Emil Kowalski, Garden web-design-engineer,
AI Design Skills, Meng To, Jakub Krehel, Tastemaker, Designer Skills, UI/UX Pro Max,
Anthropic frontend-design, Material 3, Impeccable and Taste — and merges what each one
does better than the rest into this pack.

### Six skills

- `isolatify-design` — the spine, rewritten around a Design Read and five dials, four
  modes, a context ceiling and the canonical craft floor.
- `isolatify-motion` — rewritten. The seven-step motion gate comes first, with the
  frequency table, exact easing tokens, springs, choreography, gestures and the
  interruption failure table.
- `isolatify-3d-stage` — rewritten from the metal, wood, paper and cloth recipes, with the
  lens maths, the scroll tour, the DPR trap and the symptom-to-cause table.
- `isolatify-critique` — rewritten into four modes: screen review, change review, viewport
  sweep and accessibility audit, with severity, escalation triggers and the cheaper-fix
  ladder.
- `isolatify-system` — new. Tokens, component specs, icons, localisation and governance.
- `isolatify-copy` — new. Voice, microcopy, landing copy and the tell catalogue.

### New reference files

- `craft-floor.md` — one canonical number per concern, graded law / strong / heuristic.
  Every other file points here, so two files can no longer disagree.
- `patterns.md`, `states.md`, `accessibility.md`, `performance.md` in the design skill.
- `layout.md` replaces `composition.md`; `three-d.md` moves into `isolatify-3d-stage`.

### Behaviour

- The craft floor now has exact numbers for spacing, type, colour, shadow, radius,
  alignment, density, touch, motion and copy, and a fixed check order.
- Reviews report a scope and coverage table, cite a location per finding, mark what was
  not verified, and end in `Block` or `Approve`.
- Accessibility and reduced motion are graded as law, not preference.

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
