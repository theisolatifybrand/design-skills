# Layout

Compose around the content, task, brand, and interface behavior. Existing project conventions and relevant user needs take precedence over the example values below. For an in-depth responsive review, use `../../isolatify-critique/references/viewport-audit.md`.

## 1. Grid and spacing

Use a spacing scale when it improves consistency. Extend the project's scale if it works; do not force every gap, optical adjustment, or one-off layout value onto one fixed grid. Keep related elements visually grouped and make the relationship between within-group and between-group spacing clear.

```css
:root {
  --space-1: 4px;
  --space-2: 8px;
  --space-3: 12px;
  --space-4: 16px;
  --space-5: 24px;
  --space-6: 32px;
}

.shell {
  width: min(100% - 2rem, 76rem);
  margin-inline: auto;
}
```

These are example values, not required tokens. Use spacing, alignment, background, and borders to establish grouping; cards and dividers are options, not default wrappers.

## 2. Hierarchy and reading measure

Choose a content width that fits the text, language, and task. Long-form reading often benefits from a narrower measure than a dashboard or data table. Let media extend beyond the text column when it supports the composition. Avoid both unbroken line lengths that burden reading and arbitrary constraints that waste space.

Use grid tracks and flex children that can shrink where content requires it (`minmax(0, 1fr)` and `min-width: 0` are often useful). Give long strings a deliberate wrapping or scrolling behavior instead of allowing accidental overflow. These techniques are remedies for specific layout behavior, not universal declarations that all tracks must use one syntax.

## 3. Responsive composition

Choose breakpoints from the layout and content, not a device list alone. Test the widths where the composition changes and representative widths on each side. Recompose where needed: change order, density, alignment, or interaction only when it helps the task. A narrow screen need not mimic the desktop layout, but it should preserve essential meaning and actions.

WCAG 2.2 SC 1.4.10 (AA) generally requires reflow at 320 CSS px width, with exceptions for content that requires two-dimensional layout. SC 1.4.4 (AA) covers resizing text to 200% without loss of content or functionality. Check these criteria and exceptions when evaluating conformance; they do not prescribe one universal test device list.

Consider long translated strings, right-to-left direction, keyboard focus, safe areas, and virtual keyboards when they matter to the product. Logical CSS properties help layouts adapt to writing direction. Mirror only interface elements whose meaning depends on direction.

## 4. Viewport and scrolling behavior

Use dynamic viewport units or container sizing where browser chrome makes fixed viewport units unsuitable. `100dvh` may help with dynamic mobile viewports, while `100%` can avoid some `100vw` scrollbar overflow; test behavior in the target browsers. Reserve safe-area insets for controls that approach device edges. Make scroll regions and sticky content understandable and operable, and verify focus is not obscured.

A horizontally scrolling region can be appropriate for tables or collections. Make the interaction discoverable and preserve keyboard/touch access. Do not hide accidental overflow as a substitute for finding its cause; intentional clipping and full-bleed artwork can be valid when they do not hide needed information.

## 5. Content and visual rhythm

Let section size and density follow the content. Alternation, repetition, a dramatic full-bleed chapter, a quiet pause, or equal-height cards may all be right for the story. Use a repeated section pattern when it helps scanning; vary it when the content's hierarchy genuinely differs. Avoid decorative numbers, margins, overlaps, or asymmetry that do not support meaning.

## Check

1. Does the layout make grouping, reading order, and primary actions clear?
2. Are width, density, and measure appropriate to this content and task?
3. Do long strings, zoom, directionality, and relevant input methods behave appropriately?
4. Were applicable resize/reflow criteria evaluated with their exceptions?
5. Are clipping, scroll regions, sticky layers, and safe areas intentional and usable?
6. Are layout values grounded in the project or artifact rather than a fixed recipe?
