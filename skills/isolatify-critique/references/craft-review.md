# Craft review

Use this method when the request calls for visual or product-craft critique. Scale coverage to the scope: a component fix does not need a whole-site audit. Evidence comes before taste. Follow the main `isolatify-critique/SKILL.md` for scope, severity, findings, verdicts, and reporting.

## 1. Establish context

1. Identify the route, component, change, or state being reviewed, plus relevant exclusions.
2. Inspect project conventions, tokens, content, and the requested outcome where available.
3. Identify the interaction mode and what matters to the user; do not impose a universal aesthetic ceiling.
4. Record which evidence is available: source, diff, screenshots, rendered page, device, keyboard, or assistive technology.

## 2. Select relevant lenses

Use only the dimensions that matter for this artifact. These questions can guide the review:

| Lens | Questions and evidence |
|---|---|
| **Accessibility** | Which criteria and user needs apply? Check semantics, keyboard, focus, names, contrast, and relevant motion behavior. Use `accessibility-audit.md`. |
| **Layout** | Does hierarchy and grouping survive relevant widths, zoom, real content, and directionality? Check actual breakpoints and states, not a mandatory device matrix. Use `viewport-audit.md` when responsive review is requested. |
| **Writing** | Are claims supported, terms consistent, labels clear, and errors recoverable? Inspect actual strings and locale context. Use the `isolatify-copy` skill for detailed copy work. |
| **Typography** | Are reading, hierarchy, wrapping, and font behavior appropriate for content, language, and viewport? Check computed values and rendered samples. |
| **Color** | Are roles coherent, relevant rendered contrast pairs checked, and states distinguishable without color alone? Use the design reference `colour.md`. |
| **UI polish** | Do borders, shadows, radii, icons, and states fit the existing system and intended material? Consistency is useful; a fixed number of radii or shadow steps is not a requirement. |
| **Motion** | Does movement help, remain interruptible, and respect user preferences? Use `isolatify-motion` when motion is central. |

The lenses are prompts, not mandatory scorecards. A source-only review cannot prove runtime behavior; a screenshot cannot prove a keyboard or screen-reader path.

## 3. Form findings

A finding should name the observable issue, location, impact, evidence, and a proportionate recommendation. Separate:

- verified failures of applicable accessibility or product requirements;
- inconsistencies with documented project conventions;
- usability or content problems supported by the observed task;
- context-dependent visual or motion recommendations;
- unknowns that are **Not verified**.

Do not report a preferred size, color, layout, or animation as a failure without a standard, project rule, or demonstrated impact. A documented convention may explain a deliberate choice; consider whether it still serves the stated task.

## 4. Prefer the smallest useful correction

Start by checking whether content, state handling, or a simpler value fixes the problem. Reuse an established component or token when appropriate. Add new structure or effects only when needed. This is a decision aid, not a rule that always prefers removal or native defaults over an intentional product design.

Consolidate repeated symptoms when they share a cause. Limit the number of findings to what helps the reader act; prioritize by severity and reach, not by filling a quota.

## 5. Change reviews

For a diff review, identify the base and changed files; do not silently assume `HEAD~1`. Inspect relevant consumers and deleted behavior where practical. Distinguish introduced defects, regressions, and pre-existing issues. Do not edit in a read-only review.

## Check

1. Is the scope clear and the evidence appropriate to each claim?
2. Were only relevant dimensions reviewed?
3. Does each finding distinguish an observed fact from an interpretation or recommendation?
4. Are accessibility and project requirements accurately scoped?
5. Is the recommended change small enough to solve the problem without introducing unnecessary structure?
6. Are untested paths and rendered states marked **Not verified**?
