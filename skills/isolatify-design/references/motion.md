# Motion

Motion is the difference between a page that looks designed and a page that feels
designed. It is also the fastest way to make a page feel cheap: ten scroll reveals and
a hover bounce on every card is noise, not craft.

## 1. The purpose test

Before adding any motion, answer: **what relationship does this show?**

- The object stays while the page moves → the product is the constant.
- The word bends as the colour changes → the two states are one material.
- The diagram assembles → the parts make the whole.
- The number counts → the claim is live.

If the answer is "it looks nice", cut it.

## 2. One moment

Choose the single transition the page will be remembered by. Give it 80% of the motion
budget. Everything else is 120–240ms and barely noticed.

Examples of a moment:

- a pinned 3D object that turns as you scroll,
- a full-page colour wipe with the headline dragged through it,
- a mask reveal that opens the hero image through a word,
- a horizontal gallery that drifts one card per section.

## 3. Tokens

| Token | Value | Use |
|---|---|---|
| `dur-micro` | 120ms | Hover, focus, toggle |
| `dur-ui` | 240ms | Menus, tabs, small state |
| `dur-section` | 480ms | Section enter, card expand |
| `dur-cinematic` | 900–1400ms | The one moment |
| `ease-enter` | `cubic-bezier(.16,1,.3,1)` | Things arriving |
| `ease-exit` | `cubic-bezier(.7,0,.84,0)` | Things leaving |
| `ease-inout` | `cubic-bezier(.65,0,.35,1)` | State swaps |
| `ease-linear` | `linear` | Scroll-linked progress only |

Never use `ease` or `ease-in-out` defaults for the moment. They read as "browser".

## 4. Scroll linkage

Scroll-linked motion is reversible, physical and cheap to reason about.

```
progress = clamp((scrollY - sectionTop) / sectionHeight, 0, 1)
eased    = smoothstep(0, 1, progress)          // cubic, no overshoot
value    = lerp(from, to, eased)
```

Rules:

- Drive transforms from a single `requestAnimationFrame` loop, not from scroll events.
- Read scroll once per frame; write styles once per frame.
- Use `smoothstep` for anything that should settle; use `linear` only for scrubbing.
- Clamp progress. Never let a value run past its range and snap back.
- Everything must reverse exactly when the user scrolls up. A pure function of scroll
  position is the safest design.

## 5. Choreography patterns

| Pattern | How | Use |
|---|---|---|
| **Pin** | Object fixed, sections scroll behind | Single hero product |
| **Scrub** | Progress maps to a timeline | Process, story, assembly |
| **Stagger** | Children enter 40–80ms apart | Lists, grids, nav |
| **Mask** | Clip-path or alpha reveal | Image through type |
| **Parallax** | Layers move at different rates (1.2–1.6×) | Depth, landscape |
| **State swap** | Two full states, one wipe between them | Two products, two modes |
| **Magnetic** | Element follows pointer within a radius | One CTA, not every button |
| **Idle** | Slow float, 3–6px, 0.2–0.6Hz | One object, never text |

Stagger is the most overused. Use it once per page, on the section that matters.

## 6. Interruption and reversibility

- A transition must survive the user reversing mid-way. Compute state from position,
  not from a chain of timers.
- Do not lock scrolling during an animation unless the animation is the content.
- If a click starts a sequence, allow a second click to reverse it, or ignore clicks
  while it runs — but never queue them into a stutter.
- Keep the end state identical to the static design. Motion must not be required to
  understand the page.

## 7. Reduced motion

`prefers-reduced-motion: reduce` is a first-class path, not a disable switch.

- No autoplay, no idle float, no parallax, no magnetic hover.
- Keep the content and any pose that carries meaning (a product still turns with scroll
  because the turn *is* the content).
- Replace wipes with instant state changes.
- Never remove information that only motion revealed.

## 8. Performance

- Animate `transform` and `opacity` only. Never `top`, `left`, `width`, `height`.
- One rAF loop for the whole page. No per-component loops.
- Avoid layout reads inside the loop (`getBoundingClientRect` in a frame is a tax).
- Cap device pixel ratio at 2 for canvas work.
- Test on a mid-range phone, not just a laptop. If it drops below 50fps, cut layers.
- Pause rendering when the tab is hidden.

## 9. Timing feel

| Feel | Duration | Easing |
|---|---|---|
| Snappy UI | 120–180ms | enter |
| Confident | 240–320ms | enter |
| Considered | 400–600ms | in-out |
| Cinematic | 900–1400ms | long enter, long exit |
| Mechanical | 80–140ms, stepped | linear or steps() |

Fast things feel cheap when they are large. Slow things feel expensive when they are
small. Match duration to the distance travelled.

## 10. Failures to avoid

- Fade-up on every section.
- Hover scale on every card, with a bounce.
- A 2s intro animation that blocks the content.
- Parallax on text (it hurts to read).
- Motion that cannot be interrupted.
- A loading spinner where a skeleton belongs.
- Autoplay video with sound.
- Scroll-jacking with no way out.
