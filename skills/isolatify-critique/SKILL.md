---
name: isolatify-critique
description: "Review an existing interface, page, component, design system, screenshot, or change for usability, visual craft, accessibility, and consistency. Use when asked to critique, audit, verify, compare, or explain what feels wrong. Establishes scope, gathers appropriate evidence, distinguishes requirements from heuristics, ranks concrete findings, and clearly marks what was not verified. Read-only unless fixes are also requested."
license: MIT
compatibility: "Any agent that reads SKILL.md. Screenshots, URLs, repositories, and source code are reviewable input."
metadata:
  version: "3.0.0"
  author: "Isolatify"
  homepage: "https://github.com/theisolatifybrand/design-skills"
---

# Isolatify Critique

A useful critique explains what a person can or cannot do, understand, trust, or perceive—and points to evidence. It is not a contest of personal preferences or a search for a predetermined number of defects.

Review the artifact against its purpose, users, brand, platform, accessibility target, and project conventions. Use the applicable `../isolatify-design/references/craft-floor.md` guidance to distinguish standards and constraints from heuristics. Treat visual distinctiveness as contextual: familiar patterns may be right; novel patterns may be right when their purpose and usability are clear.

## 1. Set scope and evidence

Identify the inspected artifact (route, screen, component, file, diff, or capture), the user's goal if known, and what evidence is available. Inspect the repository's tokens and conventions when reviewing code. Use the project, prompt, and supplied assets before asking questions. Ask a concise clarification only if the evaluation depends on missing context.

Choose a review depth that matches the request:

| Review | Good for | Evidence examples |
|---|---|---|
| **Screen/flow critique** | Hierarchy, comprehension, affordances, states | Rendered screens, task path, component states |
| **Change review** | Regressions and quality of a specific diff | Diff, related components, tests, rendered result |
| **Viewport/responsive review** | Reflow, wrapping, clipping, interaction changes | Relevant widths, zoom, long/missing content |
| **Accessibility review** | Specific WCAG criteria and barriers | Keyboard path, semantics, contrast, screen-reader/browser evidence as available |

Do not silently claim to have reviewed more than the supplied or inspected scope. Source-only inspection can identify source issues; it cannot prove the rendered experience. A screenshot can show visual behavior but not prove the full keyboard or screen-reader path.

## 2. Review dimensions

Use only the dimensions relevant to the artifact. For a broad review, consider:

1. **Task and hierarchy:** Is the main job understandable and is the next action discoverable?
2. **Content and language:** Are terms, instructions, proof, and errors clear and truthful?
3. **Layout and responsive behavior:** Do grouping, alignment, density, and content adaptation hold up?
4. **Typography and color:** Are reading, hierarchy, contrast, and semantic roles appropriate?
5. **Interaction and states:** Are affordances, feedback, recovery, and state changes understandable? For a multi-route surface, are destinations, active-route indication, and relevant direct-link or back/forward behavior clear?
6. **Accessibility:** Which applicable requirements or user needs were checked, and how?
7. **Visual craft and motion:** Do material, depth, icons, transitions, and animation serve this context?

Do not force all dimensions into a small component review. Do not use numeric taste/slop scores unless the user explicitly requests a rubric-based score; if scoring, define criteria, evidence, and limits.

## 3. Classify findings accurately

| Kind | How to report |
|---|---|
| **Verified requirement failure** | Name the applicable criterion, level/source, location, evidence, and impact. |
| **Project inconsistency** | Cite the established token/component/convention and the inconsistent instance. |
| **Usability or content issue** | Describe the task impact and the observable interaction or text. |
| **Heuristic / recommendation** | Label it as a recommendation, explain why it may help this audience, and preserve alternatives. |
| **Not verified** | State what could not be checked; do not present it as a pass or defect. |

Use a severity scale only to help prioritize, not to exaggerate:

- **High:** a critical task is blocked or seriously misleading, a serious safety/data/accessibility risk exists, or a verified requirement is violated.
- **Medium:** the issue materially impairs comprehension, efficiency, recovery, or consistency.
- **Low:** localized refinement with limited user impact.

Severity depends on context and reach. A visual preference alone is not a high-severity issue. Do not invent findings to fill a quota.

## 4. Findings format

For each concrete issue, include:

```text
Severity · Domain · Location
Observed: <what the artifact actually does>
Impact: <who/what is affected and how>
Recommendation: <smallest useful change, or options if trade-offs exist>
Evidence: <render, test, code line, criterion, or “not verified”>
```

Combine repeated symptoms when one shared cause explains them. Cite `path:line` for code or route/viewport/state for visual findings. Keep recommendations in the project's conventions. For a read-only request, do not edit; if implementation is also requested, fix in-scope findings and rerun appropriate checks.

## 5. Verification and verdict

State the scope and methods used. Report checks as **Verified**, **Not verified**, or **Issue**. Relevant checks may include:

- rendered review at supported sizes and meaningful breakpoint transitions;
- realistic, long, missing, empty, error, and loading content where reachable;
- keyboard navigation, visible focus, names, state exposure, and recovery;
- contrast measurement against applicable criteria;
- reduced-motion behavior when motion is present;
- relevant tests/build/lint and runtime console checks.

Use **Block** only when the reviewed scope has a confirmed critical barrier, serious risk, or verified applicable requirement failure. Use **Approve for the stated scope** when no blocking issues were found in the evidence gathered. If meaningful checks were unavailable, report **Limited review** rather than implying comprehensive approval. A clean craft review does not establish conversion, product value, or full accessibility conformance.

## 6. Report

Keep the report proportional:

1. **Scope and evidence** — artifact and methods.
2. **Prioritized findings** — concrete, located, and evidence-backed.
3. **Not verified** — important gaps in coverage.
4. **Verdict or next step** — qualified to the scope.

Reference files offer detailed methods. Read them only when relevant:

- `references/rubric.md` — taste/craft assessment and context trade-offs.
- `references/accessibility-audit.md` — criterion-led accessibility review.
- `references/viewport-audit.md` — responsive and content stress cases.
- `references/craft-review.md` — visual craft and source review.
