# Gestures

A gesture should feel connected to the input, remain understandable, and hand off cleanly when released. Direct manipulation often benefits from close pointer tracking, but the exact behavior depends on the object, gesture, device, and product. The patterns and numbers below are examples to test—not universal requirements.

## 1. Tracking and release

During a direct drag, update position from the pointer's movement and keep the grab offset stable so the element does not jump. Smoothing can be appropriate for camera or object motion, but can make a UI drag feel detached if the element visibly lags behind the finger. On release, use the chosen behavior: settle, snap, dismiss, or continue with measured momentum.

Pointer capture can preserve a drag when the pointer leaves the target. Handle cancellation, lost capture, multi-touch, and interrupted gestures where relevant. Prevent text selection or native scrolling only in the region and gesture direction that the interaction actually owns. Preserve page scroll and browser navigation elsewhere.

## 2. Decide the movement contract

For each gesture, specify:

- what starts it, and which pointer or touch owns it;
- the axis or region it controls;
- the behavior at boundaries;
- what release does, including snapping or momentum if used;
- how cancellation, reversal, and a second input behave;
- how to complete the same task without the gesture when required.

A dismissal threshold or velocity can be useful, but tune and test it for the element size and task. Do not dismiss solely by velocity if that would make the result surprising or unsafe. A spring is one option for settling; a direct or timed transition may better suit other interactions.

## 3. Platform and accessibility

WCAG 2.5.7 (AA) requires functionality that uses a dragging movement to have a single-pointer alternative that does not require dragging, unless an exception applies. Consider buttons or menus for moving items, and other suitable alternatives for the actual task. Keyboard support may also be needed based on the component and applicable requirements.

Target-size requirements depend on the conformance level and applicable exceptions. WCAG 2.5.8 (AA) specifies a 24 by 24 CSS-pixel minimum or spacing alternatives, with exceptions; 44 by 44 is the enhanced target-size criterion in 2.5.5 (AAA), not a universal AA floor. Larger targets can still be a useful product choice, especially on touch devices. Check the required conformance target and platform guidance.

Gate hover-only behavior to hover-capable inputs when relevant, but do not make hover the only way to discover or operate a control. Keep focus visible and state available without motion. Respect `prefers-reduced-motion` where movement may cause discomfort; provide a path that preserves task completion and meaning.

## 4. Testing

Test likely input paths for the feature: mouse, touch, pen, keyboard, or assistive technology. A real device is valuable when touch behavior, browser gestures, or physical performance matter; if unavailable, report the limitation. Check cancellation, boundaries, repeated input, and the non-drag alternative where applicable.

## Check

1. Does the gesture track the user's intent without unexpected jumps or lag?
2. Are release, cancellation, bounds, and interruption behavior defined?
3. Are browser scrolling and other native gestures preserved outside the owned interaction?
4. Is a single-pointer alternative provided when required by WCAG 2.5.7?
5. Are target-size claims tied to the actual conformance criterion and exceptions?
6. Were relevant input methods and device behaviors tested or marked unverified?
