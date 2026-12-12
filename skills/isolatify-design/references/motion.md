# Motion

Use motion when it improves feedback, continuity, comprehension, or expression for this product. Static behavior is also a valid design. This file is a short companion to `isolatify-motion`, which contains deeper guidance for gestures, choreography, implementation, and performance review.

## 1. Decide whether to animate

For each meaningful transition, consider:

- What state, relationship, or action does the motion communicate?
- How often does it occur, and does the timing delay a task?
- Can a user interrupt, reverse, or dismiss it without losing state?
- What remains available when motion is reduced or unavailable?
- Is the implementation cost proportionate, and does it perform on relevant devices?

Frequency, urgency, input method, and user preference inform the decision; none creates a universal ban on motion. For decorative or ambient motion, ask whether it adds enough value to justify distraction and resource use.

## 2. Timing and implementation

Short durations and restrained travel often suit common interface feedback. Longer or more expressive motion can suit explanation, storytelling, or direct manipulation when it remains clear and controllable. Use existing product motion tokens when available. Reference values in `../../isolatify-motion/references/tokens.md` are starting points to test, not mandatory limits.

Choose CSS transitions, keyframes, WAAPI, a motion library, or a frame loop according to interaction and runtime needs. Prefer properties that avoid unnecessary layout and paint when they preserve the intended result. Profile expensive motion rather than assuming one property list is right for every scene.

Repeated input and interruption should leave state correct. Avoid making an animation's completion the only thing that allows the action or state update to finish. For scroll-linked work, choose an approach that behaves predictably in both directions and does not hijack the user's expected controls.

## 3. Reduced motion and preferences

Respect `prefers-reduced-motion` for nonessential animation and preserve information, feedback, and controls. The appropriate reduced-motion treatment depends on the interaction: remove travel, reduce intensity, use a brief transition, or present a stable state. Do not treat the preference as requiring every animation to disappear. Follow applicable WCAG criteria for moving content and interaction-triggered motion; see `craft-floor.md` for scope.

## 4. Performance and review

Prefer efficient animation techniques where suitable, pause ambient work when it is not needed, and check memory or frame-time behavior when the scene warrants it. Do not apply `will-change` broadly without evidence. Inspect interruption, reduced-motion behavior, and relevant target devices in proportion to the scope and risk. Report what was actually tested.

## Check

1. Does the motion serve a stated purpose for the user?
2. Are duration, distance, easing, and input method appropriate to this interaction?
3. Can repeated input and interruption leave the interface in a valid state?
4. Does essential meaning and control remain available with reduced motion?
5. Was performance checked where relevant, with untested conditions identified?
