# Motion tokens

Every value you are allowed to use. Cite the token name in code and in a review. Do not
approximate and do not invent: if a case is not covered here, mark the value as a heuristic
and say so.

## Easing

```css
:root {
  --ease-out:    cubic-bezier(0.23, 1, 0.32, 1);    /* UI default: entering and exiting */
  --ease-in-out: cubic-bezier(0.77, 0, 0.175, 1);   /* on-screen movement and morphs */
  --ease-drawer: cubic-bezier(0.32, 0.72, 0, 1);    /* full-width edge sheet, 500ms */
  --ease-float:  cubic-bezier(0.165, 0.84, 0.44, 1);/* small floating drawer, 200ms */
}
```

| Use | Curve |
|---|---|
| Entering, exiting, state changes | `--ease-out` |
| Moving or morphing on screen (tab indicator, clip-path) | `--ease-in-out` |
| Hover, colour, opacity | `ease` |
| Constant loops: marquee, progress, spinner | `linear` |
| Anything, when undecided | `--ease-out` |

Never `ease-in` on UI. Built-in `ease-out` is too weak for deliberate motion. Do not
hand-roll a curve when one of these fits.

## Duration

| Element | Duration |
|---|---|
| Button press feedback | 100–160ms (160ms typical) |
| Tooltip | 125ms |
| Small popover | 125–200ms |
| Dropdown, select, menu | 150–250ms (200ms typical) |
| Modal + backdrop | 250ms |
| Drawer or sheet | 200–500ms (500ms full-width edge sheet) |
| Toast | 400ms `ease` |
| Accordion (height + opacity) | 200ms |
| Tab indicator, clip-path move | 250ms `--ease-in-out` |
| Stagger item | 300ms entrance, 30–80ms gaps |
| Scroll reveal (clip-path) | 600ms, `inset(0 0 100% 0)` → `inset(0 0 0 0)` |
| Scroll reveal, WAAPI | 1000ms |
| Hold to confirm | 2s `linear` on press, 200ms `--ease-out` snap-back |
| Marketing or explanatory | Longer is allowed; say why |

Rule: UI under **300ms**. Modals, drawers, sheets and toasts are the documented exceptions.

## Springs

```js
{ type: "spring", duration: 0.5, bounce: 0.2 }            // preferred, Apple-style
{ type: "spring", bounce: 0, duration: 0.4 }              // critically damped default
{ type: "spring", mass: 1, stiffness: 100, damping: 10 }  // physics, more control
```

- Bounce 0.1–0.3, and only for momentum or "alive" motion.
- Button-press close: bounce **0**. No force was applied, so there is nothing to overshoot.
- Bounce scales inversely with element size.
- Apple mapping: damping ratio 1.0 for no overshoot, ~0.8 for a flick; response 0.3–0.4.
- One timing family per component: do not mix a spring and a 200ms cubic in one sub-animation.

## Scale and distance

| Motion | Value |
|---|---|
| Press | `scale(0.97)`, range 0.96–0.98. 0.95 or lower reads as a mistake, not a press. |
| Entry floor | Never below `scale(0.9)`; 0.95–0.97 typical |
| Tiny entry (tooltip, popover) | `scale(0.97)` |
| Modal entry | `scale(0.96)`, centred |
| Text swap | 4–8px translate |
| Standard translate | 8–32px |
| Sheet travel | Up to 70% of its own size; use `translateY(100%)` for its own height |
| Parallax layer speed | Images only, never text |

## Stagger

| Context | Value |
|---|---|
| Product UI list | 30–80ms between items, total ≤300ms |
| Items beyond the first five | Share the last delay |
| Marketing or hero | 100–150ms steps over 0.5–0.6s entrances |
| Motion library | `stagger(0.06, { ease: "easeOut" })`, `stagger(0.05, { from: "center" })` |
| Accent landing in a timeline | Last ~20%: `times: [0.7, 0.9]`, siblings `+0.04s` |

## Blur, opacity, chrome

| Motion | Value |
|---|---|
| Crossfade bridge | `filter: blur(2px)` + `opacity: .7` on the outgoing content |
| Animated blur ceiling | Under 20px; 2–5px is enough |
| Translucent chrome | `rgba(255,255,255,.6)`, `backdrop-filter: blur(20px) saturate(180%)`, top border `1px solid rgba(255,255,255,.4)` |

## Small component values

| Case | Value |
|---|---|
| Tooltip first delay | Delay the first tooltip to avoid accidents |
| Tooltip after the first | 0ms delay and 0ms duration (`data-instant`) |
| Toast offset | `24px` |
| Toast stack gap | `14px` |
| Resize crossfade | `clamp(0.15s, Δheight / 500, 0.27s)` |
| Checkbox: square then check | Square 0.6s, check 0.4s starting at 0.5s, both `forwards` |
| Attention loop | First run after ~2.5s, `repeatDelay ~6s`, stops on interaction |
| Origin-aware popover | `transform-origin: var(--transform-origin)` from the trigger |

## Frame budget

| Device | Budget per frame |
|---|---|
| 60Hz | 16.7ms |
| 120Hz | 8ms |

Test on a mid-range phone profile: Slow 4G (562.5ms latency, 1.6Mbps down, 750kbps up), CPU
throttled 4×, cold cache. Layout shift is measured on the session window: shifts less than 1s
apart, window ≤5s.

## Whole token block

```css
:root {
  --dur-press: 160ms; --dur-tooltip: 125ms; --dur-popover: 200ms;
  --dur-modal: 250ms; --dur-drawer: 500ms; --dur-toast: 400ms;
  --dur-reveal: 600ms; --dur-micro: 150ms; --dur-state: 200ms;
  --ease-out: cubic-bezier(0.23, 1, 0.32, 1);
  --ease-in-out: cubic-bezier(0.77, 0, 0.175, 1);
  --ease-drawer: cubic-bezier(0.32, 0.72, 0, 1);
  --press-scale: 0.97; --entry-scale: 0.96;
}
@media (prefers-reduced-motion: reduce) {
  :root { --dur-press: 1ms; --dur-tooltip: 1ms; --dur-popover: 1ms;
          --dur-modal: 1ms; --dur-drawer: 1ms; --dur-toast: 1ms;
          --dur-reveal: 1ms; --dur-micro: 1ms; --dur-state: 1ms; }
}
```

## Check

1. Every curve in the code is one of the named tokens.
2. No `ease-in`, and no built-in `ease-out` on deliberate motion.
3. Every duration comes from the table, and the exception is stated if one is exceeded.
4. Press scale is 0.96–0.97, and no entry starts from `scale(0)`.
5. Springs use `duration` + `bounce`, with bounce 0 on button closes.
6. Stagger gaps are 30–80ms in product UI, and the total sequence is ≤300ms.
7. Animated blur stays under 20px.
8. Tooltip and toast values are applied, not re-invented.
9. The reduced-motion block collapses every duration to 1ms and keeps opacity fades.
10. Frame budget and throttle profile were used for the test, or the test is reported as not
    run.
