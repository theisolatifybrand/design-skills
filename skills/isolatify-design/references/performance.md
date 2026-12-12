# Performance

Performance affects clarity, responsiveness, and access. Match measurement to the change: a static copy edit rarely needs a GPU profile, while a large canvas, animation, or startup change may. Define the target environment and workload before claiming a budget. The numbers below are context and common reference points, not universal release gates.

## 1. Measure the experience

Choose metrics relevant to the user and system: startup/render readiness, interaction response, layout stability, frame time, memory, network cost, or battery/thermal behavior. A frame takes about 16.7ms at 60Hz and 8.3ms at 120Hz, but that budget is shared by the entire page and device. Core Web Vitals such as LCP and CLS have published guidance; identify the version, percentile, and measurement context when using them as a target.

Profile representative devices and conditions where practical. Browser developer tools, performance traces, field metrics, and targeted logging answer different questions. Say what you measured, on what setup, and what remains unknown. Source inspection alone cannot prove runtime performance.

## 2. Animation and rendering

Prefer transforms and opacity when they achieve the intended motion efficiently. Color, shadows, filters, and layout properties may trigger paint or layout; this is a reason to measure and choose carefully, not a blanket prohibition. Use named transition properties instead of unintentionally animating everything. Batch DOM reads and writes when working in a frame loop, and avoid driving high-frequency updates through expensive application state when a suitable animation value or direct renderer exists.

Use `will-change` sparingly and only when profiling shows a benefit; it can consume memory and create extra layers. Reduce expensive blur, compositing, or WebGL work based on observed cost. Pause ambient work when the page is hidden or the scene is inactive where appropriate.

## 3. Layout stability and media

Reserve appropriate space for content that loads later, using intrinsic dimensions or `aspect-ratio` when known. Check font swaps, validation messages, banners, dynamic data, and image insertion for layout shifts. Do not mask an unexpected shift when reserving space or fixing its cause would better preserve interaction.

Use responsive image sources and sizes when they match the layout. Load critical above-the-fold media appropriately; defer noncritical media where that improves the experience. Provide posters for video and useful fallbacks for canvas or WebGL content. Avoid eager loading or preloading everything by default.

For large lists, charts, or data streams, choose rendering, pagination, virtualization, and update frequency based on actual content and measured performance—not one universal row-count threshold.

## 4. Scroll and interaction work

Prefer browser primitives such as `IntersectionObserver` for visibility-driven work. If a scroll or pointer loop is needed, keep it predictable, avoid repeated forced layouts, and test reversal, interruption, hidden-tab behavior, and cleanup. Do not hijack native scroll for an effect when it undermines expected input or access.

## 5. Investigation sequence

1. Reproduce the issue in the relevant route, state, device class, and workload.
2. Use a trace or profiler to identify whether the bottleneck is scripting, layout, paint, compositing, GPU, memory, or network.
3. Change the smallest likely cause and compare under the same conditions.
4. Recheck visual fidelity, interaction, and accessibility; performance improvements can introduce regressions.
5. Report observed results, test conditions, and limitations. If measurement was unavailable, say **Not verified**.

## Check

1. Is there a user-visible performance concern or a defined target?
2. Was the relevant cost measured rather than inferred from a style rule alone?
3. Are loading, dynamic content, animation, and rendering work appropriate to the route?
4. Does the change preserve function, visual quality, and accessibility?
5. Are device, network, and measurement limitations explicit?
