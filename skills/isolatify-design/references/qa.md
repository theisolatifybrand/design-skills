# QA: verify what matters

QA should match the change's scope, risk, supported environments, and available tools. A small component edit needs focused checks; a broad redesign or consequential flow needs wider coverage. Use this as a menu and record what was actually inspected.

A check that was not performed is **Not verified**, not a pass. Source inspection, automated tests, screenshots, and assistive-technology testing provide different kinds of evidence; do not substitute one for another.

## 1. Set the verification scope

Before testing, identify:

- the changed surface and its dependencies;
- the user's critical task(s) and important failure paths;
- supported viewport, browser, platform, and input modes;
- relevant project checks and accessibility target (if specified);
- the available verification tools and their limitations.

Prefer the smallest useful test set that has a credible chance to catch regressions. Include adjacent screens/components when the changed code is shared.

## 2. Verification menu

### Build and behavior
- Run the relevant project test, type-check, lint, or build command when available.
- Exercise the changed primary path and meaningful alternate/error paths.
- Check that controls expose the correct names, states, and actions; verify focus behavior and keyboard access where relevant.
- Test empty, loading, error, disabled, selected, success, and long-content states only where the feature can reach them.

### Visual and responsive behavior
- Render at the project's supported widths, including a narrow viewport and a wider layout where relevant.
- Inspect breakpoint transitions and content that may wrap, truncate, overflow, or collide.
- Check zoom/reflow according to the applicable WCAG requirement when accessibility is in scope.
- Inspect real assets/fonts and any asynchronous state that changes layout.
- For animation, inspect timing and interruption during the actual interaction; a still frame does not prove motion works.

### Accessibility
- Use semantic/native controls and inspect accessible names, roles, and states.
- Keyboard-test the critical path, visible focus, layers/dialogs, and recovery actions.
- Measure contrast for relevant rendered pairs when required.
- Check the reduced-motion experience when motion is present and relevant.
- Use automated tools as a supplement; they do not establish complete WCAG conformance.

### Runtime/performance
- Check console/runtime errors caused by the change and failed essential requests.
- Inspect media loading, reserved layout space, and performance only to the depth the change warrants.
- If no runtime is available, state that and limit conclusions to source/tests inspected.

## 3. Findings

Make findings reproducible and useful. Include location, observed behavior, impact, and evidence. Separate a confirmed bug from a risk or design preference.

| Severity | Meaning |
|---|---|
| **High** | Blocks a critical task, creates a substantial accessibility/safety/data-loss risk, or violates a verified requirement |
| **Medium** | Materially harms comprehension, efficiency, resilience, or consistency |
| **Low** | Minor polish or localized inconsistency with little task impact |

Severity is contextual. Do not inflate a preference into a high-severity accessibility defect. Do not invent findings to fill a quota. For read-only reviews, report recommendations without editing unless the user also asked for fixes.

## 4. Evidence status

Use explicit, scoped statements:

- **Verified:** “Ran `npm test` in `main/`; validator and installer dry-run passed.”
- **Not verified:** “No browser render was available, so visual layout and interaction were not checked.”
- **Issue:** “At 320 CSS px, the primary action is clipped by the fixed footer (screen capture).”

Do not say “the site is accessible,” “works on mobile,” “all states pass,” or “pixel perfect” based on partial or indirect evidence. Identify the surface and method checked.

## 5. Compact delivery note

For implementation work, report only what is useful:

1. What changed and where.
2. Important design/behavior choices and trade-offs.
3. Checks run and their result.
4. Important checks not run or known limitations.

For a formal audit, state review scope and list findings with evidence and severity. Do not require fixed screenshots/viewports for every task; capture them when visual evidence is useful and tools support it.

## Check

1. Is the test scope proportionate to risk and changed code?
2. Were relevant project checks actually run?
3. Were behavioral and visual claims verified with appropriate evidence?
4. Are unrun checks marked Not verified?
5. Are findings reproducible, scoped, and distinguished from preference?
