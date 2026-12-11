# Blend the local skills

This skill is the spine. Other skills on the machine are ingredients. A page built from
one skill looks like that skill. A page built from three, blended with judgment, looks
like the brand.

Blend before the brief, so the brief can name what you took.

## 1. Find them

Look in every skill folder the agent can read. Global first, then the project.

```
~/.claude/skills/
~/.config/opencode/skills/
~/.gemini/config/skills/
~/.agents/skills/
~/.codex/skills/
~/.cursor/skills/

.claude/skills/
.opencode/skills/
.agents/skills/
.github/skills/
```

If the agent exposes a skill list or a `skill` tool, use that instead of guessing paths.
Do not read outside these folders.

## 2. Scan cheaply

1. List the folders. You only need the names.
2. Read the `description` in each `SKILL.md` frontmatter. Skip the body for now.
3. Keep the ones that touch design: brand, identity, typography, colour, motion, 3D,
   imagery, critique, accessibility, copy.
4. Read the full `SKILL.md` only for the two or three you will actually use.

Do not load ten skills. Context spent on reading is context not spent on design.

## 3. What to take

| Skill type | Take | Leave |
|---|---|---|
| Brand / identity | Palette logic, logo rules, brand lock, approval gates | Its visual style |
| Typography | Pairing logic, scale, loading rules | Its specific fonts |
| Motion | Easing, choreography, reduced-motion rules | Its signature animation |
| 3D / imagery | Material recipes, lighting, camera, fallback | Its scene |
| Critique | Craft floor, taste ladder, findings format | Its verdicts |
| Accessibility | Contrast, focus, semantics, motion safety | — |
| Copy / voice | Tone rules, headline formulas | Its sample copy |
| Platform / design system | Tokens, elevation, state layers, adaptive layout | Its default components |

Take **one to three principles** from each. If you cannot name what you took in one
line, you did not take anything.

## 4. How to blend

- **The spine stays.** Isolatify decides the concept, the direction and the device. The
  other skills refine the execution.
- **Resolve conflicts with a ranking.** If one skill says "maximal" and another says
  "restrained", the brief decides. Write the ranking down: "restraint over density,
  because the audience is buying trust."
- **Never blend two contradictory directions.** Pick one and say why.
- **Never copy output.** A skill's example is evidence of its rules, not a layout to
  reproduce.
- **Do not run paid tools or CLIs** that another skill needs without asking the user.
  Use its rules, not its service.
- **Say what you blended.** In the brief card and in the final message.

## 5. Record it

Add one line per skill to the brief card:

```
BLENDED  <skill-name> — <the one to three things you took>
```

Example:

```
BLENDED  brandkit — brand lock and material-derived palette
BLENDED  material-3 — elevation ramp and state layers
BLENDED  tastemaker — craft floor and the anti-slop tells
```

If you found no other design skills, write `BLENDED none — used Isolatify only` and
proceed. Do not invent skills.

## 6. Example

You find four skills: a brand kit, a design-system skill, a motion skill and a critique
skill.

- From the brand kit: keep the supplied logo and derive the palette from the product.
- From the design system: a 4px spacing scale and a two-step elevation ramp.
- From the motion skill: one scroll-linked moment, reversible, with a reduced-motion path.
- From the critique skill: the anti-slop tell list as a pre-flight check.

The concept, the direction and the device still come from Isolatify. The result is one
page with four influences, not four pages stapled together.

## 7. Rules

- Blend rules, not styles.
- Three skills maximum. More is noise.
- Name every skill you used, and what you took.
- If a skill contradicts the concept, drop the skill, not the concept.
- If a skill needs a service, an API key or a paid call, ask first.
