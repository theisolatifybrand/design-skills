# Interface states

A useful interface is more than its default view, but not every feature needs every possible state. Identify the states that the code or product can reach, the states likely to occur, and the states that matter for this change. Do not fabricate a state solely to complete a checklist; report a meaningful missing product behavior as a gap rather than silently expanding scope.

State guidance is about coverage, not a fixed number of states or visual recipe. See `craft-floor.md` for applicable accessibility and usability distinctions.

## 1. Identify relevant states

Depending on the feature, consider:

- data: loading, empty, error, partial, stale, offline, or a typical result;
- content variation: one item, a long label, a large collection, missing optional values, localized text;
- interaction: focus, hover where supported, pressed, selected, expanded, disabled, or read-only;
- account/system: permission, role, plan, feature availability, or network state;
- completion and recovery: success, undo, retry, validation, or cancellation.

Use only the combinations the product can reach or the design needs to specify. Avoid building a full cross-product of unrelated axes. Keep visual states aligned with actual application state so animation or styling cannot falsely imply success, failure, or completion.

## 2. Decide what should be visible

For each relevant state, ask:

- What does the person need to understand now?
- Can they continue, retry, cancel, or recover?
- Is important context retained, including entered data?
- Does a loading or success state communicate a real condition?
- Is state exposed to keyboard and assistive technology where needed?

A concise matrix can help when several controls or data views are in scope:

| Component / data view | Relevant state | Expected behavior or content | Evidence / status |
|---|---|---|---|
| Example control | Disabled | Explain or expose why unavailable when needed | Verified / not verified |
| Example list | Empty | Orient the user and provide a useful next step | Verified / not verified |

This table is an optional aid. Skip it for a small change when the relevant states are obvious.

## 3. Content and feedback

- Empty states should explain the situation and next step when one exists. Do not rely on an illustration alone to convey an action.
- Loading feedback should correspond to work actually underway. A skeleton can fit a stable layout; a progress indicator should not imply progress that is not measured.
- Errors should identify the problem clearly and offer recovery when possible. Apology, reassurance, and technical detail depend on the context.
- Partial results should make meaningful missing portions discoverable without obscuring the content that did load.
- Success feedback should match what actually completed. A toast can supplement, not contradict, the lasting product state.
- Destructive or consequential actions need an appropriate protection or recovery pattern based on risk; not all actions need a confirmation dialog.

## 4. Test proportionally

Use reachable paths, test fixtures, browser tools, or a temporary harness according to the scope. A test fixture should exercise the real component through an existing props, mock, or data seam when possible; do not fork production behavior just to stage a screenshot. Keep temporary QA surfaces out of the deliverable unless the user requests them.

Push realistic edge cases when they can affect layout or behavior: long names, URLs, localized text, empty and unusually large collections, missing fields, large values, or bidirectional content. Choose cases that fit the product and report what was not tested. Do not require the same invented string catalogue for every component.

For visual alternatives, compare only when a real design choice is unresolved. Vary a meaningful axis, explain trade-offs, and preserve the selected direction; producing three options is not a mandatory ritual.

## 5. Check

1. Which states can the product reach, and which are relevant to this task?
2. Are loading, empty, error, disabled, success, or recovery cases handled where applicable?
3. Is feedback truthful, useful, and consistent with the actual system state?
4. Are user-entered data and context preserved through errors where appropriate?
5. Were plausible content, locale, and quantity edge cases checked where they could cause failure?
6. Are missing or untested states identified without claiming coverage that did not happen?
