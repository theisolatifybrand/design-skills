# Motion decision guide

Use this guide to decide whether and how motion serves an interaction. It is a reasoning aid, not an approval gate. Scale the analysis and testing to the change's complexity and risk.

## 1. Frequency and urgency

Consider how often the interaction occurs and whether delay matters. A repeated action may need immediate feedback; an occasional transition may benefit from a little more time. Frequency informs the decision but does not determine it. A short animation can help a frequent interaction, and a one-off animation can still be distracting or confusing.

## 2. Purpose

Motion can provide feedback, preserve spatial context, communicate a state, explain a process, or create an intentional moment. Identify the benefit and trade-off. If no user-facing value outweighs the cost, keep the interface still or simplify the effect.

## 3. Implementation

Choose a mechanism that supports the required behavior and project architecture:

| Need | Options to consider |
|---|---|
| Simple style change | CSS transition or platform-native animation |
| Controlled sequence | CSS keyframes, WAAPI, or an animation library |
| Gesture or drag | A gesture/motion system that follows input and handles release |
| Scroll-linked state | A browser timeline, a measured event loop, or a library integration |
| Frequent value updates | A suitable animation value or renderer update without unnecessary work |

No mechanism is universally interruptible or faster; implementation details matter. Test reversal, retargeting, cancellation, and mounting behavior in the actual library and browser.

## 4. Properties and rendering

Transform and opacity are often efficient candidates, not guaranteed compositor-only choices. Layout, paint, filters, shadows, and canvas effects have costs that depend on the scene and device. Choose visual properties that preserve the intended geometry and measure when performance is uncertain. A scaled element is not always an appropriate substitute for animating its actual size.

## 5. Timing and easing

Reuse project conventions when available. Otherwise, choose values according to the task, distance, input frequency, and device. Ease-out may help a surface settle; linear timing may fit continuous movement; a spring can be useful for direct manipulation. These are tendencies, not universal mappings. Ensure important feedback does not arrive too late.

## 6. Interruption and exit

Ask what should happen if the user repeats, reverses, dismisses, or grabs the element mid-motion. Define a stable state for cancellation and the final state when motion is disabled. An exit may be shorter or simpler than an entrance, but choose based on its function and surrounding content. Do not let a closed overlay keep receiving input.

Avoid relying only on an animation callback or timeout for application correctness. Visual callbacks can be useful when cancellation and rapid state changes are handled.

## 7. Reduced motion

Respect `prefers-reduced-motion`. For movement that may be disorienting or distracting, choose an appropriate alternative—such as reducing distance, removing parallax or loops, shortening motion, or showing a stable state. Preserve essential information, feedback, and controls. The right treatment depends on the interaction; a global 1ms duration is not a complete strategy.

## Review checklist

Adapt these questions to scope:

- Does motion have a clear benefit for the user or composition?
- Does timing fit the task and remain non-blocking?
- Are property and implementation choices suitable for this effect?
- Are reversal, cancellation, dismissal, and state changes handled where relevant?
- Is hover behavior appropriate for the input method?
- Does reduced motion preserve useful information and controls?
- Were relevant behaviors tested, and are limitations stated?

For a complex interaction, test the states likely to fail—for example, closing during an entrance or reversing scroll mid-sequence. There is no requirement to run a fixed interruption matrix on every animation.

## Check

1. Was motion considered in the context of task, user preference, and platform?
2. Is the selected implementation suitable and maintainable?
3. Does motion avoid blocking urgent or repeated input?
4. Are interruption and reduced-motion paths valid?
5. Are performance claims supported by measurements when needed?
6. Is the verification scope clearly stated?
