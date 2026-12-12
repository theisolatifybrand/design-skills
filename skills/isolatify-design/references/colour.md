# Colour

Build a palette that supports the product's identity, hierarchy, states, and accessibility needs. The right number of hues, ramp steps, and theme variants depends on the interface. Begin with the project's current tokens and brand rules; do not replace a working palette just to conform to a template.

## 1. Roles before ramps

Inventory the colors already used, where they appear, and which roles they serve. A small surface may need a handful of semantic tokens; a larger product may need ramps and theme mappings. Common roles include:

- page, raised, recessed, and overlay surfaces;
- primary, secondary, inverse, and disabled text;
- subtle, default, and strong borders;
- brand/accent actions and their foregrounds;
- status roles such as success, warning, and error, where the product uses them;
- focus and selection indicators.

Use names that describe how a value is used, rather than making component code depend on a hue name. Keep raw values or primitives organized in the project's conventions, and map repeated or theme-sensitive use through semantic roles. A token model should reduce real drift—not add layers to a one-off surface.

## 2. Build or adapt palette values

For a new palette, perceptual spaces such as OKLCH can help generate and compare ramps; use a tool when precise conversions, gamut handling, or duplicate detection matter. Constant hue, even lightness steps, exact ramp counts, and fixed accent percentages are not universal requirements. Adjust hue, chroma, lightness, and number of steps to fit the brand and useful states, then check the rendered interface.

Neutrals can be tinted or neutral. Status colors should remain distinguishable from one another and from the brand accent in the actual interface; hue distance alone does not guarantee legibility or meaning. Pair color with labels, icons, patterns, or other cues when color alone would carry information.

A generated scale is a source of candidates, not a design decision. Keep the values the product needs and remove unused values when doing so is safe and useful.

## 3. Contrast and meaning

Measure the rendered foreground/background pair, including transparency, image, scrim, gradient, and state. Identify the applicable WCAG criterion and level before classifying a result:

- WCAG 2.2 SC 1.4.3 (AA) generally requires 4.5:1 for normal text and 3:1 for large text (at least 24 CSS px regular or about 18.66 CSS px bold), subject to criterion exceptions.
- SC 1.4.6 (AAA) uses 7:1 for normal text and 4.5:1 for large text, with its own scope and exceptions.
- SC 1.4.11 (AA) requires 3:1 for visual information needed to identify UI components/states and meaningful graphical objects against adjacent colors, subject to exceptions. It does not make every decorative border or chart mark subject to one blanket ratio.
- SC 1.4.1 requires that color not be the only visual means of conveying information, indicating an action, prompting a response, or distinguishing an element.

A contrast calculator supports the check but does not establish full conformance. Where a pair fails, possible fixes include changing lightness, surface, opacity, text weight/size, or adding a robust surface behind it; changing hue may also be the right brand decision. Retest the actual pair.

APCA or perceptual contrast tools may help compare candidates during design, but do not describe their scores as WCAG conformance unless the applicable standard says so.

## 4. Themes and state

For supported themes, map shared semantic roles to theme-specific values and check important text, control, focus, disabled, hover, selected, and error states. A light-mode pass does not prove dark-mode contrast. Choose a theme switching mechanism that fits the existing application; avoid conflicting sources of truth.

Color should not be the sole signal for success, error, selection, focus, or chart categories. Test the way the interface communicates those states in the rendered product and with relevant assistive technology.

## 5. Gradients and wide gamut

Use a gradient when it supports material, depth, atmosphere, or hierarchy—not just because a gradient is available. Choose interpolation and stops by visual inspection across the target browsers and displays. Gradient text, blur, and high-chroma color are stylistic choices, not defects by themselves.

When using Display-P3 or other wide-gamut colors, provide a suitable fallback for the target environment and test the appearance on supported displays. Match the project's CSS color-space conventions and progressive-enhancement needs.

## 6. Review procedure

1. Inventory current values and role usage before editing.
2. Identify duplicates, inaccessible combinations, inconsistent states, and values with no known use; do not delete values without checking consumers.
3. Preserve the existing system unless the task calls for a change. Propose semantic roles or themes only where they solve an observed need.
4. Measure applicable contrast pairs on their rendered surfaces and test meaningful interaction states.
5. Record the scope: values changed, relevant checks run, and any themes or states not verified.

## Check

1. Do repeated and theme-sensitive colors have understandable roles?
2. Does the palette fit the product rather than a default aesthetic recipe?
3. Are applicable text and non-text contrast requirements measured on the rendered result?
4. Can users distinguish meaning and state without relying on color alone?
5. Were all supported themes and relevant states checked—or is remaining coverage clearly marked unverified?
