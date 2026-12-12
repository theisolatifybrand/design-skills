# Motion performance

Choose an implementation that fits the motion and measure when cost is uncertain. Property labels are clues, not substitutes for profiling: browser, DOM structure, hardware, compositing, and concurrent work all affect performance.

## 1. Property considerations

- `transform` and `opacity` are often efficient candidates, but do not guarantee compositor-only rendering in every case.
- Properties that change layout (such as `width`, `height`, or margins) can trigger layout and paint. They may still be appropriate for a discrete transition; avoid high-frequency updates when they cause visible work or jank.
- Color, border, shadow, and filter changes can trigger paint or compositing costs. Short transitions may be inexpensive; large or continuously animated effects deserve measurement.
- `will-change` can use additional memory or create layers. Add it only when a measured issue justifies it, and remove it when no longer useful.

## 2. Choose the driver

CSS transitions are convenient for simple state changes. WAAPI, a motion library, or an animation loop can offer better control over sequencing, interruption, or continuous input. Do not choose a tool from a blanket rule that one execution path is always faster.

For high-frequency updates, avoid unnecessary full component-tree work. A motion value, ref, or direct renderer update can be useful, but use the project's architecture and keep state changes coherent. Batch layout reads and writes when managing DOM from a frame loop. Clean up observers, listeners, and animation loops when the component or scene is no longer active.

Pause ambient or offscreen work when doing so preserves the expected experience. Handle hidden-tab time, resuming, reduced motion, and unmount cleanup deliberately.

## 3. Diagnose before tuning

1. Reproduce the issue on the relevant interaction, page state, and target device class.
2. Capture a performance trace or profile to determine whether the bottleneck is scripting, layout, paint, compositing, GPU, memory, or network.
3. Change the smallest plausible cause and compare under the same conditions.
4. Check interaction latency and whether animation blocks a user's next action.
5. Recheck visual fidelity, behavior, and reduced-motion support.

A 60Hz display has about 16.7ms per frame; a 120Hz display has about 8.3ms. This is the entire frame budget, shared with the browser and other page work, not a per-animation allowance. Choose a target based on the experience and supported devices.

## 4. Layout stability

Reserve space for media or content when its size is known and a late insertion would displace surrounding content. Check font loading, validation messages, data updates, and transition endpoints for unexpected shifts. Measuring CLS is useful for page-level stability and field experience; it is not necessary for every small motion change.

## Check

1. Is there evidence of a performance problem or a meaningful target to meet?
2. Was the relevant cost measured under representative conditions?
3. Is the animation driver appropriate to its state changes, input, and interruption needs?
4. Are loops, event listeners, and temporary layers cleaned up or paused when appropriate?
5. Does the motion remain responsive and preserve reduced-motion behavior?
6. Are device, browser, and measurement limitations explicit?
