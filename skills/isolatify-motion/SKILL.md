---
name: isolatify-motion
description: "Choreograph motion for a website so it feels physical and intentional instead of decorative. Use when a page needs scroll-linked animation, a pinned section, a page transition, a liquid or mask wipe, a 3D pose driven by scroll, or when the user says the site feels static, cheap, or 'like a template'. Produces a motion spec first, then the implementation, with a reduced-motion path and a performance budget."
license: MIT
compatibility: "Any agent that reads SKILL.md. No runtime dependency."
metadata:
  version: "1.0.0"
  author: "Isolatify"
---

# Isolatify Motion

Motion is a relationship made visible. If you cannot say what relationship a movement
shows, it is decoration, and decoration is what makes a site feel generated.

## 0. Ask first

Three questions, one message, then work:

1. **What is the one moment?** The transition the page should be remembered by.
2. **What should it prove?** The relationship it shows.
3. **Anything to avoid?** Motion sickness, old phones, no WebGL, a brand that must stay still.

Defaults: one scroll-linked moment, reversible, with a reduced-motion path. If the user
says "you decide", pick the moment that carries the product and say why.

## 1. Write the motion spec first

Before code, write five lines:

```
MOMENT    <the one transition the page is remembered by>
PROVES    <what relationship it shows>
DRIVER    scroll position | pointer | time | state change
RANGE     <start → end, in viewport units or seconds>
QUIET     <what deliberately does not move>
```

If `PROVES` is empty, cut the motion.

## 2. The rules

1. **One moment.** 80% of the motion budget goes to one transition. Everything else is
   120–240ms and barely noticed.
2. **Scroll is the best driver.** It is reversible, physical and free. Timed autoplay is
   for one hero loop, never the whole page.
3. **Pure function of position.** State = f(scroll). No chains of timers, no queued
   animations. Reversing scroll must reverse the state exactly.
4. **Transform and opacity only.** Never animate layout properties.
5. **One rAF loop.** Read scroll once per frame, write styles once per frame.
6. **Reduced motion is a path, not a switch.** Keep the content and any pose that carries
   meaning; drop autoplay, float, parallax and magnetic hover.
7. **Motion must not be required to understand the page.** The static end state is the
   design.

## 3. Tokens

| Token | Value |
|---|---|
| `dur-micro` | 120ms |
| `dur-ui` | 240ms |
| `dur-section` | 480ms |
| `dur-cinematic` | 900–1400ms |
| `ease-enter` | `cubic-bezier(.16,1,.3,1)` |
| `ease-exit` | `cubic-bezier(.7,0,.84,0)` |
| `ease-inout` | `cubic-bezier(.65,0,.35,1)` |
| `ease-linear` | `linear` (scrub only) |

## 4. Scroll maths

```
progress = clamp((scrollY - sectionTop) / sectionHeight, 0, 1)
eased    = smoothstep(0, 1, progress)
value    = lerp(from, to, eased)
```

- `smoothstep(a,b,x)` = `t*t*(3-2t)` after normalising.
- Use `smoothstep` for anything that settles; `linear` only for scrubbing a timeline.
- Clamp everything. A value that runs past its range and snaps back reads as a bug.
- For a pinned object, drive pose from `scrollY / viewportHeight` (screens), not pixels,
  so it survives resize.

## 5. Patterns

| Pattern | Spec | Use |
|---|---|---|
| Pin | Object fixed, sections scroll behind | One hero product |
| Scrub | Progress maps to a timeline | Process, assembly, story |
| Stagger | 40–80ms between children, once per page | A list that matters |
| Mask | Clip-path or alpha reveal | Image through type |
| Parallax | 1.2–1.6× layer speed, images only | Depth |
| State swap | Two full states, one wipe | Two products or modes |
| Magnetic | 8–16px follow within a 120px radius | One CTA |
| Idle | 3–6px float, 0.2–0.6Hz | One object, never text |

## 6. The wipe (state swap)

A wipe is the most legible way to change a whole page state. Recipe:

1. Exit the old object with an ease-in cubic over 0.4s.
2. Swap materials and content at the midpoint, while the object is off-screen.
3. Sweep a soft edge across the page with an ease-in-out cubic.
4. Displace the old headline along the sweep and bend it near the edge.
5. Bring the new object in from the opposite side with an ease-out cubic.
6. Recolour interface elements as the edge passes their centre, not all at once.

Total 1.2–1.5s. The page must be usable again immediately after.

## 7. Performance

- Cap device pixel ratio at 2 for canvas.
- Pause the loop when the tab is hidden.
- Avoid layout reads inside the loop.
- Test on a mid-range phone. Below 50fps, cut layers, not frames.
- Preload assets before the first animated frame; show a stage-coloured veil until then.

## 8. QA

- [ ] One moment; the rest is quiet.
- [ ] Reverses exactly on scroll up.
- [ ] Reduced motion path works and keeps the content.
- [ ] No animation blocks the first read.
- [ ] 60fps laptop, ≥ 50fps phone.
- [ ] No layout shift when fonts or images load.
- [ ] Motion does not fight the type (no parallax on body copy).

## 9. Failures

- Fade-up on every section.
- Hover scale on every card.
- A 2s intro that blocks content.
- Scroll-jacking with no exit.
- Motion that cannot be interrupted.
- Animating `top`, `left`, `width` or `height`.
- A spinner where a skeleton belongs.
