# Performance

Motion that drops frames is not motion. It reads as a broken product, and no curve rescues it.
Measure on a mid-range phone profile, not a fast laptop, and never claim a frame rate you did
not observe.

## Property tiers

| Tier | Properties | Cost |
|---|---|---|
| **Composite only** | `transform`, `opacity` | Cheap. This is the only acceptable tier for continuous motion. |
| **Paint + composite** | `box-shadow`, `border-radius`, `color`, `background-color`, `filter` | Acceptable for short state changes |
| **Layout + paint + composite** | `width`, `height`, `padding`, `margin`, `top`, `left`, `border-width` | Fails the gate. Never animate these. |

Downgrade swaps:

| From | To |
|---|---|
| `width` / `height` | `scale()`, or a clipped container |
| `top` / `left` / `margin` | `translate()` |
| `display` swap | `opacity`, then `visibility: hidden` |
| `box-shadow` | `filter: drop-shadow()` |

## Which thread it runs on

| Technique | Thread |
|---|---|
| CSS transition or keyframe | Can be compositor-driven |
| WAAPI (`element.animate`) | Can be compositor-driven; JS control, `fill: "forwards"`, interruptible |
| JS + `requestAnimationFrame` (GSAP, custom loops) | Main thread, always |
| Layout animations, `onUpdate`, inertia, motion-value frames | Main thread, always |

When the page is busy, CSS beats JS: the work moves off the main thread. When a gesture must
retarget mid-flight, a spring in JS beats CSS because it carries velocity.

## Diagnostic order

Work down this list. The first cause that fits is usually the cause.

1. **Wrong property.** Animating a layout property, or `transition: all`.
2. **Busy main thread.** Other JS, hydration, a large list re-rendering.
3. **State per frame.** React state (`setY`) updated inside the loop.
4. **Growing content with an inherited value.** A CSS variable on a parent driving a child
   transform degrades as the child list grows. Suspect it whenever the same transform gets
   worse with more items.
5. **Blur above 20px**, especially in Safari.
6. **`will-change`.** Last resort, added only after seeing a 1px shift or measured dropped
   frames, on the animating element, for one named property. Never `will-change: *`.

Frame budget: 16.7ms at 60Hz, **8ms at 120Hz**. A 60-frame average over 26ms is a fail.

## Never animate through React state

Writing `setY` from the loop re-renders on every frame. Write
`ref.current.style.transform` or a motion value instead. The animation must not live in the
render tree.

## Hardware acceleration

Hardware acceleration is progressive enhancement, not a requirement. Keep the correct
`translateY(100%)` even where the compositor path is unavailable. A missing acceleration
should cost frames, never correctness.

## Layout shift

The shifts that hurt happen **after** interaction, not on load: validation text appearing,
a "Copied!" label changing width, a banner above the row being clicked, a count going 9 → 10,
a font swapping.

Fix the cause, never mask it:

- Reserve the space up front: explicit dimensions on media, a correctly sized skeleton.
- Match font metrics with a `size-adjust` fallback face.
- Fixed-width numerals for anything that counts (`font-variant-numeric: tabular-nums`).
- Reserve the line for validation text before it appears.
- Never hide, fade in, or delay content to disguise a shift.

Measurement harness:

```js
new PerformanceObserver((list) => {
  for (const e of list.getEntries()) if (!e.hadRecentInput) report(e.value, e.sources);
}).observe({ type: "layout-shift", buffered: true });
```

Run at 390×844 and 1440×900, slow 4G (562.5ms latency, 1.6Mbps down, 750kbps up), CPU
throttled 4×, cold cache. Shift session window ≤5s, shifts less than 1s apart. Severity:
mis-tap first, then jump, then jitter. Record before and after.

## Worst-case data harness

Animation breaks on long content, not on the demo data. Put plausible extremes behind a
dev-only "Demo / Worst case" toggle and look once:

- One item, zero items, 1,000 rows.
- A 48-character name, a 60-character email, an emoji display name, an RTL value.
- 320px wide, 200% zoom, a 130%-expanded locale.
- A badge at three digits, a price at six.

Report each as **broken**, **ugly** or **fragile**, with one fix. Fixes that hold:

```css
flex-shrink: 0;            /* icons, avatars, checkboxes */
min-width: 0;              /* shrinking text children */
minmax(0, 1fr);            /* grid tracks holding text */
overflow-wrap: anywhere;   /* emails, URLs, IDs */
white-space: nowrap;       /* badges and counters */
align-items: flex-start;   /* rows with mixed heights */
line-clamp: 2;             /* descriptions that must not grow */
```

Truncation needs a way back: expand, a detail view, or a focus-openable tooltip.

## Check

1. Only tiers one and two are animated; no layout property is in any transition.
2. No `transition: all` and no `will-change: all`.
3. No per-frame React state; the loop writes to a ref or a motion value.
4. Diagnostic order walked before any tuning, and the cause named.
5. Frame budget checked on a throttled mid-range profile, or the check is reported as not run.
6. No animated blur above 20px.
7. `will-change` appears at most once per element, after evidence.
8. Space is reserved for media, fonts and validation text.
9. The worst-case data harness was run, with the failures and fixes listed.
10. Layout shift measured at both viewports, including after interaction.
