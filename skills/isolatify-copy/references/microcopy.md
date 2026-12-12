# Microcopy

Use clear, useful language for labels, links, settings, errors, empty states, loading, confirmations, and system messages. Adapt to product voice, risk, platform, and localization. Examples are illustrative; verify product-specific names, formats, and facts.

## 1. Actions and links

Prefer a label that helps people understand the action or destination. A verb plus object is often useful, especially for consequential actions. Short labels such as "Save" or "Next" can be clear when their context makes the result obvious. Keep labels consistent when the same action appears in several places, and distinguish actions with different outcomes.

Links should indicate where they lead. Context can contribute to the link's meaning; unique or descriptive text is especially useful when several links appear together or are read out of context. Use semantic links for navigation and buttons for actions when that matches the platform and implementation.

## 2. Settings and toggles

Make the setting's subject and enabled/disabled behavior clear. A switch may use a persistent setting name plus visible state, while a button may name the action it will perform. Choose the form that matches the control's semantics. Keep supporting explanation where it helps people understand an important consequence.

## 3. Errors and validation

Explain what happened and, when possible, how to recover. Avoid blaming the user. Use validation timing that suits the field and platform; immediate feedback can help some fields and disrupt others.

- Associate an error with the relevant field or action using appropriate semantics.
- Identify invalid fields and provide an accessible, visible description where applicable.
- On submission with multiple errors, consider announcing a summary, moving focus to an error summary or first invalid field, and preserving entered values. Choose behavior that helps users recover without surprise.
- State required formats when they are genuinely needed and match the user's locale; accept flexible input when feasible.
- If the user cannot fix the issue, explain the next route, such as contacting an administrator.
- Offer a recovery action when possible. A message need not prescribe a step the user cannot take.

Examples:

| Situation | Example wording |
|---|---|
| Save failure | "Unable to save. Check your connection and try again." |
| Format guidance | "Enter a date in the format shown." |
| Confirmation | "Delete ‘Q3 report’? This cannot be undone." |

Use real action and data in shipped copy; examples here are not product facts.

## 4. Empty and loading states

An empty state can orient the user and suggest a next step when one exists. A filtered empty result may name the query and make clearing it easy. A permanently empty view or a legitimate zero value may need no onboarding copy. Empty does not automatically mean error.

Loading feedback should reflect real work. A skeleton can preserve a stable layout when content will arrive soon and the shape is meaningful; a spinner, progress indicator, status message, or no indicator may fit better depending on wait and context. Progress should be truthful. Explain what is loading when that detail reduces uncertainty, but do not add a sentence to every routine wait.

## 5. Confirmation, undo, and consequential actions

Choose protection according to impact and reversibility. An undo can be less disruptive for a reversible action; a confirmation can help when the action is consequential or difficult to reverse. A destructive confirmation should identify the object and consequence. Typing a name may suit particularly high-risk actions but is not required for every deletion.

Use clear button labels rather than relying on generic confirmation alone when it could be ambiguous. A destructive visual treatment can help communicate risk, but color should not be the only cue. Keep notifications available long enough to perceive and act when they contain important information; use a durable surface if a transient message could cause loss.

## 6. Names, people, and sample data

Do not present fictional data, people, testimonials, or contact details as real. Use plausible synthetic sample data when useful and label it as illustrative in demos or prototypes. Respect consent and rights for real names, photos, and quotes. Avoid exposing real personal data when a safe sample will serve the purpose.

Use reserved domains such as `.example` for fictional email addresses. Make generated sample quantities and records representative of the product without implying unsupported usage or outcomes.

## 7. Feedback, limits, and permissions

Confirm a change only after the system actually completes it. Name what happened and where it went when that helps the person orient. Routine feedback can be quiet; meaningful milestones may warrant stronger acknowledgment.

For limits or paywalls, explain the current condition and available options accurately. Include plan names, prices, and feature differences only when verified. Explain a restricted feature before asking for an upgrade when the feature's purpose is otherwise unclear.

## 8. Localization and implementation

Use complete translatable messages rather than concatenated fragments where word order or grammar varies. Use locale-aware formatting for dynamic numbers, dates, currency, lists, and plurals. Keep strings in the project's existing localization system. Exact time thresholds for relative versus absolute dates depend on the product and reader expectations.

Place labels and help text where they are associated with their controls. Placeholders can show a useful example but should not be the only label or carry essential instructions.

## Check

1. Are actions, destinations, settings, and enabled states understandable in context?
2. Do errors communicate useful recovery and remain associated with the failure?
3. Do empty and loading states reflect real system conditions?
4. Is protection appropriate to the action's impact and reversibility?
5. Is feedback truthful, perceivable, and available long enough when needed?
6. Are sample data, people, names, and claims represented honestly?
7. Are dynamic values formatted and localized appropriately?
8. Were relevant states and accessibility behaviors actually tested or marked unverified?
