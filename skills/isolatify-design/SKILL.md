---
name: isolatify-design
description: "Design, build, or redesign high-quality websites and product interfaces from a brief, screenshot, Figma file, or existing codebase. Use for landing pages, marketing sites, portfolios, product pages, dashboards, app screens, and visual systems. Establishes context, direction, hierarchy, design language, implementation priorities, and evidence-based QA while preserving existing brand and project conventions. Works with clear briefs without unnecessary interview gates; routes specialist work to the companion skills when useful."
license: MIT
compatibility: "Any agent that reads SKILL.md. No runtime dependency."
metadata:
  version: "3.0.0"
  author: "Isolatify"
  homepage: "https://github.com/theisolatifybrand/design-skills"
---

# Isolatify Design

Design is a sequence of choices made for a particular person, task, brand, and context—not a universal aesthetic recipe. This skill turns the available evidence into a coherent direction, implements it in the project's idiom, and verifies the parts that can actually be checked.

**Start with the user's request and the existing project.** Read the relevant files, inspect current UI and assets, identify constraints, and use existing components/tokens before proposing a new system. Ask a concise question only when an unresolved decision would materially change the work and cannot be inferred safely. If the user delegated the choice, proceed and label consequential assumptions. Do not make the user approve routine decisions or wait for a presentation before implementation unless they asked for a design-only phase.

## 1. Choose the right scope

First identify the artifact and mode. These describe the work; they do not prescribe a style.

| Mode | Primary job | Usually prioritise |
|---|---|---|
| **Persuade** | Help someone understand an offer and decide whether to act | Clear proposition, relevant proof, credible action |
| **Operate** | Help someone complete repeated or consequential tasks | Comprehension, state visibility, error recovery, efficiency |
| **Read** | Help someone understand and navigate information | Hierarchy, measure, wayfinding, sustained readability |
| **Experience** | Let the work, story, or portfolio be encountered | Strong authorship, legible navigation, appropriate pacing |

A surface can combine modes. A checkout can be both persuasive and operational; a portfolio can be read as well as experienced. Set the hierarchy from the user goal and consequences, not a template. Match expression to risk: clarity and familiar controls gain importance as the cost of error rises.

## 2. Establish a design read

Before significant visual decisions, make a brief internal read from the evidence available. Write it down only when it will help alignment or later review.

```text
Artifact / audience / user goal / current context
Brand and project constraints / known assets / references
Risk and accessibility needs / technical and delivery constraints
Chosen direction / key trade-off / open assumption (if any)
```

Do not use required numeric dials, fixed section counts, or a named visual metaphor as substitutes for reasoning. A compact visual brief may be useful for greenfield work; a codebase audit or small component change usually needs no ceremony. Preserve explicit user preferences and established product conventions unless asked to change them. Treat references as evidence about qualities the user values; do not copy their distinctive content or layout wholesale.

### Clarify only when useful

Ask the fewest questions that resolve high-impact unknowns. Batch them when appropriate. Ask about what cannot be learned from the prompt, files, assets, or existing UI. Do not ask already-answered questions, require a fixed number of rounds, invent business facts to fill a template, or block reversible low-risk work on optional preferences. When moving forward without an answer, state only the assumptions that materially affect the result.

If the task is to critique, specify the inspected surface and evidence rather than silently switching to implementation. If it is to implement, inspect the project first and continue through verification. If the request is broad, make a useful first pass and identify any genuine decision that remains.

## 3. Choose a direction that fits

Make the design's point of view legible through the relationship between content, structure, type, color, imagery, interaction, and motion. Use a concept sentence or a few direction bullets when it clarifies the work—not as a mandatory branded slogan.

A sound direction answers:
- What should the user notice and understand first?
- What needs to be consistent with the brand, platform, or surrounding product?
- Which visual choices make the content easier to understand or the experience more memorable?
- What should remain quiet, conventional, or absent?

Distinctiveness is not the same as novelty. Familiar patterns are valuable where users benefit from recognition; unusual patterns need a clear purpose and an understandable fallback. Avoid generic defaults by making choices from the brief—not by mechanically banning centered layouts, common fonts, cards, gradients, or any one style. Do not add effects, sections, motion, 3D, or components that have no job.

## 4. Build a coherent system

Inventory the project's existing tokens, components, type, color, spacing, iconography, and interaction conventions first. Extend the system rather than replacing it without a reason. For new systems, define only the tokens and components needed for this surface; scale the system to the product rather than forcing a landing-page recipe onto an application.

Use the relevant references when they answer a real implementation question:

- `references/typography.md` — readable hierarchy, font selection/loading, wrapping, numerals.
- `references/colour.md` — semantic roles, palette construction, contrast and themes.
- `references/layout.md` — grouping, grids, responsive behavior and content stress cases.
- `references/patterns.md` — pattern options; treat them as starting points, not templates.
- `references/states.md` — interaction and data-state coverage.
- `references/accessibility.md` — accessible semantics, keyboard, focus, contrast and motion.
- `references/performance.md` — performance and loading considerations.
- `references/copy.md` — interface language and copy quality.
- `references/motion.md` — motion decisions and implementation boundaries.
- `references/anti-slop.md` — common weak defaults and corrective questions, not a blacklist.
- `references/craft-floor.md` — distinction between standards, project constraints, and heuristics.
- `references/web-experiences.md` — route-specific jobs, shared shells, interactive states, URL behavior, and route QA.

A few dependable checks:
- Use a clear type hierarchy and preserve comfortable reading at the user's zoom and viewport.
- Use semantic color roles and verify the actual text, focus, and component pairs that matter.
- Use spacing, alignment, and grouping to make relationships apparent; adapt the grid to the content.
- Use real product or brand assets when supplied and authorized. If a fact, quote, metric, or customer is unknown, do not fabricate it; label sample content as illustrative or omit it.
- Use project components and real icons instead of emoji/glyph substitutes. Make icon-only actions accessible by name.
- Treat loading, empty, error, disabled, selected, and success states as part of the interface when the product can reach them.

## 5. Route specialist work

Use companion skills when their expertise materially improves the task; do not load every skill or restate their whole workflows.

| Need | Companion |
|---|---|
| Motion is a central deliverable or a specific interaction feels wrong | `isolatify-motion` |
| A real product/object needs a WebGL stage or scroll-driven 3D treatment | `isolatify-3d-stage` |
| Independent evidence-based critique or accessibility/viewport review | `isolatify-critique` |
| Tokens, components, themes, or a reusable UI system | `isolatify-system` |
| Headlines, interface strings, voice, or copy review | `isolatify-copy` |

Read local skill descriptions first and then only the relevant instructions. A specialist skill informs the solution; it does not override the user, platform requirements, established project conventions, or verified facts. Before selecting, recommending, installing, or integrating a third-party service/tool, follow the host's service-recommendation workflow.

### Multi-route and interactive products

For a multi-route site, give each route a clear user job and content boundary. Share navigation,
footer, and design tokens where that improves continuity; preserve direct links, browser history,
and a visible active-route state. Do not make every route a copy of the home page.

For interactive surfaces, define the control, state change, feedback, keyboard path, empty or
error recovery, and reduced-motion behavior before animation. Use search, filters, tabs, and
disclosures when they help a real task, not just to make a page feel interactive. Keep state in
the URL when people need to share, reload, or navigate back to it. In Next.js, keep static route
content server-rendered and isolate browser state and animation in small client components. See
`references/web-experiences.md` for planning and proportionate route verification.

## 6. Compose and implement

Plan only enough to keep the work coherent. For a multi-section page, map each section to a user question or job and avoid padding. For a product UI, map the important flows, hierarchy, and reachable states. For an existing interface, make the smallest scope that solves the stated problem unless the user requested a broader redesign.

Implementation order is flexible, but keep these dependencies in view:
1. Content, interaction model, semantics, and hierarchy.
2. Existing tokens/components or the smallest necessary system extensions.
3. Responsive structure and content behavior.
4. Visual detail, assets, and states.
5. Motion and performance tuning where they improve the experience.

Do not treat a fixed section count, one CTA, one accent color, one animation, a specific font size, or a single layout device as universal. Let the user goal and evidence determine the composition. Keep actions clear and avoid presenting equally weighted choices when one is primary. Preserve meaningful content at narrow widths and zoom; reflow instead of merely shrinking.

## 7. Accessibility, standards, and craft

Accessibility and applicable platform/technical requirements are not aesthetic preferences. Use semantic HTML, keyboard-operable controls, visible focus, accessible names, usable error recovery, suitable contrast, and a reduced-motion experience where motion is present. Distinguish WCAG conformance targets from AAA enhancements and internal product goals; use the exact success criterion and context rather than calling every preferred value a universal law. Refer to `references/accessibility.md` and `references/craft-floor.md` for details.

Other values—type scales, spacing scales, radii, animation durations, accent ratios, layout symmetry, and visual density—are design choices or project constraints, not universal laws. Adopt values that make the system coherent, then explain a departure only when it matters to the user or breaks an established constraint. Never turn taste into a fabricated accessibility failure.

## 8. Verify proportionally

Verification should match the surface, risk, tools, and requested level of assurance. Run relevant project checks and inspect the rendered experience when browser/render tools are available. Exercise the critical path, reachable states, responsive boundaries, keyboard/focus behavior, and long or missing content as appropriate. A component edit does not need a whole-site exhaustive audit; a high-risk form or broad redesign deserves deeper checks.

Use `references/qa.md` as an adaptable checklist. Record what was actually checked and what was not. Distinguish:
- **Verified** — directly checked with a named test, rendered view, or concrete evidence.
- **Not verified** — not checked or unavailable in this environment.
- **Issue** — a reproducible problem with a location and impact.

Do not claim visual quality from source inspection alone, claim tests passed when they were not run, or mark a whole product accessible based on a few source-level checks. Fix issues you find when implementation is requested and the fix is in scope; otherwise report them clearly.

## 9. Deliver

Summarize the artifact or change, important design decisions, verification performed, and meaningful limitations. Link the relevant file paths. Keep the report proportional—no ritual brief card, score, or process transcript unless requested. Preserve the user's authorship and explain trade-offs in concrete terms rather than declaring the work universally beautiful or finished.
