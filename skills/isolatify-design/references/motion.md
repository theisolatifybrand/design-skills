# Motion — the floor

This file decides the smallest correct amount of motion, and the values every page uses.
It is the floor, not the method. For gestures, choreography, interruption testing,
performance diagnosis and review, load `isolatify-motion`.

Canonical numbers live in `references/craft-floor.md`. This file repeats the motion rows so
the build never needs two tabs.

## 1. The gate, in brief

Before writing one line of animation, answer in order:

1. **How often?** 100+ times a day, or keyboard-triggered → no animation. Tens a day →
   barely perceptible only. Occasional → standard. Rare or first-time → the delight budget.
2. **What is the purpose, in one word?** Feedback, spatial consistency, state indication,
   preventing a jarring change, explanation, delight. "It looks cool" on a frequent element
   is a reason to stop.
3. **Which property?** `transform` and `opacity` only.
4. **Which curve and duration?** From the tables below.
5. **What happens if the user interrupts it?** If it restarts from zero, use a transition or
   a spring, not a keyframe.
6. **What is the reduced-motion path?**

Steps 1 and 2 can produce zero lines of code. That is a correct answer, not a failure.

## 2. Easing

```css
--ease-out:    cubic-bezier(0.23, 1, 0.32, 1);    /* default: entering, exiting, state */
--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1);   /* on-screen movement, morphs */
--ease-drawer: cubic-bezier(0.32, 0.72, 0, 1);    /* full-width edge sheet, 500ms */
```

- Hover and colour: `ease`. Continuous motion (marquee, progress): `linear`.
- **Never `ease-in` on UI.** It delays the moment the user is watching.
- Do not hand-roll curves. Use the three above, or the project's tokens.

## 3. Duration

| Element | Value |
|---|---|
| Button press | 100–160ms (160ms typical) |
| Tooltip | 125ms |
| Popover, dropdown, select | 200ms |
| Modal and backdrop | 250ms |
| Toast | 400ms `ease` |
| Accordion (height + opacity) | 200ms |
| Drawer, sheet | 200–500ms (500ms for a full edge sheet) |
| Stagger item | 300ms entrance, 30–80ms gaps |
| Tab indicator, clip-path move | 250ms `ease-in-out` |
| Scroll reveal | 600ms (`inset(0 0 100% 0)` → `inset(0 0 0 0)`) |

Rule: UI under **300ms**. Modals, drawers, sheets and toasts are the documented exceptions.
Marketing and explanatory motion may be longer.

## 4. Springs

```js
{ type: "spring", duration: 0.5, bounce: 0.2 }   // preferred, Apple-style
{ type: "spring", duration: 0.4, bounce: 0 }     // critically damped default
```

Bounce 0.1–0.3 only for momentum or "alive" objects. A button closing a popover uses
bounce 0 — no force was applied. Bounce rises as the element gets smaller.

## 5. Press and entry

- **Press:** scale 0.96–0.97 over ~150ms, `ease-out`, on pointer-down, `:not(:disabled)` only.
- **Entry:** never `scale(0)`. Start at 0.9–0.97 with `opacity: 0`. A modal enters from
  0.98 and stays centred.
- **Origin:** a popover, menu or tooltip scales from its trigger
  (`transform-origin: var(--transform-origin)`). Only modals and page-level layers centre.
- **Exit:** shorter and simpler than the entry. Around 60–70% of its duration.

## 6. One authored moment

Choose the single transition the page is remembered by. It gets the motion budget; everything
else is short and quiet.

- **One moment per page**, two on a long page — not one per section. Motion on scroll only
  inside its own section, never a fade-up on every section.
- Scroll-linked beats timed. A pure function of scroll position reverses correctly and needs
  no cleanup. Reveal the anchor, not the wrapper.

## 7. Interruption and state

- **State changes on the click.** The animation shows the state; it never decides it. No
  `isAnimating` guards, no disabled triggers while an animation runs.
- Retarget from the current value, never from where the last animation would have ended.
- Anything a user can trigger twice in a second, or grab mid-flight, needs a transition or a
  spring — not a keyframe.
- Nothing waits on `animationend` or a timeout to become correct.

## 8. Reduced motion

`prefers-reduced-motion: reduce` is a first-class path.

- No autoplay, no idle float, no parallax, no magnetic hover.
- Show the final state immediately. Opacity fades and spinners may stay.
- Keep any pose that carries meaning; a product that turns with scroll may still turn.
- Never hide information that only motion revealed.

## 9. Performance floor

- `transform` and `opacity` only. Never animate `width`, `height`, `top`, `left`, `margin` or
  `padding`.
- One `requestAnimationFrame` loop per page. Read scroll once per frame, write styles once.
- `will-change` only after you have seen a 1px shift or measured dropped frames, and only on
  the property that animates. Never `will-change: all`.
- Animated blur stays under 20px. Cap canvas DPR at 2. Pause rendering when the tab is hidden.
- Test on a mid-range phone profile, not a fast laptop: 8ms per frame at 120Hz.

## 10. Beyond the floor

Load `isolatify-motion` for: gesture handling and release velocity, choreography and
subtraction, interruption test matrices, layout-shift hunting, animation performance
diagnosis, and the review contract for motion.

## Check

1. Did every animation pass the frequency and purpose gate?
2. Is anything on a 100+/day or keyboard action that should not animate at all?
3. Are the curves from the three tokens, and is `ease-in` absent?
4. Is every UI duration under 300ms, or a documented exception?
5. Does every entry start at 0.9–0.97 rather than 0?
6. Does every anchored popover scale from its trigger?
7. Is there exactly one authored moment, and no fade-up on every section?
8. Does an interrupted animation retarget instead of restarting?
9. Does the reduced-motion path show the final state?
10. Is only `transform` and `opacity` animated, on one rAF loop?
