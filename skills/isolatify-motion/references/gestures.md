# Gestures

A dragged element is a physical object. It tracks the hand one-to-one, it is thrown with the
hand's velocity, and it stops where physics says it should. Two phases, never mixed: **track**
and **release**.

## The two phases

| Phase | Driver | Behaviour |
|---|---|---|
| **Track** | Pointer move | 1:1 with the pointer. No easing, no spring, no keyframe. |
| **Release** | The release velocity | Physics: spring, momentum projection, or a snap |

- During track, disable transitions on the moving element (`data-swiping` + `transition: none`).
- Never use a keyframe in either phase. Keyframes restart from zero.
- The element dismisses along the axis it entered on, and along the axis it was dragged.
- Keep a short history of positions and timestamps so the release has a velocity.

## Implementation essentials

```js
onPointerDown(e) {
  if (isDragging) return;              // multi-touch guard
  el.setPointerCapture(e.pointerId);   // the pointer stays ours outside the element
  grabOffset = e.clientY - el.getBoundingClientRect().top; // honour where the hand landed
  isDragging = true;
}
```

- Pointer capture, or the drag dies when the finger leaves the element.
- Multi-touch guard, or a second finger teleports the element.
- Grab offset, or the element jumps to centre under the finger.
- Move inside the sheet must scroll, not drag: a scroll container inside a draggable needs
  `overscroll-behavior: contain`.
- Drag is never the only way to do the thing. WCAG 2.5.7: every drag needs a single-pointer
  alternative — a close button, a menu item, a keyboard path.

## Dismissal thresholds

| Test | Value |
|---|---|
| Distance | 40–50% of the travel |
| Velocity, px per ms | `Math.abs(distance) / elapsedMs > 0.11` dismisses regardless of distance |
| Velocity, px per second (Motion) | `info.velocity.y > 500` |
| Direction hysteresis before committing | ~10px |
| Tap hit padding | ~10px |
| Minimum hit target | 44×44px |

Distance alone feels sticky; velocity alone feels twitchy. Use both: dismiss if either passes.

## Momentum projection

When the gesture throws the element, decide the target from the projected resting point, not
from where the finger let go.

```
project(v) = (v / 1000) * d / (1 - d)        // d ≈ 0.998; 0.99 is snappier
target     = nearest snap point to (current + project(releaseVelocity))
```

Then hand the release velocity to the spring:

```
initialVelocity = gestureVelocity / (target - current)
```

Without the handoff the element leaps to the target instead of continuing. Set
`dragMomentum` off when a custom release spring follows, or the two fight.

## Rubber-banding

At a boundary, resist progressively instead of stopping dead.

```
offset = (overshoot * dim * 0.55) / (dim + 0.55 * Math.abs(overshoot))
```

`dragElastic ≈ 0.2` is the library equivalent. Bound the drag with real constraints from a
ref or the viewport, and never let the element escape its container.

## Linked values

Derive dependent motion from the drag progress instead of animating it separately:

```js
const overlayOpacity = useTransform(y, [0, drawerHeight], [1, 0]);
```

One source of truth means no drift when the drag reverses.

## Sheets and drawers

- Enter with `--ease-drawer` over 500ms for a full-width edge sheet; 200ms with `--ease-float`
  for a small floating drawer.
- A hand can always grab it, so the enter must be interruptible: a spring, or a transition, not
  a keyframe.
- Dismissal: pass the threshold, release with velocity, press Escape, or press the close
  control. All four work.
- On release below the threshold, spring back with bounce 0 — no force was applied.
- Test on a real phone. A desktop trackpad will make any threshold feel correct.

## Hover and press

- Press feedback starts on pointer-down, at `scale(0.97)` over 160ms, on `:not(:disabled)` only.
- Hover styling sits behind `@media (hover: hover)`: touch devices latch `:hover` after a tap.
- Disable the double-tap zoom artefact on controls that draw their own pressed state:
  `-webkit-tap-highlight-color: transparent`.
- Magnetic or pointer-follow effects: one element, small range, and never on text. Leave them
  out under reduced motion.

## Check

1. Track is exactly 1:1 with no easing, spring or keyframe.
2. Release is seeded with the measured velocity.
3. Pointer capture, multi-touch guard and grab offset are all present.
4. Dismissal checks both the 40–50% distance and the 0.11 px/ms velocity.
5. Momentum uses the projection formula and hands velocity to the spring.
6. Boundaries rubber-band with the 0.55 formula or `dragElastic ≈ 0.2`.
7. Every drag has a non-drag alternative: button, menu item or keyboard path.
8. Hit targets are at least 44×44px, with ~10px of padding on small controls.
9. Hover is gated behind `@media (hover: hover)`, and press starts on pointer-down.
10. The gesture was tried on a real touch device, or the report says it was not.
