<p align="center">
  <img src="assets/logo.webp" alt="The Isolatify Brand" width="300" />
</p>

<p align="center">
  <a href="https://skills.sh/theisolatifybrand/design-skills"><img src="https://skills.sh/b/theisolatifybrand/design-skills" alt="total installs on skills.sh" /></a>
  <a href="https://github.com/theisolatifybrand"><img src="https://img.shields.io/badge/website-theisolatifybrand-111111?style=flat" alt="website" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-111111?style=flat" alt="MIT license" /></a>
</p>

<h1 align="center">Design Skills</h1>

<p align="center">
  Design skills for coding agents.<br/>
  It asks you questions first, then builds something that does not look generated.
</p>

<p align="center"><code>npx skills add theisolatifybrand/design-skills</code></p>

---

## Design Skills

Design Skills is a design skill pack for AI coding agents — Claude Code, Codex, Cursor,
Windsurf, Antigravity, Copilot, Gemini CLI, Muse and more. Six skills, forty reference
files, one craft floor.

The agent runs a short interview with you first: your business, your assets, what you love
and what you hate. Then it reads the other design skills installed on your machine, blends
them, writes one concept and one direction, and builds the page. Before it ships, it checks
every state, viewport and contrast pair against exact numbers.

No centred hero over a stock gradient. No three feature cards with rounded icon tiles. No
Inter for everything. No fake brand called *Nova*.

## Before and after

Both pages started from the same brief: a small honey farm. The first one is what an agent
builds with no direction. The second one is what it builds after the interview and the
blend.

<table>
  <tr>
    <td width="50%" align="center"><b>Before</b></td>
    <td width="50%" align="center"><b>After</b></td>
  </tr>
  <tr>
    <td width="50%"><img src="assets/before.webp" alt="Before: dark page, a photo of one jar, a huge serif headline" /></td>
    <td width="50%"><img src="assets/after.webp" alt="After: warm page, a photo of three jars, a full page with sections" /></td>
  </tr>
</table>

## Install

```bash
npx skills add theisolatifybrand/design-skills
```

The [skills CLI](https://github.com/vercel-labs/skills) reads this repo from GitHub. It finds
all six skills, asks which agents you want, and links them into their folders. Restart your
agent, then ask:

```
Build me a landing page for my company. Ask me questions first.
```

Pick skills, agents or scope:

```bash
npx skills add theisolatifybrand/design-skills --all                    # every agent, no prompts
npx skills add theisolatifybrand/design-skills -g                       # every project on this machine
npx skills add theisolatifybrand/design-skills --skill isolatify-design # the main skill only
npx skills add theisolatifybrand/design-skills --list                   # show the six skills
```

<details>
<summary><b>Install into every agent folder at once (optional)</b></summary>

This repo also ships a small Node installer. It writes the six skills into the agent
folders you choose. It runs straight from GitHub, so nothing is published to npm.

```bash
npx --yes github:theisolatifybrand/design-skills --all
npx --yes github:theisolatifybrand/design-skills --targets claude,codex
npx --yes github:theisolatifybrand/design-skills --list
```

</details>

<details>
<summary><b>As a Claude Code plugin</b></summary>

```
/plugin marketplace add theisolatifybrand/design-skills
/plugin install isolatify@isolatify
```

The skills arrive namespaced as `isolatify:`.

</details>

<details>
<summary><b>As a Codex plugin</b></summary>

```bash
codex plugin marketplace add theisolatifybrand/design-skills
codex plugin add isolatify@isolatify
```

Start a new session afterwards so Codex loads the skills.

</details>

<details>
<summary><b>Agent folders</b></summary>

One SKILL.md format, twenty agent folders. The installer writes the ones you choose and
skips the rest.

| Tool | Project | Global |
|---|---|---|
| Claude Code | `.claude/skills` | `~/.claude/skills` |
| Codex CLI | `.agents/skills` | `~/.agents/skills` |
| Cursor | `.cursor/skills` | `~/.cursor/skills` |
| GitHub Copilot | `.github/skills` | `~/.copilot/skills` |
| Gemini CLI | `.gemini/skills` | `~/.gemini/skills` |
| Google Antigravity | `.agent/skills` | `~/.gemini/config/skills` |
| OpenCode | `.opencode/skills` | `~/.config/opencode/skills` |
| Windsurf / Devin | `.devin/skills` | `~/.config/devin/skills` |
| Kiro | `.kiro/skills` | `~/.kiro/skills` |
| Trae | `.trae/skills` | `~/.trae/skills` |
| Trae China | `.trae-cn/skills` | `~/.trae-cn/skills` |
| Qoder | `.qoder/skills` | `~/.qoder/skills` |
| Rovo Dev | `.rovodev/skills` | `~/.rovodev/skills` |
| Mistral Vibe | `.vibe/skills` | `~/.vibe/skills` |
| Pi | `.pi/skills` | `~/.pi/skills` |
| Hermes Agent | `.hermes/skills` | `~/.hermes/skills` |
| Grok Build | `.grok/skills` | `~/.grok/skills` |
| DeepSeek Harness | `.dsh/skills` | `~/.dsh/skills` |
| Muse | `workspace/custom-skills` | `~/workspace/custom-skills` |
| Codex CLI (legacy) | `.codex/skills` | `~/.codex/skills` |

`.agents/skills` is a shared location several tools read at once, so one folder can serve
Codex, Cursor, Copilot, Gemini and Antigravity together. The installer writes a shared
folder once, not twice.

</details>

## How it works

1. **Ask.** The agent's first message is the questions. Three rounds: the company, your
   taste, the build. Every question has a default, so you answer only what you care about.
2. **Blend.** It reads the design skills already on your machine — `~/.claude/skills`,
   `~/.agents/skills`, `~/.gemini/config/skills` and the rest — takes one to three rules
   from each, and names them.
3. **Brief.** Concept, assets, inspiration, blend, direction, device, type, palette, motion,
   and what is being cut. Five lines, before any code.
4. **Build.** Type scale from cap height, not guesswork. One device, not five. Real copy
   from your answers, not lorem ipsum.
5. **Check.** Contrast, focus, mobile frame, reduced motion, one 1440px and one 390px
   screenshot. It fixes what fails.
6. **Report.** What it built, what it checked, and what it did not.

<details>
<summary><b>The questions it asks</b></summary>

**Round one — the company**

1. Do you already have a business, or are we inventing one?
2. What should the page make someone do?
3. What do you have to show me — logo, photos, a current site?
4. Who is it for?

**Round two — taste**

5. Any sites, posters, packaging or shops you love?
6. Anything you hate?
7. Three words for how it should feel?
8. Any colour or material the brand is tied to?

**Round three — the build**

9. Any typeface you use or love?
10. What must stay, and what can go?
11. One page or a full site? Any constraint?
12. Who signs it off?

Then it sends a five-line summary and one *"anything wrong with that?"* before it builds.

</details>

<details>
<summary><b>What the blend looks like</b></summary>

A page built from one skill looks like that skill. A page built from three skills, blended
with judgment, looks like your brand. The agent names the rules it took:

```
BLENDED  brandkit      — brand lock and a material-derived palette
BLENDED  material-3    — elevation ramp and state layers
BLENDED  tastemaker    — craft floor and the anti-slop tells
```

Rules, not styles. Three skills maximum. If another skill needs a paid service or an API
key, it asks first. This pack is the spine; the others are ingredients.

</details>

## Skills and what they do

| Skill | What it does | Loads when |
|---|---|---|
| **isolatify-design** | The main skill. Interview, blend, concept, device, type system, palette, composition, copy, QA. Ships eleven reference files. | Any page, site or brand-surface request |
| **isolatify-motion** | Writes the motion spec before any animation: one moment, one proof, easing, reduced-motion path. | Scroll effects, reveals, transitions |
| **isolatify-3d-stage** | One object, real material, real light, a still fallback. Lathe maths, transmission, alpha labels, shadow. | Three.js, R3F, WebGL product stages |
| **isolatify-critique** | The craft floor as a checklist, with a taste ladder and a findings format ranked P0–P3. Four modes: screen review, change review, viewport sweep, accessibility audit. | "Review this", "does this look good", final pass |
| **isolatify-system** | Tokens in three tiers, the eight-section component spec, icons, localisation weight limits, and governance. | Design systems, tokens, theming, "make it consistent" |
| **isolatify-copy** | Voice, microcopy, landing copy and the tell catalogue. A fact beats an adjective. | Headlines, errors, empty states, "this sounds like AI" |

## FAQ

**My agent did not ask me any questions.**
Restart the agent after the install, and name the skill in your prompt. Check that
`npx skills add theisolatifybrand/design-skills --list` finds the six skills, and that the
folder matches your tool in the table above.

**Does it work with my agent?**
Yes, if the agent reads skills from a folder. Twenty tools are supported: Claude Code,
Codex, Cursor, Copilot, Gemini CLI, Antigravity, OpenCode, Windsurf, Muse and more. You can
also copy the skill folders by hand.

**Do I need an API key or a paid service?**
No. The pack is plain Markdown. If a blended skill needs a service, the agent asks you
first.

**Will it overwrite the skills I already have?**
No. It writes its own six folders and skips copies that already exist. Your other skills
are read, not changed.

**Can I use it with a real brand and real assets?**
Yes. Bring your logo, photos, colours and current site. The interview starts from what you
have.

**Is it only for websites?**
No. It covers pages, product stages, brand surfaces and design reviews. The main skill loads
on any page, site or brand-surface request.

**How do I update or remove it?**

```bash
npx skills update                    # update every installed skill
npx skills list                      # what is installed
npx skills remove isolatify-design   # remove the main skill
```

**Can I read the source?**
Yes. Every skill is a `SKILL.md` with reference files, in [`skills/`](skills). The craft floor
and most exact numbers come from twelve open skill packs, credited below.

## What version 2 studied

Version 2 read twelve skill packs and merged what each one does better than the rest. Where
they disagreed, one canonical number won, and it lives in
[`craft-floor.md`](skills/isolatify-design/references/craft-floor.md).

| Source | What was taken |
|---|---|
| [Emil Kowalski](https://github.com/emilkowalski/skills) | The motion gate, frequency table, easing tokens, springs, gestures, interruption tests |
| [Garden — web design engineer](https://github.com/ConardLi/garden-skills/tree/main/skills/web-design-engineer) | The Design Read, five dials, checkpoints, asset protocol, failure catalogue |
| [AI Design Skills](https://github.com/elayadesign/ai-design-skills) | Landing structure, named text styles, content realism, CTA verbs |
| [Meng To](https://github.com/mengto/skills) | 3D material and light method, lens maths, performance levers, removal-first audit |
| [Jakub Krehel](https://github.com/jakubkrehel/skills) | Exact interface values, the state machine, WCAG 2.2 numbers, review procedure |
| [Tastemaker](https://github.com/Thecsiz/tastemaker) | The craft rule set, the taste ladder, the context ceiling, ranked trade-offs |
| [Designer Skills](https://github.com/owl-listener/designer-skills) | Token tiers, component specs, icons, localisation, research scripts |
| [UI/UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | Style recipes, section specs, industry palettes, design dials |
| [Anthropic frontend-design](https://github.com/anthropics/skills/tree/main/skills/frontend-design) | The AI-cluster tells, one-bold-move restraint, the two-pass review |
| [Material 3](https://github.com/hamen/material-3-skill) | Tonal palette derivation, role and pair discipline, elevation and motion tokens |
| [Impeccable](https://github.com/pbakaus/impeccable) | Four modes, the refuse list, the 40-point rubric, polish triage |
| [Taste](https://github.com/leonxlnx/taste-skill) | One section per screen, the copy-tell catalogue, the over-correction table |

---

<p align="center">
  <b>Design Skills</b> — MIT · <a href="LICENSE">License</a><br/>
  Made by <a href="https://github.com/theisolatifybrand">The Isolatify Brand</a>
</p>
