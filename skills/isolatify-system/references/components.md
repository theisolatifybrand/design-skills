# Components

A component spec makes a reusable part easier to build and maintain. Scale documentation to the component's reuse, complexity, risk, and team workflow. A one-off element does not need a library-level specification.

## 1. A useful specification

Use the parts that clarify implementation:

| Topic | Useful questions |
|---|---|
| Purpose | What task does it support? What is out of scope? |
| Anatomy | Which parts are required, optional, or conditional? |
| Variants | Which real use cases justify a variant? |
| API | What props, events, defaults, and controlled/uncontrolled behavior apply? |
| States | Which states are reachable and relevant? |
| Behavior | How do pointer, keyboard, touch, and responsive behavior work? |
| Accessibility | What semantics, names, focus behavior, and announcements are needed? |
| Content | What should labels, errors, and empty content communicate? |
| Usage | When should this component be used, and what alternatives fit? |
| Evidence | What was tested, and what remains unverified? |

For interactive controls, specify what happens—not only what a screenshot looks like. Include code examples or visual states when they answer a real implementation question.

## 2. Example: a button spec

This is illustrative. Adapt sizes, variants, and behavior to the product and applicable platform or accessibility requirements.

```text
Purpose
  Performs an action; use a link for navigation unless the platform or application pattern says otherwise.

Anatomy
  Button container; optional leading/trailing icon; visible label.

Variants
  Add emphasis or destructive variants only when they represent distinct action roles.

API
  Define type, disabled/loading behavior, and any icon slots needed by the implementation.

States
  Default, focus-visible, active, disabled, loading, and any product-specific states.
  Hover only where supported by the input method.

Behavior
  Keep action feedback clear and prevent unintended duplicate submissions where relevant.
  Avoid layout shifts if label or progress content changes.

Accessibility
  Use the appropriate native or semantic control, provide a visible focus indicator,
  and ensure the accessible name communicates the action. Icon-only controls need a name.
```

The product may use different labels, sizes, emphasis, or state treatment. Do not truncate an accessible name or silently hide the action's meaning.

## 3. Variants, sizes, and states

Variants represent meaningful product distinctions; sizes represent layout or density needs; states represent runtime conditions. Keep axes distinct when it improves clarity, but do not create a variant or prop for every styling difference. Remove options that have no real use case.

For complex components, a state matrix can document only relevant combinations:

| State | Visible treatment | Behavior / evidence |
|---|---|---|
| Focus-visible |  |  |
| Loading |  |  |
| Disabled |  |  |
| Error or success |  |  |

A complete cross-product of states is usually unnecessary. Account for overlaps only where they can occur and affect behavior. Ensure visual state matches the actual application state.

## 4. Data views

Depending on what the view owns, consider loading, empty, filtered-empty, error, partial, stale, permission-limited, and unusually large data. Specify a state only when the component or its parent is responsible for it.

- Empty content should orient the person and provide a next step when one exists.
- Loading feedback should reflect real work; a skeleton is useful when it preserves a meaningful layout.
- Errors should explain the problem and offer recovery where possible.
- Partial data should communicate relevant gaps without hiding available results.
- Large-data strategies such as pagination or virtualization should follow observed data volume and performance needs.

## 5. Documentation and composition

Choose an order that makes the component easy for the team to find and use; a shared index can help a larger library. A component page may include purpose, anatomy, examples, behavior, accessibility, and related patterns. Keep documentation synchronized with implementation.

Composition depends on the design system. Components may use nested components when ownership and styling remain clear. Prefer semantic tokens when a system has them; a justified one-off value is better than a misleading token. Page-level layout, density, color theme, or type may be inherited, exposed through supported variants, or owned locally depending on the architecture.

## 6. Evolving a component

Consider compatibility with existing consumers. Additive API changes can be lower risk, but are not automatically safe; aliases, deprecation, migration, and removal depend on the project's versioning and release policy. For broad migrations, identify consumers and provide tests, codemods, or staged changes as useful. Separate migration from redesign when that makes risk easier to manage, or combine them when a clear test plan exists.

## Check

1. Is the spec proportional to the component's reuse, complexity, and risk?
2. Are variants and states tied to real uses and reachable behavior?
3. Are semantics, keyboard/focus, accessible naming, and input behavior addressed where applicable?
4. Do content and data states help people continue or recover?
5. Does the documentation match the implementation and project conventions?
6. Are compatibility and testing needs clear for changes to a shared component?
7. Are untested behaviors identified instead of implied to have passed?
