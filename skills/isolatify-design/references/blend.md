# Blend the local skills

This file decides what you take from the other design skills installed on the machine. This
skill is the spine; the others are ingredients. A page built from one skill looks like that
skill. A page built from three, blended with judgement, looks like the brand.

Blend before the brief, so the brief can name what you took.

## 1. Find them

Look in every folder the agent can read. Global first, then the project.

```
~/.claude/skills/            ~/.agents/skills/
~/.codex/skills/             ~/.cursor/skills/
~/.copilot/skills/           ~/.gemini/skills/
~/.gemini/config/skills/     ~/.config/opencode/skills/
~/.config/devin/skills/      ~/.kiro/skills/
~/.trae/skills/              ~/.qoder/skills/
~/.vibe/skills/              ~/.pi/skills/
~/.hermes/skills/            ~/.grok/skills/
~/.dsh/skills/               ~/workspace/custom-skills/

.claude/skills/   .agents/skills/    .cursor/skills/
.github/skills/   .gemini/skills/    .agent/skills/
.opencode/skills/ .devin/skills/     .codex/skills/
```

If the agent exposes a skill list or a `skill` tool, use it instead of guessing paths. Do not
read outside these folders.

## 2. Scan cheaply

1. List the folders. You need the names only.
2. Read the `description` line in each `SKILL.md` frontmatter. Skip the body for now.
3. Keep the ones that touch design: brand, identity, typography, colour, layout, motion, 3D,
   imagery, critique, accessibility, copy, design systems.
4. Read the full `SKILL.md` only for the two or three you will use.

Do not load ten skills. Context spent reading is context not spent designing. If a local
skill contradicts the concept, drop the skill, not the concept.

## 3. Judge what is design-relevant

| Keep | Why | Drop |
|---|---|---|
| Brand, identity, brandkit | Logo lock, palette logic, approval gates | A skill that only renames colours "brand" |
| Typography, type pairing | Scale, pairing logic, loading | A font list with no rules |
| Motion, animation, interaction | Easing, choreography, reduced motion | Effect catalogues with no purpose test |
| 3D, WebGL, imagery | Material, light, camera, fallback | Demo scenes with no fallback |
| Critique, review, taste | Craft floor, ladder, findings format | Opinion pieces with no numbers |
| Accessibility | Contrast, focus, semantics, motion safety | — |
| Copy, voice, UX writing | Tone rules, headline formulas, error phrasing | Sample copy with no rules |
| Design systems, tokens | Token tiers, elevation, state layers, adaptive layout | Component galleries with no rules |
| Research, strategy | Question scripts, jobs to be done | Personas with no evidence |

A skill earns a place only if it changes a decision you are about to make.

## 4. What to take from each

Take **one to three principles**. If you cannot name what you took in one line, you took
nothing.

| Skill type | Take | Leave |
|---|---|---|
| Brand / identity | Palette logic, logo rules, brand lock | Its visual style |
| Typography | Pairing logic, scale, loading rules | Its specific fonts |
| Motion | Easing, choreography, reduced-motion rules | Its signature animation |
| 3D / imagery | Material recipes, lighting, camera, fallback | Its scene |
| Critique | Craft floor, taste ladder, findings format | Its verdicts |
| Accessibility | Contrast, focus, semantics, motion safety | — |
| Copy | Tone rules, headline formulas, error phrasing | Its sample copy |
| Design system | Tokens, elevation, state layers, adaptive layout | Its default components |

## 5. How to blend

- **The spine stays.** Isolatify decides the concept, the direction and the device. The other
  skills refine the execution.
- **Rules, not styles.** Take the rule that produced the look, never the look.
- **Three skills maximum.** More is noise.
- **Never copy output.** A skill's example is evidence of its rules, not a layout to reproduce.
- **Never blend two contradictory directions.** Pick one and say why.
- **Say what you blended,** in the brief card and in the final message.

## 6. When a local skill disagrees with this pack

Decide by kind, and write the decision down.

| Conflict | Who wins | Why |
|---|---|---|
| Accessibility, contrast, reduced motion, touch target | **This pack** | These are laws. See `references/craft-floor.md`. |
| Motion values, durations, easing | **This pack** | One motion language per page. |
| House conventions: token names, component API, file layout, framework idiom | **The local skill** | It is the project's own system. Follow it. |
| Aesthetic direction, palette, type choice | **The brief** | The brief beats every generic warning. |
| A ban in `references/anti-slop.md` | **This pack** | A ban is not earnable back by a brief. |
| A pattern the local skill calls required for its platform | **The local skill** | Convention on that platform is craft. |

Use the local skill's syntax (class names, props, tokens) with this pack's numbers. A fix
written in the project's own system is worth two fixes written in yours.

## 7. Ask before you spend

If a skill needs a paid service, an API key, a CLI you must install, an upload or a network
call, ask first. Use its rules without its service when the rules are enough. Never paste a
key into a file, a commit or the chat.

## 8. Learn the user's taste

A correction is a design decision the user has already made. Pay for it once.

1. **Collect the signal.** An explicit correction, a silent edit, the same nudge twice, a
   revert, or a non-obvious choice they confirmed.
2. **Filter it.** Would a fresh agent building a different component repeat this mistake? If
   not, it is a one-off, not a rule.
3. **Generalise to the narrowest level that prevents it.** Instance, then class, then
   universal. "This headline is too big" is an instance. "Display type never exceeds 6rem"
   is a class rule.
4. **Record the why,** in the user's words, marked *inferred* if you are guessing.
5. **Propose, then write.** Do not rewrite the project's conventions unasked.

### Write it to DESIGN.md

Create `DESIGN.md` at the project root when the first correction arrives. Seven sections,
one line per rule, each with the reason.

```markdown
# DESIGN.md

Read this before building or changing UI.

## Surfaces
- Page ground is `--paper` (oklch 0.97 0.01 90), never pure white. Cards sit one step up.

## Colour
- One accent: `--ember` (oklch 0.62 0.19 40). Maximum 5% of a screen.
- Red is reserved for destructive actions, never for emphasis.

## Typography
- Display: Söhne Breit, 600. Text: Söhne, 400. No third family. Measure capped at 66ch.

## Spacing
- Scale: 4 8 12 16 24 32 48 64 96. No off-scale values, including inside components.

## Motion
- One authored moment per page. UI transitions ≤ 240ms, ease-out.

## Interaction
- Every row is a link; no "view" button beside a clickable row.

## Copy
- Sentence case everywhere. The product is "the jar", never "the item".
- Never "seamless", "unlock", "elevate". Use the fact.
```

### Where a rule can become a check, make it a check

A sentence in a long file gets skipped when context is full. A check survives.

| Rule | Stronger form |
|---|---|
| "Use tokens, never raw hex" | A lint rule or a stylelint config that fails a literal |
| "One accent" | A palette file with one accent export, and no other hex allowed |
| "No off-scale spacing" | A Tailwind or token config with only the scale values |
| "Display never exceeds 6rem" | A CSS custom property clamp, or a component max size |
| "Copy has no banned words" | A grep or lint list in CI |
| "Every control has a focus ring" | One shared focus token, applied at the base layer |

Propose the check. It beats a paragraph.

## 9. Record the blend

One line per skill, in the brief card and the final report:

```
BLENDED  <skill-name> — <the one to three things you took>
```

Example:

```
BLENDED  brandkit     — brand lock and a material-derived palette
BLENDED  material-3   — elevation ramp and state layers
BLENDED  tastemaker   — craft floor and the anti-slop tells
```

If you found no other design skills, write `BLENDED none — used Isolatify only`. Do not
invent skills.

## Check

1. Did you look in the agent's own skill folders, and use its skill list if it has one?
2. Did you read descriptions before bodies, and full bodies for three skills at most?
3. Can you state what you took from each skill in one line?
4. Did you take rules rather than styles?
5. Did you resolve every conflict, and write which kind won?
6. Did you ask before any paid service, key or install?
7. Are your numbers this pack's, and your syntax the project's?
8. Did you add the BLENDED lines to the brief card?
9. Did a correction become a rule in DESIGN.md with a reason?
10. Did you make a check where a check was possible?
