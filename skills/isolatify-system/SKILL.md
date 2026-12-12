---
name: isolatify-system
description: "Build, audit and extend a design system: tokens, components, icons, themes, localisation and governance. Use when the user asks for design tokens, a component library, theming, dark mode, 'make it consistent', 'our buttons are all different', 'set up our design system', 'document this component', an icon set, RTL or localisation, Figma variables, Storybook, a handoff, or a migration away from hardcoded values. Inventories what already exists before inventing anything, keeps one semantic tier between primitives and components, specifies behaviour and every state, and reports what changed, what was migrated and what was not verified."
license: MIT
compatibility: "Any agent that reads SKILL.md (Claude Code, Codex, Cursor, Windsurf, Antigravity, Copilot, Gemini CLI, Muse and more). No runtime dependency."
metadata:
  version: "2.0.1"
  author: "Isolatify"
  homepage: "https://github.com/theisolatifybrand/design-skills"
---

# Isolatify System

A design system is not a library of components. It is the set of decisions a team is no
longer allowed to make twice.

This skill builds and repairs that set: tokens with one naming grammar, components that
specify behaviour and every state, icons with one stroke logic, themes that repoint aliases
instead of editing components, text that survives translation, and the governance that keeps
all of it from drifting after the first sprint.

**The system serves the product.** A system that is beautiful and unused has failed. Start
from what the product already ships, not from a blank folder.

Read the craft floor of the design skill, its `craft-floor.md` reference, before you write a
single token. That file is the floor. This skill is the structure.

---

## 0. Ask first (hard gate)

**Do not invent a system before you inventory the one that exists.** Your first message is
the questions, or a short inventory proposal when the answer is already in the repo.

| Ask | Why it changes the answer |
|---|---|
| What exists today? Tokens, a Figma file, a component folder, a brand doc? | A system is extended, not replaced, unless the user says replace |
| Who owns it and who consumes it? | One product, five products, an agency handoff |
| What breaks most often? | The complaint names the first fix |
| Which platform? Web, React Native, both, email? | Token names stay, implementation does not |
| Is there a brand document or only screenshots? | Screenshots give values, not rules |
| What is the migration budget? | A piecemeal migration needs a different plan from a greenfield build |

Rules for the gate:

- Three or four questions in one message. Every question has a default, so the user can
  answer only what they care about.
- If the repo is available, read it first and ask only what the code cannot tell you.
  Announce what you found: "`tokens.css` has 41 colours and 12 radii; `Button` has no
  disabled state."
- If the user says "just build it", declare your assumptions in one line each, then build.
- Never rename or delete an existing token in the first pass. Add, alias, deprecate, migrate,
  remove — in that order, across separate changes.

---

## 1. The law

Ten rules. They are not suggestions. If one must break, say which and why.

1. **One seam.** Components reference the semantic tier only. Primitives exist for the
   semantic tier to point at. This single seam is what lets a theme change without touching
   a component.
2. **Names describe purpose, not appearance.** `color-text-secondary`, not `grey-500`.
   A name that says how it looks breaks the moment the look changes.
3. **One word per concept.** Text, background, border, accent. Never `fg` beside `text`,
   `primary` beside `brand`. Synonyms are findings.
4. **No raw values in components.** No hex, no `13px`, no `rgba(0,0,0,.1)`. A hardcoded
   value is a token that has not been named yet.
5. **A component without states is not a component.** Default, hover, focus-visible,
   active, disabled, loading, error, selected, read-only — the ones the code can reach.
6. **Specify behaviour, not appearance.** Anatomy, variants, props, states, interaction,
   edge cases, accessibility. A screenshot is not a spec.
7. **Delete unused tokens.** A ramp nobody uses is a decision nobody made.
8. **Theme by repointing aliases.** Dark mode is a role swap with re-measured contrast, not
   an inverted light ramp.
9. **The floor still applies.** Contrast, focus, targets, reduced motion and text size are
   laws here too, not per-component choices.
10. **Migrate in small changes.** One component, one screen or one token family per change,
    with a before and after you can look at.

---

## 2. The three tiers

| Tier | Holds | Example | Who may use it |
|---|---|---|---|
| **1 Primitive** | Raw values, by hue or scale | `--blue-600: oklch(0.52 0.16 258)`, `--space-4: 16px` | Only tier 2 |
| **2 Semantic** | Roles, by purpose | `--color-text-secondary`, `--space-inline-md`, `--radius-card` | Components, themes |
| **3 Component** | One-off internal values | `--button-bg`, `--button-radius` | That component only |

Naming grammar: `{category}-{property}-{concept}-{variant}-{state}`.

```
color-text-primary
color-surface-raised
color-border-focus
space-stack-lg
radius-control-sm
duration-normal
ease-standard
```

Components in code: `category/name/variant/state` — `button/solid/hover`. Props in camel
case, CSS in kebab case. Assets: `icon-[category]-[name]-[variant]`.

Full model, the Figma twin and the scale tables: `references/tokens.md`.

---

## 3. Order of work

Follow the order. Each step has a gate.

| Step | Do | Gate |
|---|---|---|
| 1 | **Inventory** every colour, size, radius, shadow, duration and component in the code and the design file | A counted list, before any change |
| 2 | **Name** the roles the product actually needs, in the product's words | Role inventory, no duplicates inside 0.02 ΔE |
| 3 | **Tier** the values: primitive, semantic, component | Nobody in a component holds a raw value |
| 4 | **Spec** the components that matter first, behaviour included | Eight-section spec per component |
| 5 | **Document** tokens, components and patterns in one place | A page a new hire can follow |
| 6 | **Migrate** one family or one component at a time | Before/after evidence, old path deprecated |

Sequence inside a build: tokens → themes → primitives (button, input, link) → layout →
composites (card, table, dialog) → patterns → docs.

Do not rebuild a whole application in one change, and do not migrate and redesign at the
same time. Refinement preserves; a redesign replaces.

---

## 4. Tokens

Tokenise, at minimum: colour (palette plus surface, text, border, accent, status roles),
spacing, typography (family, size, weight, line-height, tracking), radius, border width,
elevation, motion (duration plus easing), z-index.

Keep each scale small. Four to six durations is enough. A scale with 24 spacing steps is a
scale nobody memorises.

- Colour: ramps with a constant OKLCH hue, finer steps at the light end, no two steps under
  0.03 L apart, and a solid fill that sits on the 600 step (or Radix 9) so white text passes
  contrast.
- Spacing: `4 8 12 16 24 32 48 64 96 128`. One base of 8, with 4 for fine work.
- Type: `12 14 16 18 20 24 30 36 48 60 72 96 128`, snapped down to the step with its own
  line-height. Name text styles by role, not size.
- Radius: `0 2 4 6 8 12 16 24 full`, two or three roles in use.
- Motion: `instant 50`, `fast 125`, `normal 200`, `moderate 250`, `slow 400`,
  `drawer 500`, `deliberate 600`, with easing values from the motion skill and the craft
  floor. The durations are the craft floor's, so the system and the page cannot disagree.
- Z-index: `0 10 20 30 40 50` for content, plus named layers `dropdown 1000`, `sticky 1100`,
  `modal 1200`, `popover 1300`, `tooltip 1400`.

Rules: components never hold raw values; a theme overrides only the semantic tier; dark mode
swaps roles and re-measures every pair; export in DTCG format when the user asks for a
portable file.

Method and tables: `references/tokens.md`.

---

## 5. Components

Every component gets the same eight sections, in this order:

1. **Overview** — what it is for, and what it is not for.
2. **Anatomy** — required and optional parts, named.
3. **Variants** — size, emphasis, layout. Variants are not states.
4. **Props API** — name, type, default, description, required.
5. **States** — every state the code can reach, with the visual and behavioural change.
6. **Behaviour** — interaction, animation, responsive rules, edge cases.
7. **Accessibility** — role, keyboard, screen reader, focus management.
8. **Usage** — do and don't, content rules, related components.

State priority when two states overlap:
`disabled > loading > active > focus > hover > default`.

A state the code cannot reach is not a state. List it as missing; do not design a branch
that no data can produce.

Spec format, the state matrix and the migration checklist: `references/components.md`.

---

## 6. Icons

One grid (24×24), one stroke logic, one library per surface, `currentColor` for every
colour. Stroke tracks the adjacent text weight: 1.5px at 400, 2px at 500–600, 2.5px at 700.
Outline is the default, fill marks the active state. Every icon has a label or
`aria-hidden`, and critical actions pair icon with text. Mirror only reading-direction icons
under RTL.

Rules, sizes, naming and the accessibility list: `references/icons.md`.

---

## 7. Localisation

Plan for expansion before the copy exists: German +20–35%, French +15–25%, Finnish
+30–40%. Never size a container to English text. Use logical properties, test the navigation
at 130% length, and give Arabic and Hebrew at least 16px.

Rules, the RTL mirror list and the CJK notes: `references/localisation.md`.

---

## 8. Governance

Write down who owns the system, who may contribute, how a change is proposed, how it is
versioned, what is deprecated and when. Publish which tokens are themeable and which are
fixed. Test every component in every theme before merge.

Ownership models, the RFC path, the deprecation policy and the review gate:
`references/governance.md`.

---

## 9. Workflow

| Step | Do | Gate |
|---|---|---|
| 0 | Ask or inventory | Counted list or answers |
| 1 | Role inventory and naming | No duplicate roles; one word per concept |
| 2 | Tier the tokens and write the scales | Components contain no raw values |
| 3 | Theme light and dark | Every pair measured, one switching mechanism |
| 4 | Spec the primitives | Eight sections, state matrix filled |
| 5 | Build or refactor, one component per change | Every state reachable and rendered |
| 6 | Accessibility pass | Focus, keyboard, names, contrast |
| 7 | Localisation pass | 130% expansion, RTL, logical properties |
| 8 | Document and version | Changelog entry, deprecation named |
| 9 | Report | What changed, what migrated, what was not verified |

---

## 10. Reference files

| File | Use for |
|---|---|
| `references/tokens.md` | The tier model, naming, the Figma twin, every scale, DTCG export |
| `references/components.md` | The eight-section spec, the state matrix, migration |
| `references/icons.md` | Grid, stroke, sizes, naming, accessibility, RTL mirroring |
| `references/localisation.md` | Expansion, logical properties, RTL, CJK, formatting |
| `references/governance.md` | Ownership, RFC, versioning, deprecation, review |

Companion skills: `isolatify-design` for the craft floor and the visual decisions,
`isolatify-critique` to review a system or a surface against it, `isolatify-motion` for the
motion tokens.

---

## 11. Output contract

Report:

1. **What exists.** The inventory count: colours, radii, shadows, durations, components,
   and the drift you found (duplicates, near-duplicates, hardcoded values).
2. **What you changed.** Tokens added, renamed, aliased or deprecated. One line each.
3. **What you specified.** Components with a full eight-section spec, and the states that
   remain missing.
4. **What you migrated.** Which files or screens now use the semantic tier, and what still
   holds a raw value.
5. **What you could not verify.** Unrendered states, untested themes, untranslated locales,
   unmeasured pairs. Say "Not verified" — never convert a missing check into a pass.

Do not open with "Done". Say what exists, then what changed.
