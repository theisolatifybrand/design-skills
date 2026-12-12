# Components

This file decides what a component spec must contain before a component is allowed into a
system: the eight sections, the state matrix, the rules for variants, and the path for
changing a component people already use. Values come from
`../../isolatify-design/references/craft-floor.md`.

## 1. The eight sections

Every component is documented in this order. Skip a section and the component is not done.

| # | Section | Must answer |
|---|---|---|
| 1 | **Overview** | What it is for, and what it is *not* for |
| 2 | **Anatomy** | Every part, named, required or optional |
| 3 | **Variants** | Size, emphasis, layout — and why each exists |
| 4 | **Props API** | Name, type, default, description, required |
| 5 | **States** | Every state the code can reach, visual and behavioural |
| 6 | **Behaviour** | Interaction, animation, responsive rules, edge cases |
| 7 | **Accessibility** | Role, keyboard, screen reader, focus management |
| 8 | **Usage** | Do and don't, content rules, related components |

Specify behaviour, not appearance. A screenshot is not a spec: it cannot say what happens on
Enter, in a loading state, or with a 64-character label.

## 2. A filled example

```
Button

Overview
  Use for an action that changes state. Not for navigation — use a link.
  One solid button per view.

Anatomy
  [container] > [icon?] [label] [spinner?]
  Icon optional, label required, spinner replaces the icon while loading.

Variants
  emphasis: solid | outline | ghost | danger
  size: sm 32px | md 40px | lg 48px
  icon: none | leading | trailing | icon-only

Props API
  variant    "solid" | "outline" | "ghost" | "danger"   default "solid"   required
  size       "sm" | "md" | "lg"                          default "md"
  loading    boolean                                     default false
  disabled   boolean                                     default false
  icon       ReactNode                                   optional
  type       "button" | "submit"                         default "button"

States
  default, hover (hover-capable only), focus-visible, active (scale 0.96, 150ms),
  disabled, loading, success (brief, optional), error (only for submit failures)
  Loading keeps the label and blocks the second click; it never resizes the button.

Behaviour
  Press feedback on pointer-down, not on release. Width follows the label; no fixed width.
  Full width only in a narrow form. Never wrap the label; truncate the accessible name never.

Accessibility
  <button>. Icon-only needs aria-label naming the action. Focus ring 2px + 2px offset at
  3:1. Focus is not moved on success. Disabled uses the native attribute, not aria-disabled,
  unless the control must stay focusable to explain why.

Usage
  Do: "Publish", "Delete project". Don't: "Submit", "OK", "Click here".
```

## 3. Variants, sizes and states are three axes

- **Variant** is a design decision the product makes: solid, outline, ghost, danger.
- **Size** is a density decision: sm, md, lg. Three is enough; a fourth needs a reason.
- **State** is a runtime fact: hover, focus, disabled, loading, error.

Do not encode a state as a variant (`variant="disabled"`). Do not encode a variant as a prop
that only changes one colour. If two variants differ by one token, they are one variant and
two tokens.

Three candidates on one axis is the exploration rule: build three positions on the same axis
(structure, density or emphasis), name them for the direction (`Quiet`, `Editorial`, `Dense`),
show the trade-offs, and promote one.

## 4. The state matrix

For every control, fill this grid. A cell that is not specified is a bug waiting for a
screenshot.

| State | Background | Text | Border | Shadow | Icon |
|---|---|---|---|---|---|
| Default | | | | | |
| Hover (hover-capable only) | | | | | |
| Focus-visible | | | | | |
| Active / pressed | | | | | |
| Selected / checked | | | | | |
| Expanded | | | | | |
| Disabled | | | | | |
| Loading | | | | | |
| Error | | | | | |
| Success | | | | | |
| Read-only | | | | | |

Priority when two states overlap:
`disabled > loading > active > focus > hover > default`.

Rules:

- Hover styles sit behind `@media (hover: hover)`. Touch devices latch `:hover`.
- Focus is `:focus-visible`, never removed without a replacement, always at 3:1.
- Press feedback is a small scale (0.96) over about 150ms, `:not(:disabled)` only.
- Loading must not change the component's size.
- Disabled is the native attribute unless the control must stay focusable to explain itself.
- Every animated state change leaves a static cue, so the state is readable without motion.

## 5. Data views

Any component that renders fetched data also owns these states:

| State | Must show |
|---|---|
| Loading | A skeleton shaped like the real layout, not a spinner in the middle |
| Empty (first run) | What this is, and one action to start |
| Empty (filtered) | The query that returned nothing, and the exit |
| Error | What failed, and the recovery next to it |
| Partial | What loaded, what is still pending |
| Stale / refetching | A quiet indicator that does not clear the old data |
| One item | No plural logic crashing, no "1 items" |
| Long set | Pagination or virtualisation, tested with 1,000 rows |
| Permission denied | What is missing, and who can grant it |

A state the code cannot reach is not a state. List it as missing; do not build a branch no
data can produce.

## 6. Documentation page

Each component page follows the same order: problem, solution, anatomy, variants, behaviour,
good and bad examples, accessibility, related patterns. Each pattern page follows: problem,
solution, anatomy, variants, behaviour, good and bad examples, accessibility, related.

A foundations page follows: purpose, principles, rules, examples, exceptions.

One page per component, reachable from one index. A component with no page does not exist.

## 7. Changing a component in use

People already depend on it. Change it in this order:

1. **Add.** A new prop, a new variant, a new slot. Additive changes are safe.
2. **Alias.** Point the old name at the new one. Nothing breaks.
3. **Deprecate.** Mark it in the docs and in code, name the replacement, name the removal
   version. A deprecation without a forward pointer is a deletion.
4. **Migrate.** One consumer at a time, with a before and after you can look at. A codemod
   where the change is mechanical.
5. **Remove.** Only after the deprecation window the governance file states, in its own
   release.

Never migrate and redesign in the same change. Refinement preserves; a redesign replaces.

## 8. Composition rules

- A component may contain other components. It may not restyle them; it passes props.
- Nested radius is `inner = outer − padding`. Past 24px padding, treat the layers as
  separate surfaces with their own radius token.
- Spacing inside a component comes from the spacing scale. A wrapper that only adds a gap is
  a missing layout primitive.
- A component reads semantic tokens only. A component token is for values that must change
  with that component's variant, not for convenience.
- The component never decides page-level density, colour theme or font family. It inherits.

## Check

1. Every component has all eight sections, in order.
2. Every variant exists for a reason you can say in one sentence.
3. The state matrix is filled, and every state is reachable from the code.
4. Hover is gated on a hover-capable pointer; focus is visible at 3:1.
5. Loading does not resize the component; error names the recovery.
6. Data views cover loading, empty, error, partial and the long set.
7. The props API names every prop's type, default and required flag.
8. Icon-only controls have an `aria-label` that names the action.
9. Every component has a documentation page in the standard order.
10. Every deprecation names a replacement and a removal version.
