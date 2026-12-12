# Craft review — the procedure

The screen review and the change review share this procedure. Work the seven domains in
order. Collect evidence before you form an opinion, and form the opinion from what you can
show.

## 0. Before you look

1. Resolve the scope and write it down: routes, widths, states, excluded areas.
2. Recon the project: tokens, components, spacing and type scales, libraries, and the
   convention docs (`CONTRIBUTING`, `AGENTS`, `CLAUDE`, Storybook, ADRs). Name the ones you
   found. A documented convention overrides a generic rule.
3. Set the mode (persuade / operate / read / experience) and the ceiling.
4. Take the one-second read: what it feels like, whether the product is identifiable, and
   whether it looks authored or assembled. Write it down before the analysis.

Then work the domains. Each has: what to inspect, what counts as evidence, and the
findings that are most common there.

## 1. Accessibility

Inspect: the DOM, computed focus styles, keyboard order, labels, live regions, the rendered
contrast pairs.

Evidence: a keyboard walk with the actual tab order, a rendered look at the focus ring, the
measured contrast ratio of the rendered pair, and the accessible name of every control.

Common findings: `outline: none` with no replacement, a `<div onClick>`, an icon-only button
with no name, a placeholder used as a label, positive `tabindex`, a dialog that does not
trap or restore focus, a hidden element that still takes focus, a disabled submit that is
blocking validation.

Numbers and the full walk: `accessibility-audit.md`.

## 2. Layout

Inspect: the breakpoint matrix, real content at real lengths, the 320px case, 200% zoom, the
RTL mirror.

Evidence: screenshots at 1440, 768, 390, 320, both sides of every breakpoint, and the
longest real string in the system.

Common findings: a `1fr` track holding text with no `minmax(0, 1fr)`, an ellipsis in a flex
child with no `min-width: 0`, a fixed `height` on a text box, `100vw` or `100vh`,
`overflow-x: hidden` on the root, a device-width breakpoint instead of a content
breakpoint, a sticky header with no `scroll-padding-block-start`, off-scale gaps (37px
beside a 4/8 scale), inner gap larger than the outer gap so grouping reads backwards, one
shared edge abandoned by a 4px drift.

Numbers: the pack's craft floor. Space before borders; between-group gap at least twice the
within-group gap.

## 3. Writing

Inspect: every rendered string, the locale file, error text, empty states, buttons, links,
toggles, confirmations.

Evidence: a string inventory with the existing wording, and the rule it breaks.

Common findings: two names for one object, a button that says "Submit", a link that says
"Learn more" twice, a toggle that describes the OFF state, an error that names no recovery,
a placeholder standing in for an instruction, "oops", "successfully", an exclamation mark
in body copy, a plural built by string concatenation, a date formatted by hand instead of
`Intl`, a marketing claim with no fact behind it.

The copy tell catalogue lives in `isolatify-copy`. Here, report the string and the fix.

## 4. Typography

Inspect: computed font sizes and line-heights, the measure, tracking, numerals, loaded
faces, truncation, the smallest text on the page.

Evidence: computed values, not classes. A rendered look at the longest paragraph and the
narrowest column.

Common findings: body under 16px, a pixel line-height, six or more sizes, 17px next to
16px, measure over 75ch, `text-wrap: balance` on a paragraph, proportional figures in a
counter or a numeric column, a weight below 400 under 18px, a synthesised weight with no
loaded face, an input under 16px on mobile, a line clamp without `-webkit-box`, a truncated
value with no way back, a heading smaller than the body it introduces, a display face that
is Inter, Roboto, Arial or system-ui carrying the brand.

Numbers: 4–6 sizes from one ratio, unitless line-height, display −0.01 to −0.04em, body 0,
caps +0.05 to +0.14em.

## 5. Colour

Inspect: the literal inventory, the token tiers, and the **rendered** pairs — including text
over an image, over a scrim, or over alpha.

Evidence: the measured ratio of the rendered pair, the hex or `oklch` values, and the role
each colour claims.

Common findings: a raw hex in a component where a token exists, primitives referenced
directly, a hue-named semantic token, a status hue within 15° of the accent, a contrast
"fix" that moved the hue instead of the lightness, white on a 500 fill, eight accents, an
accent on every element, pure `#000` and `#fff` with no relationship, a dark theme built by
inverting the light ramp, two theme mechanisms in one project, colour as the only carrier of
meaning, an unmeasured label over a photograph.

Numbers: 4.5:1 body, 3:1 large and non-text UI, 7:1 AAA; ~60/30/10 balance; one accent at
~5% of pixels.

## 6. UI polish

Inspect: radius per role, the elevation ramp, shadows, borders, icon strokes, states,
optical alignment, browser surfaces.

Evidence: computed values and a zoomed look at the edges — the radius seam, the icon
baseline, the card border, the focus ring.

Common findings: one radius on everything, a child radius that is not
`outer − padding`, shadows from more than one direction, a zero-offset coloured halo used
as decoration, a random per-card shadow, an icon set with three stroke weights, emoji or
Unicode glyphs as icons, a hardcoded icon fill, hover styling outside
`@media (hover: hover)`, a component `@media` where a container query belongs, a missing
pressed state, a pressed state at `scale(0.95)`, browser defaults left for scrollbars,
carets, selection or focus rings, `outline` removed with no ring.

Numbers: two or three radii by role, elevation ramp of 3–6 steps, press 0.96–0.97 over
150ms on `:not(:disabled)` only.

## 7. Motion

Inspect: each animation's purpose, duration, easing, origin, interruptibility, and the
reduced-motion path.

Evidence: the computed transition or keyframes, a slow-motion look, and a deliberate
interruption — toggle at 30% and 70%, close while opening, Escape mid-flight.

Common findings: `transition: all`, a 400ms hover, `ease-in` on an entrance, a UI element
over 300ms with no reason, `scale(0)` entry, an anchored popover at `origin: center`,
keyframes on a toggle or a toast, layout properties animated, a scroll fade on every
section, identical section fades, parallax on text, a carousel that moves by itself, no
`prefers-reduced-motion` path, an `isAnimating` guard that drops clicks, a state that waits
for `onAnimationEnd` before it settles.

Values: the pack's motion floor, and `isolatify-motion` for the full method. Deleting the
motion is a valid fix.

## The cheaper-fix ladder

Every "After" must sit as low on this ladder as it can.

1. **Delete.** If removing it loses nothing, it was decoration.
2. **Platform.** Native element, native behaviour, browser default before a custom one.
3. **Reuse.** An existing token, component or pattern before a new one.
4. **Correct the value.** Snap it to the scale, the role, the law.
5. **Add.** A token, a wrapper, an ARIA attribute — last, and named as an addition.

An "After" that adds a wrapper where deletion would do is a finding against the review.

## Consolidation

- One root cause, one finding, every location listed.
- A token or shared-component fix outranks the same symptom in one leaf.
- Cap at 15. Report the widest reach and say what was left.
- A short review is a valid review. So is no findings.

## Change reviews

1. Resolve the target: PR, branch, range, or branch range plus uncommitted work. Never
   silently pick `HEAD~1..HEAD`. Say which you used.
2. Expand to the blast radius: one hop of consumers, a second hop for tokens, themes or
   primitives, five consumers maximum. State the cutoff.
3. Read the removed side of the diff for signals the change deleted — a focus ring, a
   loading state, a label, a rule.
4. Classify each finding by cause, not location: `Introduced`, `Regression`,
   `Pre-existing`.
5. Hold the change to its stated intent, and look for the incomplete change: a new variant
   with no states, a new string missing from the catalogue, a new component with no empty
   or error state, a control added to one sibling only.
6. Never mutate the working tree. A review that edits is not a review.

## What is not a finding

Report none of these:

| Not a finding | Why |
|---|---|
| A value you would have chosen | A preference, not a failure |
| A convention applied consistently (no shadows, 0.95 press everywhere) | Deliberate and coherent |
| A break covered by a stated ranking or brand intent | A defended break — protect it |
| A claim you did not verify | Write `Not verified` in the verification list |
| Expressive choices on an experience or persuade surface | Conviction is the ceiling there |
| A missing framework feature, a missing library, a missing budget | Out of scope; name it once as context |
| "Feels tight", "feels busy", "feels cheap" | Not measurable. Name the measurement instead |

## Check

1. Scope written, with what was excluded.
2. Coverage table filled, one row per domain, `Not reviewed` where honest.
3. Mode and ceiling named before any judgement.
4. Evidence collected per domain before the findings were written.
5. Every row cites a location and shows the before.
6. Every after sits on the cheapest rung that would work.
7. Duplicates merged; cap of 15 respected; blockers included.
8. Nothing from the not-a-finding table was reported.
9. Verification list includes everything unrun, marked `Not verified`.
10. Verdict is `Block` or `Approve`, and the reasoning fits on one line.
