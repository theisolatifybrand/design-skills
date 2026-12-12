# Icons

Use a coherent icon vocabulary appropriate to the product and platform. Reuse an existing set when it fits; a consistent set can be created or extended when there is a real need. Grid, stroke, keyline, and size values depend on the selected family and rendering context.

## 1. Choose and apply a set

- Check the icon's meaning at its intended size; visual balance can vary across silhouettes even when view boxes match.
- Keep stroke, fill, corner treatment, optical weight, and level of detail coherent within the set. Exceptions may be appropriate for brand assets or established platform symbols.
- Use a consistent source and rendering approach where that improves reliability. Raster icons can be appropriate for detailed artwork; vector icons often suit scalable UI symbols.
- Avoid mixing unrelated sets without a reason. Emoji may be suitable in products whose voice and platform support them; do not rely on emoji for precise or critical interface meaning.

## 2. Semantics and contrast

Decorative icons should not add redundant screen-reader output. An icon-only control needs an accessible name that describes its action or purpose; a visible text label is usually clearer where space allows. Provide a text or other perceivable equivalent when an icon conveys information that is not already available.

Check contrast when an icon is required to identify a control, state, or meaningful graphical object. WCAG non-text contrast applies to relevant visual information; it does not impose one contrast ratio on every decorative icon. Check focus indicators and control boundaries against the applicable criterion and conformance target.

## 3. Direction, size, and placement

Choose size and hit area for the context and applicable platform/accessibility requirements. WCAG target-size criteria have different levels and exceptions; a 44 by 44 CSS-pixel target is not a universal AA minimum. Larger targets may be beneficial for touch. Keep the interactive target separate from the artwork dimensions when needed.

Mirror icons only when their meaning is directional and follows reading direction. Logos, clocks, playback symbols, mathematical notation, and physical directions may need to remain unchanged; check their semantics and platform convention.

Align icons optically with text and neighboring controls. Use inline sizing or design tokens where they help the set respond to context; fixed sizes are also appropriate for stable interface controls.

## Check

1. Does the icon communicate clearly at its actual rendered size?
2. Are the icon source, visual weight, and exceptions coherent with the product?
3. Do decorative and informative icons have appropriate accessible treatment?
4. Does an icon-only control have an accessible name that identifies its action?
5. Are applicable contrast, focus, and target-size requirements met for the stated conformance level?
6. Is directionality correct for the icon's meaning and locale?
