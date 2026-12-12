<p align="center">
  <img src="assets/logo.webp" alt="The Isolatify Brand" width="300" />
</p>

<p align="center">
  <a href="https://skills.sh/theisolatifybrand/design-skills"><img src="https://skills.sh/b/theisolatifybrand/design-skills" alt="total installs on skills.sh" /></a>
  <a href="https://isolatify-skills.vercel.app"><img src="https://img.shields.io/badge/website-Visit%20Design%20Skills-111111?style=flat" alt="Design Skills website" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-111111?style=flat" alt="MIT license" /></a>
</p>

<h1 align="center">Design Skills</h1>

<p align="center">
  Design guidance for coding agents.<br/>
  Context-led, evidence-aware, and adaptable to the project.
</p>

<p align="center"><a href="https://isolatify-skills.vercel.app">Explore the Design Skills website ↗</a></p>

<p align="center"><code>npx skills add theisolatifybrand/design-skills</code></p>

---

## Design Skills

Design Skills is a six-skill toolkit for coding agents—Claude Code, Codex, Cursor, Windsurf,
Antigravity, Copilot, Gemini CLI, Muse, and more. It supports interface design, motion, 3D
product stages, critique, design systems, and product copy.

The skills start from the request and existing project, preserve established conventions,
and ask only when an unknown decision materially changes the work. They distinguish
accessibility requirements and project constraints from flexible craft heuristics. Use the
specialist guidance that fits the task, then verify claims against the evidence actually
available.

The pack does not prescribe one visual style, section count, font, accent ratio, or motion
budget. Distinctive work comes from decisions that fit the audience, product, and context—not
a checklist of aesthetic bans.

## Before and after

Both pages started from the same brief: a small honey farm. The first shows an unconsidered
default; the second demonstrates one authored direction. These are examples, not a mandatory
style or process.

<table>
  <tr>
    <td width="50%" align="center"><b>Before</b></td>
    <td width="50%" align="center"><b>After</b></td>
  </tr>
  <tr>
    <td width="50%"><img src="assets/before.webp" alt="Before: warm page, three jars, a full page of sections" /></td>
    <td width="50%"><img src="assets/after.webp" alt="After: dark page, one jar lit from the side, a huge serif headline" /></td>
  </tr>
</table>

## Install

```bash
npx skills add theisolatifybrand/design-skills
```

The [skills CLI](https://github.com/vercel-labs/skills) reads this repo from GitHub. It finds
all six skills, asks which agents you want, and links them into their folders. Restart your
agent, then ask it for a design, implementation, or review task. For example:

```
Review the checkout flow in this project. Preserve the existing design system, identify
high-impact usability/accessibility issues, and tell me what you could not verify.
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

1. **Understand.** Inspect the prompt, repository, assets, and conventions. Clarify only consequential unknowns.
2. **Choose.** Match visual and interaction decisions to audience, task, brand, platform, and risk.
3. **Specialize.** Use companion guidance when it adds relevant expertise; do not load or blend skills by quota.
4. **Build.** Reuse and extend existing systems; make only the changes needed for the requested scope.
5. **Verify.** Run relevant checks and inspect rendered behavior when tools allow. Separate standards from heuristics.
6. **Report.** State what changed, what was verified, and what remains unknown.

<details>
<summary><b>How discovery works</b></summary>

The agent inspects the brief, project, and supplied assets first. It asks only for missing
information that would materially change the direction, scope, or risk. For low-risk and
reversible decisions, it can state a reasonable assumption and proceed.

</details>

## Skills and what they do

| Skill | What it does | Loads when |
|---|---|---|
| **isolatify-design** | Main skill for context, visual direction, implementation priorities, accessibility-aware craft, and proportionate QA. | Design or build a website, page, or product UI |
| **isolatify-motion** | Writes the motion spec before any animation: one moment, one proof, easing, reduced-motion path. | Scroll effects, reveals, transitions |
| **isolatify-3d-stage** | One object, real material, real light, a still fallback. Lathe maths, transmission, alpha labels, shadow. | Three.js, R3F, WebGL product stages |
| **isolatify-critique** | Evidence-led critique for screens, changes, responsive behavior, and accessibility; distinguishes verified requirements from recommendations. | "Review this", "audit this", or explain what feels wrong |
| **isolatify-system** | Inventory, extend, document, and govern tokens, components, themes, and localization in the project's context. | Design systems, tokens, theming, "make it consistent" |
| **isolatify-copy** | Voice, microcopy, landing copy and the tell catalogue. A fact beats an adjective. | Headlines, errors, empty states, "this sounds like AI" |

## FAQ

**My agent did not ask me questions.**
That can be correct: the skills avoid mandatory interviews. If a consequential requirement
is missing, ask the agent to clarify it; otherwise it should inspect the project and proceed.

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
Yes. Bring your logo, photos, colours, and current site. The skills inspect those materials
and preserve established brand choices; they ask only when an important requirement is unclear.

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
Yes. Every skill is a `SKILL.md` with reference files, in [`skills/`](skills). The reference materials synthesize ideas from the researched open skill packs. The craft
floor distinguishes WCAG requirements, project constraints, and context-dependent
heuristics: [`craft-floor.md`](skills/isolatify-design/references/craft-floor.md).

---

<p align="center">
  <b>Design Skills</b> — MIT · <a href="LICENSE">License</a><br/>
  Made by <a href="https://github.com/theisolatifybrand">The Isolatify Brand</a>
</p>
