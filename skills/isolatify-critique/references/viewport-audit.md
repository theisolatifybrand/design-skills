# Viewport audit

A sweep, not a redesign. The job is to find where the layout breaks, repair the shared
cause once, and show before and after at every width. Nothing else.

## 1. Set the surface

List every route to check, and put the states behind one click on the list too. A layout
rarely breaks on its default state.

- Menus, at the widths that show the menu button rather than the full navigation.
- Dialogs, drawers, popovers, sheets, tooltips, toasts.
- Tables with a seeded, long data set; long labels; the empty table.
- Cookie bars, banners, sticky bars, chat widgets.
- The form with a validation error, and with a very long value in every field.
- 404 and any full-page notice.

## 2. The width matrix

Widths are content crossings, not devices. Take the project's own breakpoints and test
**both sides of each**: the breakpoint itself, and one pixel less.

| Width | Why |
|---|---|
| Every project breakpoint, and each one minus 1px | Where the layout is most squeezed or most stretched |
| 320 | WCAG reflow floor. No horizontal scroll allowed |
| 390 | The common phone |
| 768 | The common tablet, portrait |
| 1440 | The common laptop |
| 1920 | The half-empty wide window |
| 844 × 390 | Landscape phone, where vertical space disappears |
| 200% zoom at 1440 | Text resize, which behaves like a much narrower viewport |

Use realistic heights. A 600px-tall desktop window shows different failures from a 1080px
one: sticky chrome eats more, and the fold lands in a different place.

## 3. The sweep

1. Take each route at each width.
2. Sweep **every 40px** from top to bottom of the page, looking for sideways scroll: a
   horizontal scrollbar, a scrollbar that appears and disappears, or any element crossing
   the viewport edge.
3. Note any element that leaves its container: a card that overflows its grid, a label that
   breaks out of a button, a table cell that pushes the row wide.
4. Look at both ends of every band on every route — the first screen and the last.
5. Repeat with the states from section 1 open.

Elements that legitimately cross the edge: an intentional full-bleed image, a marquee, a
decorative shape with `overflow: hidden` on its container. Everything else is a finding.

## 4. Broken or awkward

| Class | Definition | Report as |
|---|---|---|
| **Broken** | Unreadable, unreachable, overlapping, clipped, or forces sideways scroll | HIGH |
| **Awkward** | It works, but a person notices: a wrapped label, a lone card on its own row, one word per line, a half-empty wide window | MEDIUM or LOW by reach |
| **Not a finding** | "Feels tight", "feels empty", a preference about spacing | Not reported |

The distinction matters: broken blocks work and cannot be waived. Awkward is a craft
decision and can be accepted with a reason.

## 5. Repair, never redesign

Fix the cause, at the narrowest level that holds.

| Tool | Use |
|---|---|
| Constraints | `max-width` with `min-height`; let content grow, never fix a height on a text box |
| Shrinking tracks | `minmax(0, 1fr)` for text and table tracks; `min-width: 0` on shrinking text children; `flex-shrink: 0` on icons, avatars and checkboxes |
| Wrapping | `overflow-wrap: anywhere` for IDs and URLs; `text-wrap: pretty` on paragraphs; `nowrap` on badges only |
| Scroll containers | A table scrolls inside its own container with `scroll-padding-inline`, never the page |
| Moving a breakpoint | Put the breakpoint where the content stops fitting, not where a device list says |
| Stacking | Change the composition at the narrow width — do not scale the wide one down |
| Viewport units | `100dvh` for full-height sections, `100%` instead of `100vw` |
| Sticky offset | `scroll-padding-block-start` equal to the header height, so focused content is not hidden |
| Safe areas | `viewport-fit=cover` plus insets, so controls float inside the screen |

## 6. Forbidden fixes

These hide the symptom and create a new one. Never propose them:

- `overflow-x: hidden` on the root, or on any ancestor of the broken element.
- `display: none` on content that then cannot be reached at all.
- Smaller text, a smaller zoom, or `transform: scale()` to make it fit.
- `user-scalable=no`, `maximum-scale=1`, or any other block on zoom.
- A breakpoint named after a device instead of the content.
- Deleting the content instead of re-composing it. Cutting a section is a design decision
  the user must make, not a layout repair.

## 7. Evidence

The sweep is only useful with proof.

1. Capture the before at every width that failed, with the failing element visible.
2. Fix the shared cause once. One fix per root cause, not per instance.
3. Re-check **every** width, not only the one that failed. Layout fixes move failures.
4. Capture the after, matching the framing of the before.
5. Leave a regression guard where the project supports one: an overflow test, a visual
   snapshot, or a documented width list in the review.
6. Report scope, what was fixed, what was left, what was not looked at, and whether the
   working tree is uncommitted.

## Report template

```
SCOPE      <routes> × <widths> × <states>
BROKEN     <route> @ <width> — <element> — <severity>
AWKWARD    <route> @ <width> — <what a person notices>
FIXED      <root cause> — <file:line> — re-checked at <widths>
LEFT       <finding kept, with the reason it was accepted>
NOT LOOKED <route or state, with why>
EVIDENCE   before <n> captures, after <n> captures
TREE       committed | uncommitted
```

One row per root cause, not per instance. The report is short by design: the captures carry
the detail.

## Check

1. Routes and one-click states listed before the sweep started.
2. Every project breakpoint tested at N and N−1.
3. 320, 390, 768, 1440, 1920, landscape phone and 200% zoom covered.
4. 40px sweep run for sideways scroll and edge crossings.
5. Every failure classified broken or awkward, with the severity that follows.
6. Every fix uses a repair tool, never a forbidden one.
7. One fix per root cause, applied at the shared level.
8. Every width re-checked after the fix.
9. Before and after captured at matching framing.
10. Report names scope, fixed, left, not looked at, and uncommitted state.
