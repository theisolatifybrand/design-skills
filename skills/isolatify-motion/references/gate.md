# The gate

The decision procedure behind every animation, plus the tables to review one. Run the gate
before code exists. A rejected animation is a result you report, not a failure you hide.

## Step 1 — Frequency

| Tier | Evidence | Budget |
|---|---|---|
| Constant | 100+ impressions a day, or triggered by a keystroke | **Delete.** No animation. |
| Frequent | Tens a day: row hover, tab switch, list filter | Colour or opacity only, ≤150ms. Menus seen all day may skip the enter and animate only the exit. |
| Occasional | Modal, drawer, sheet, toast, dropdown, tooltip | Standard: 150–300ms, or a spring for anything a hand can grab |
| Rare | First run, empty state, success, a launch page, one hero | The delight budget: the one authored moment |

Ask the frequency question first. It is the only step that can delete an animation on its own.

## Step 2 — Purpose

Name it in one word: feedback · spatial consistency · state indication · preventing a jarring
change · explanation · delight.

Test each candidate:

- "It looks cool" on a frequent element → delete.
- "Delight" on anything but a rare tier → delete.
- "Feedback" that arrives after the state already changed → wrong purpose; move it to
  pointer-down.
- "Explanation" that the static layout already explains → delete.

## Step 3 — Tool

| Situation | Tool | Why |
|---|---|---|
| Interactive state (hover, focus, press, open/close) | CSS transition | Retargets mid-flight from the current value |
| One-shot sequence with a known script | Keyframes or WAAPI | Full control of `fill`, `easing`, timings |
| Anything a gesture can touch | Spring | Carries velocity; retargets from the live value |
| Scroll-linked pose | rAF reading one scroll value per frame, or a scroll-timeline | Reversible by construction |
| Programmatic CSS with JS control | WAAPI | Compositor-friendly, interruptible, no library |

Keyframes restart from zero. Transitions and springs do not. That single difference decides
most of step 3.

## Step 4 — Properties

Check each animated property against its tier in `performance.md`. Any property in the layout
tier fails the gate. Replace it before continuing:

- `width` / `height` → `scale()`, or animate a clipped container.
- `top` / `left` / `margin` → `translate()`.
- `display` swaps → `opacity` then `visibility: hidden`.
- `box-shadow` → `filter: drop-shadow()`.

## Step 5 — Curve and duration

Pick from `tokens.md`. Cite the token name, never "about 200ms".

- Entering or exiting → `--ease-out`.
- Moving or morphing on screen → `--ease-in-out`.
- Hover and colour → `ease`.
- Constant loops (marquee, progress, spinner) → `linear`.
- Never `ease-in` on UI: it delays the moment the person is watching, so `ease-out` at 200ms
  feels faster than `ease-in` at 200ms.

## Step 6 — Interruption and exit

| Question | Correct answer |
|---|---|
| Can it be triggered twice in a second? | Must retarget from the current position and velocity |
| Can a hand grab it mid-flight? | Spring, pointer capture, live values |
| What happens if the user closes while opening? | State flips at once; the motion follows |
| Is the exit defined? | Yes: usually shorter and simpler than the enter |
| Does anything wait on `animationend`? | Nothing that decides state or correctness |
| Does the overlay block the page after closing? | `pointer-events: none` while fading out |

Interruption failure table — use it as a diagnosis list:

| Symptom | Cause | Fix |
|---|---|---|
| Jumps open, then closed | Keyframes | Use a transition |
| Restarts from zero | `key` change or re-applied `initial` | Keep one element, retarget |
| Clicks ignored while animating | `isAnimating` guard | Delete the guard |
| New content waits for the old to leave | `mode="wait"` | `popLayout`, or absolute-position the exit |
| Page blocked after close | Overlay still catching pointers | `pointer-events: none` |
| Wrong final state after fast toggles | Stale timeout or `animationend` | State from intent, not from the event |
| Drawer stops dead mid-drag | Fixed duration instead of a spring | Spring seeded with velocity |

## Step 7 — Reduced motion

Under `prefers-reduced-motion: reduce`:

- Keep opacity fades, spinners, instant state changes and the brief press scale.
- Remove travel, scale, blur, parallax, autoplay and idle loops.
- Show the final state. Nothing may stay hidden.
- Keep every control live, and re-render on change.

A missing reduced path fails the gate. It is not a polish item.

## Review checklist

- [ ] Every animation has a purpose word, and the word is not "polish".
- [ ] The frequency tier matches the budget, and 100+/day elements do not move.
- [ ] Durations are named tokens, and no UI element is over 300ms without a stated reason.
- [ ] Nothing uses `ease-in`, `transition: all`, or `scale(0)`.
- [ ] Anchored popovers scale from the trigger; modals stay centred.
- [ ] Press feedback happens on pointer-down, on enabled controls only.
- [ ] Exits are shorter or simpler than enters, and direction-aware.
- [ ] Only `transform` and `opacity` are animated.
- [ ] Hover styling sits behind `@media (hover: hover)`.
- [ ] The reduced-motion path shows the final state.
- [ ] Interruption was actually tested, not assumed.

## Escalate on sight

Any one of these is a block, not a nitpick:

`transition: all` · `scale(0)` entry · `ease-in` on UI · animation on a keyboard action · UI over
300ms with no reason · `transform-origin: center` on a trigger-anchored popover · keyframes on
toasts, toggles or drawers · animating width, height, margin, padding, top or left · a CSS
variable on a parent driving a child transform · missing `prefers-reduced-motion` · ungated
`:hover` · everything entering at once · symmetric press and release timing.

## Interruption test matrix

Run these, in this order, and record the computed transform and opacity at each step:

1. Interrupt at 30% of the enter, then at 70%.
2. Toggle five times inside one second.
3. Close while it is still opening.
4. Press Escape mid-flight.
5. Click behind the overlay while it is closing.
6. Grab a moving drawer or sheet.
7. Reverse scroll through the middle of a scroll-linked segment.

## Removal gate

Delete the animation when any of these is true: it is keyboard-triggered; it runs 100+ times a
day; it animates functional data (chart, table, number) with no real value change; it has no
nameable purpose and is not rare. Reduce it to colour or opacity ≤150ms when it is frequent
and does not meet the delete bar.

## Check

1. Frequency tier recorded for each candidate.
2. Purpose word recorded for each kept animation.
3. Tool chosen by whether the element can be interrupted.
4. Every animated property is in the composite tier.
5. Every duration and curve is a named token.
6. Interruption table consulted and every row answered.
7. Interruption test matrix run on the interactive components.
8. Reduced-motion path verified with the media query forced on.
9. Deleted animations reported with their reason.
10. No escalation trigger left in the code.
