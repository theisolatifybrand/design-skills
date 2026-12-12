# Performance

This file decides what may move, what may wait, and how to prove the page is fast on a
normal phone rather than a fast laptop. Performance is part of the craft: a beautiful page
that stutters reads as a broken page.

Craft and access floors live in `craft-floor.md`. This file covers the frame, the layout and
the media.

## The budget

| Concern | Number |
|---|---|
| Frame budget at 60Hz | 16.7ms |
| Frame budget at 120Hz | **8ms** |
| Interaction latency (tap to visible feedback) | under 100ms |
| First meaningful paint on a mid-range phone, Slow 4G | under 2.5s |
| Cumulative layout shift, whole session | under 0.1 |
| Animated blur | under 20px |
| Live WebGL contexts | 3–5 maximum, one is normal |
| Long tasks | none over 50ms in the first load |

The bar is a mid-range phone on a cold cache and a throttled network, not the developer's
machine. If you cannot judge the feel from code, say so and give a feel-check step.

## Property tiers

| Tier | Properties | Cost |
|---|---|---|
| **Composite only** | `transform`, `opacity` | Cheap. This is the animation tier. |
| **Paint + composite** | `box-shadow`, `border-radius`, `color`, `background-color`, `filter` | Medium. Fine for state changes, not for 60fps travel. |
| **Layout + paint + composite** | `width`, `height`, `padding`, `margin`, `top`, `left`, `border-width`, `font-size` | Expensive. Never animated. |

Downgrade swaps:

| Instead of | Animate |
|---|---|
| `width` / `height` | `transform: scale()` (and hold the layout box) |
| `top` / `left` / `margin` | `transform: translate()` |
| A `display` swap | `opacity`, then `visibility: hidden` |
| `box-shadow` travel | `filter: drop-shadow()` |
| `height: auto` | `grid-template-rows: 0fr → 1fr`, or a measured transform |

Animate named properties only. `transition: all` is a bug: it animates properties you never
chose, including layout ones.

## The three ways a page drops frames

1. **The wrong property.** Fix the property first; it is the most common cause by a wide
   margin.
2. **A busy main thread.** Large synchronous work, hydration, layout thrashing, three
   observers firing on the same scroll frame.
3. **A value written per frame through a framework's state.** Never `setY()` on every frame.
   Write `ref.current.style.transform` or a motion value directly.

The diagnostic order, by frequency:

| Suspect | What it looks like | Test |
|---|---|---|
| Wrong property | degrades only while animating | Check the animated property list |
| Busy main thread | jank on scroll with other work running | Performance panel, long tasks |
| State per frame | jank that grows with the component count | React DevTools highlight, or log renders |
| Growing content | transform degrades as rows are added | Test with 1 vs 1,000 rows |
| Inherited CSS variable driving a child transform | degradation tied to a parent update | Move the variable to the animated element |
| Blur or backdrop-filter above 20px | Safari especially | Reduce, or drop to a solid |
| Missing `will-change` | a 1px shift at the start or end | Add last, on the animated element, named property |

`will-change` is a **last resort**, added after you have seen the shift or the dropped frames.
Never `will-change: all`, never on `*`, never left in place after the animation.

## Never mask a layout shift

Reserve space up front, then nothing moves. The most expensive shifts happen **after**
interaction, not on load, so a load-only audit misses them.

| Cause | Fix |
|---|---|
| An image with no dimensions | `width` and `height` attributes, or `aspect-ratio` |
| A late webfont | `font-display: swap` plus a fallback with `size-adjust`, `ascent-override` and `descent-override` |
| Numbers changing width | `font-variant-numeric: tabular-nums` |
| A skeleton of the wrong size | Build the skeleton from the real component's box |
| Validation text appearing | Reserve the message line, or place it where growth costs nothing |
| A banner inserted above the thing being clicked | Insert below the interaction, or shift nothing and overlay |
| A label resizing after an action ("Copied!") | Fixed width, or swap the icon instead of the text |
| Images without reserved ratio inside a grid | `aspect-ratio` on the frame, `object-fit: cover` on the image |

Never hide, fade, delay or animate content to conceal a shift. Fixing the cause is the only
fix.

A simple harness: `PerformanceObserver({ type: 'layout-shift', buffered: true })` at 390×844
and 1440×900, Slow 4G, cache off, CPU 4×, recording video, and a red outline flashed on each
shifted rect. Severity order: mis-tap > jump > jitter. Capture before and after.

```js
new PerformanceObserver((list) => {
  for (const e of list.getEntries()) {
    if (e.hadRecentInput) continue;          // clicks the user made are not shifts
    console.log(e.value.toFixed(4), e.sources?.map((s) => s.node));
    if (e.sources?.[0]?.node) outlineOnce(e.sources[0].node);
  }
}).observe({ type: 'layout-shift', buffered: true });
```

Run it on load, then again after the main interactions. A shift below 0.1 total is the
passing band; a single shift above 0.05 is worth a look.

## Media

- Every image and video has intrinsic dimensions or `aspect-ratio`. No exceptions.
- Serve the size you show: `srcset` with 1× and 2×, `sizes` matching the real layout.
- `loading="lazy"` on everything below the fold, `fetchpriority="high"` on the one hero image.
  Never lazy-load the element in the first viewport.
- A video gets a poster frame, `muted`, `playsinline`, and no autoplay with sound.
- One 3D context, one canvas, one scroll listener. Each extra context costs memory and a
  compositor layer; a page with four is already at the limit.
- Animated blur stays under 20px. `backdrop-filter` on a large area is the most expensive
  paint in common use; keep it to chrome, not content.
- Fonts: two families, the weights you use, preloaded for the display face, `size-adjust`
  fallbacks so the swap does not move the layout.
- SVG icons inline or as a sprite; no icon font.

## Scroll-driven work

- **One** scroll listener for the page, passive, and a single `requestAnimationFrame` loop
  that reads the scroll position once and writes once. Ten components with their own listener
  is ten chances to thrash the layout.
- Prefer `IntersectionObserver` for reveals and lazy work. A scroll handler that calls
  `getBoundingClientRect()` on every element is a layout thrash, not a scroll effect.
- Batch reads before writes in a frame: measure everything, then set everything. Interleaved
  read/write forces a synchronous layout each time.
- Cache element rects per resize, not per scroll frame. Invalidate on `ResizeObserver` and on
  orientation change.
- `scroll-behavior: smooth` is fine for anchors; scroll-jacking is not.
- Pin and scrub with `position: sticky` and a single progress value, not with a stack of
  libraries each holding their own ticker.

## Lists, tables and charts

| Size | Approach |
|---|---|
| Up to ~50 rows | Render all of it |
| 50–500 rows | Render all, but no per-row observers or transitions |
| 500+ rows | Virtualise, or paginate with a visible position |
| Wide tables | Horizontal scroll inside the container only, sticky header and first column |
| Charts | Downsample to the pixel width; no per-point DOM nodes |
| Live data | Update on a timer you chose, and pause when the tab is hidden |

Pause work when `document.hidden`, and reset the time base on return so nothing jumps. Clamp
the delta to 1/30s so a long pause does not produce a single enormous step.

## The loading path

1. Critical CSS inline or in one small file. No render-blocking third-party script.
2. The hero image and the display font preloaded, nothing else.
3. Below-the-fold media lazy, with reserved space.
4. Scripts deferred; nothing that blocks the first paint.
5. One request for the data the first screen needs. Everything else after paint.
6. No layout shift when the font, the image or the data lands.

## Check

1. The frame budget is stated: 16.7ms at 60Hz, 8ms at 120Hz, and the profile used.
2. Every animated property is `transform` or `opacity`; no `transition: all`.
3. No value is written through framework state per frame.
4. `will-change` appears only where a measured shift needed it, on a named property.
5. The page was looked at on a mid-range phone profile at 4× CPU throttle, or the gap is
   named.
6. Every image and video has dimensions or `aspect-ratio`; nothing below the fold blocks load.
7. Fonts have a fallback metric override, and no text moves when the webfont swaps.
8. Tabular numerals on every counter, price, timer and numeric column.
9. A `layout-shift` observer run on load and after the main interactions; each shift has a
   cause and a fix, and none is masked.
10. One WebGL context, one scroll listener, animated blur under 20px.
11. Long tasks over 50ms in the first load are listed, or the check is reported as not run.
12. What could not be measured — real device, real network, throttled GPU — is stated in the
    report, not implied to pass.
