# Accessibility audit

Report against the criterion, never against taste. Every finding cites a WCAG 2.2 success
criterion, the number it misses, and the user it fails.

## 1. The POUR walk

Work the four principles in order. Each is a set of checks, not a vibe.

| Principle | Ask | Look at |
|---|---|---|
| **Perceivable** | Can it be seen and heard? | Contrast pairs, alt text, headings, labels, captions, colour as the only cue |
| **Operable** | Can it be driven? | Keyboard order, focus ring, targets, drag alternatives, timeouts, motion |
| **Understandable** | Can it be predicted? | Labels, errors, consistent navigation, language, one name per thing |
| **Robust** | Does it survive the machine? | Native elements, roles and names, live regions, zoom, forced colours |

## 2. The criterion table

| Criterion | Requirement | The number |
|---|---|---|
| **1.4.3** Contrast (minimum) | Text against its rendered background | 4.5:1 body; 3:1 large (24px, or 18.67px bold) |
| **1.4.11** Non-text contrast | UI boundaries, states, icons, meaningful graphics | 3:1 |
| **2.4.13** Focus appearance | A focus indicator that is actually visible | 2px solid perimeter at 3:1 against every adjacent colour |
| **1.4.4** Resize text | Text scales without loss | 200%, no clipping |
| **1.4.10** Reflow | Content reflows to a narrow viewport | 320px wide, no horizontal scroll |
| **2.4.11** Focus not obscured | The focused element is never hidden | Sticky chrome must not cover it; `scroll-padding` |
| **2.5.8** Target size (minimum) | Pointer targets are big enough | 24×24px, or 20px with a 4px gap to its neighbours |
| **2.5.5** Target size (enhanced) | The comfortable size | 44×44px. Aim 44 on touch, 40×40 on desktop |
| **2.5.7** Dragging movements | A single-pointer alternative exists | Every drag has a button or click path |
| **2.5.1** Pointer gestures | No multipoint-only gesture | Pinch, two-finger and path gestures need an alternative |
| **2.2.2** Pause, stop, hide | Moving or auto-updating content can be stopped | Anything moving longer than 5s needs a pause |
| **1.4.1** Use of colour | Colour is never the only carrier | Add an icon, a label or an underline |

Exempt from contrast: disabled controls, logos, and purely decorative text. Still aim for
APCA Lc 30 on placeholders, so the field's purpose is visible.

## 3. Keyboard and focus walk

1. Put the pointer away. Start at the top of the page.
2. Tab through everything. The order follows the visual order, and nothing focusable is
   hidden, skipped or duplicated.
3. Look at the ring on every stop. It is visible on every background it crosses, at 3:1,
   with a 2px perimeter and an offset. `outline: none` with no replacement is critical.
4. Reach every pointer path from the keyboard: menus, tabs, dialogs, drawers, carousels,
   custom selects, date pickers, drag handles, canvas interactions.
5. Escape dismisses the last opened layer, and only that layer. Enter and Space activate.
   Arrow keys move inside composite widgets.
6. A dialog traps Tab, is named, and returns focus to its trigger on close. The background
   is inert while it is open.
7. Only `tabindex="0"` and `-1` exist. Positive values are a finding.
8. A scroll container with no focusable child is reachable with `tabindex="0"`, a role and
   a name.
9. On a route change, `document.title` updates and focus moves to the heading or main
   region.
10. The skip link works, and targets the main region.

## 4. Forms walk

- Every input has a real label, associated by `for` or wrapping. A placeholder is never a
  label.
- The label and the control share one hit target. Decorative layers take
  `pointer-events: none`.
- `name`, `type`, `autocomplete` and `inputmode` are set, so autofill and the right keyboard
  work.
- Paste is never blocked. Password managers work.
- Validation runs on submit, not on the first keystroke. Submit is never pre-disabled until
  the form is valid.
- A failing field gets `aria-invalid="true"`, `aria-describedby` pointing at the message,
  and focus moves to the first invalid field.
- Every entered value survives a failed submit.
- Input text renders at 16px on mobile, or Safari zooms the page.
- The error message says what to do, next to the field, with no blame.

## 5. Names and announcements

- Icon-only controls have `aria-label` naming the action ("Delete project", not "Trash").
- The visible label text appears inside the accessible name. A mismatch is a finding.
- Decorative images have `alt=""`. Informative images describe meaning. Functional images
  describe the action. Never `aria-hidden` on a focusable ancestor.
- `role="status"` (polite) for toasts and untied updates. `role="alert"` for urgent untied
  errors only, never for success.
- The live region is mounted before its text is updated. A region mounted with its text
  announces nothing.
- A toast with an action, or with an error, never auto-dismisses.
- One `<main>`, headings in order, each heading describing its section.

## 6. The severity ladder

Tie each level to the criterion, and say which user is blocked.

| Level | Means | Examples |
|---|---|---|
| **Critical** | Blocks access for a group of users; no workaround | No keyboard path to the primary action; unlabelled required field; contrast failure on body text; a dialog with no way out |
| **Major** | Significant difficulty; a workaround exists but costs | Focus ring missing on secondary controls; target under 24×24; error announced after the field loses focus; 320px overflow on one section |
| **Minor** | Workaround exists and is cheap | Heading level skipped; alt text present but unhelpful; inconsistent announcement politeness |
| **Enhancement** | Not a failure; a better experience | 44px targets where 24 passes; `aria-describedby` hints on a clear form |

Each finding carries: description, location, criterion, severity, impact on a specific user,
remediation, and a short code example in the project's own system.

## 7. What must be said

- Which checks were run, and how. "Keyboard walk in Chromium at 1440" is evidence. "Looks
  accessible" is not.
- Which assistive technology was not tested. Name it as `Not verified`.
- Whether the audit covered the states behind a click, not only the default screen.
- That an automated scan finds a fraction of this list, and a clean scan is not a pass.

## Check

1. POUR walked in order, all four principles covered.
2. Every criterion in the table checked, with its number quoted.
3. Keyboard walk done with the pointer away, from the top of the page.
4. Focus ring inspected on every stop and against every background it crosses.
5. Every pointer path tested for a keyboard equivalent.
6. Forms walked: labels, autofill, paste, submit validation, error association, value kept.
7. Names and announcements verified, including the live region mount order.
8. Each finding carries criterion, severity, impact, fix and a code example.
9. A clean automatic scan was not treated as a pass.
10. Untested assistive technology reported as `Not verified`.
