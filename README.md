<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/wordmark-dark.svg" />
    <img src="assets/wordmark.svg" alt="Isolatify Design Skills" width="380" />
  </picture>
</p>

<p align="center">
  <a href="https://skills.sh/theisolatifybrand/design-skills"><img src="https://img.shields.io/badge/skills.sh-listed-111111?style=flat" alt="listed on skills.sh" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-111111?style=flat" alt="MIT license" /></a>
  <a href="https://nodejs.org"><img src="https://img.shields.io/badge/node-%3E%3D18-111111?style=flat" alt="Node 18 or newer" /></a>
  <a href="#every-agent"><img src="https://img.shields.io/badge/agents-20-111111?style=flat" alt="20 agents" /></a>
</p>

<h3 align="center">
  Design skills for coding agents.<br/>
  It asks you first, then builds something that does not look generated.
</h3>

<p align="center"><code>npx skills add theisolatifybrand/design-skills</code></p>

**Isolatify** is a design skill pack for AI coding agents. Inside your agent it runs a
short interview — your business, your assets, what you love and what you hate — then
blends the other design skills installed on your machine, writes one concept and one
device, builds the page, and checks it against a craft floor.

No centred hero over a stock gradient. No three feature cards with rounded icon tiles. No
Inter for everything. No "Lorem ipsum" brand called *Nova*.

The page below was built from one brief: a fictional hot sauce, one HTML file, a pinned
3D bottle that turns as you scroll, and a flavour switch that recolours the stage.

<table>
  <tr>
    <td width="50%"><img src="assets/helio-hero.png" alt="Hero: a glass bottle on a warm stage, a giant flavour word behind it" /></td>
    <td width="50%"><img src="assets/helio-01.png" alt="Section one of the page" /></td>
  </tr>
  <tr>
    <td width="50%"><img src="assets/helio-02.png" alt="Section two of the page" /></td>
    <td width="50%"><img src="assets/helio-03.png" alt="Section three of the page" /></td>
  </tr>
</table>

## Install

```bash
npx skills add theisolatifybrand/design-skills
```

The [skills CLI](https://github.com/vercel-labs/skills) reads this repo from GitHub. It
finds all four skills, asks which agents you want, and links them into their folders.
Restart your agent, then ask:

```
Build me a landing page for my company. Ask me questions first.
```

Pick skills, agents or scope:

```bash
npx skills add theisolatifybrand/design-skills --all                    # every agent, no prompts
npx skills add theisolatifybrand/design-skills -g                       # every project on this machine
npx skills add theisolatifybrand/design-skills --skill isolatify-design # the main skill only
npx skills add theisolatifybrand/design-skills --list                   # show the four skills
```

<details>
<summary><b>Install into every agent folder at once (optional)</b></summary>

The repo also ships a small Node installer. It writes the four skills into the agent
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
<summary><b>Manual copy, no Node</b></summary>

Clone the repo and copy `skills/isolatify-design`, `skills/isolatify-motion`,
`skills/isolatify-3d-stage` and `skills/isolatify-critique` into your agent's folder from
the table below. A manual copy works the same as an install.

</details>

## It asks before it builds

This is a hard gate, not a suggestion. The agent's first message is the questions.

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

Every question has a default, so you can answer only what you care about. Then it sends a
five-line summary and one *"anything wrong with that?"* before it builds.

<details>
<summary><b>What that looks like</b></summary>

> **Agent:** Before I design this, four quick things.
> 1. Do you already have a business, or are we inventing one?
> 2. What should the page make someone do?
> 3. What do you have to show me — logo, photos, a current site?
> 4. Who is it for?
> If you're not sure, I'll invent a brand and show you the name first.
>
> **You:** We exist. A small coffee roaster in Leeds. We want people to buy beans. No
> logo yet, but I have photos of the roastery.
>
> **Agent:** Good — the roastery photos are the material. Three more.
> 1. Any sites or packaging you love?
> 2. Anything you hate?
> 3. Three words for how it should feel?
>
> **You:** I love the Aesop site. Hate anything that looks like a startup. Warm, quiet,
> serious.
>
> **Agent:** So: a Leeds roastery, for people who already buy good coffee, selling beans.
> Warm, quiet, serious. I'll take the restraint and the material honesty from Aesop, not
> the layout. Keeping your roastery photos. I'll build an editorial direction with one
> pinned bag and a slow reveal, blending the local brand and motion skills. Anything
> wrong with that?

</details>

## It blends the skills already on your machine

A page built from one skill looks like that skill. A page built from three skills, blended
with judgment, looks like your brand.

Before the brief, the agent reads the skill folders it can find — `~/.claude/skills`,
`~/.agents/skills`, `~/.gemini/config/skills` and the rest — takes the design-relevant
ones, and pulls one to three principles from each. It names them in the brief:

```
BLENDED  brandkit      — brand lock and a material-derived palette
BLENDED  material-3    — elevation ramp and state layers
BLENDED  tastemaker    — craft floor and the anti-slop tells
```

Rules, not styles. Three skills maximum. If another skill needs a paid service or an API
key, it asks first. This skill is the spine; the others are ingredients.

## The four skills

| Skill | What it does | Loads when |
|---|---|---|
| **isolatify-design** | The main skill. Interview, blend, concept, device, type system, palette, composition, copy, QA. Ships eleven reference files. | Any page, site or brand-surface request |
| **isolatify-motion** | Writes the motion spec before any animation: one moment, one proof, easing, reduced-motion path. | Scroll effects, reveals, transitions |
| **isolatify-3d-stage** | One object, real material, real light, a still fallback. Lathe maths, transmission, alpha labels, shadow. | Three.js, R3F, WebGL product stages |
| **isolatify-critique** | The craft floor as a checklist, with a taste ladder and a findings format ranked P0–P3. | "Review this", "does this look good", final pass |

## Every agent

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

`.agents/skills` is the shared location several tools read at once, so one folder can serve
Codex, Cursor, Copilot, Gemini and Antigravity together. The installer writes a shared
folder once, not twice.

## How a build runs

1. **Ask.** Three rounds, four questions each. Defaults on everything.
2. **Blend.** Read the local design skills, take rules, name them.
3. **Brief.** Concept, assets, inspiration, blend, direction, device, type, palette,
   motion, and what is being cut. Five lines, before any code.
4. **Build.** Type scale from cap height, not guesswork. One device, not five. Real copy
   from the answers, not lorem ipsum.
5. **Check.** Contrast, focus, mobile frame, reduced motion, one 1440px and one 390px
   screenshot. Fix what fails.
6. **Report.** What was built, what was checked, what was not.

## What it refuses to do

- Purple-to-blue gradients on a white page.
- Three equal cards with rounded-square icon tiles above them.
- A centred hero with two pill buttons and a stock illustration.
- A brand called Nova, Acme, Lumen or "Your Brand".
- Inter for a display face, or a serif italic accent because the reference had one.
- Dark mode as a checkbox instead of a decision.
- Animation without a stated relationship.
- Starting to code before the questions are answered.

## Prompts that work

```
Build me a landing page. Ask me questions first.
Redesign this page so it stops looking AI-generated.
Design a product page with one strong idea and real craft.
Critique this page like an art director, then fix the top three things.
Build a 3D product stage for this bottle, with a still fallback.
```

## Troubleshooting

| Symptom | Fix |
|---|---|
| The agent did not ask questions | Restart the agent after install. Name the skill in your prompt. Check `npx skills add theisolatifybrand/design-skills --list` finds the four skills. |
| The skill is not listed | Wrong folder for your tool. Run the add command again with `--agent <name>`. |
| Cursor does not see it | Enable Agent Skills in Cursor settings, then reload the window. |
| Gemini CLI does not see it | Use `.gemini/skills` or `~/.gemini/skills`; `.agents/skills` also works. |
| Codex does not see it | Start a new session. Codex reads `.agents/skills`, not `.claude/skills`. |
| Skills skipped on reinstall | A copy already exists. Run `npx skills update`. |
| Old version after an update | `npx skills update`, then restart. |

## Update and remove

```bash
npx skills update                    # update every installed skill
npx skills list                      # what is installed
npx skills remove isolatify-design   # remove the main skill
```

## Credits

The conversation-first workflow, the "without / with" framing and the per-tool folder
table are inspired by two excellent skill repos: [Taste Skill](https://github.com/Leonxlnx/taste-skill)
and [Impeccable](https://github.com/pbakaus/impeccable). Both are worth reading in full.

The craft floor stands on Anthropic's [frontend-design](https://github.com/anthropics/skills)
skill, and on a lot of looking at real work.

## License

MIT. See [LICENSE](LICENSE).
