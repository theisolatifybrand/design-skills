# Responsive and viewport review

Use for a requested responsive audit or when a change may affect layout across viewports. This is a review method, not a redesign mandate. Choose the routes, widths, states, devices, and zoom levels that match the product and risk; do not imply that one fixed matrix covers every interface.

## 1. Define coverage

Record relevant routes, layouts, interaction states, content extremes, input modes, and exclusions. Consider states that change the geometry: open navigation, validation messages, long field values, empty or dense tables, banners, dialogs, and sticky controls. Inspect the project's breakpoints and determine where content actually changes behavior.

WCAG 2.2 SC 1.4.10 (AA) specifies reflow at 320 CSS px width for most content, with exceptions for content that requires two-dimensional layout. SC 1.4.4 (AA) covers text resizing to 200% without loss of content or functionality. Check the criteria and their scope; these are not a requirement to test every product at a fixed phone/tablet/desktop list.

## 2. Inspect the rendered layout

At representative widths and heights, look for:

- clipped, overlapping, unreachable, or obscured content;
- unexpected horizontal scrolling or content escaping its intended container;
- labels and actions that wrap or become ambiguous;
- sticky regions that cover focus or content;
- dense or empty states that change the hierarchy;
- controls or content whose interaction changes with pointer, keyboard, or touch.

Intentional overflow—such as a data table with its own scroll container, a full-bleed image, or a controlled marquee—may be appropriate. Check that it remains understandable and operable.

## 3. Diagnose and recommend

Find the cause before changing the symptom. Useful options include revisiting track constraints, text wrapping, intrinsic sizing, container behavior, content composition, safe-area insets, or the breakpoint where a layout stops fitting. Choose based on the code and content; no CSS recipe is universally correct.

Avoid hiding overflow, disabling zoom, shrinking all text, or removing meaningful content as quick fixes. A content change can be appropriate when the product owner approves it and users retain necessary information; responsive review should not silently make that decision.

Classify findings by impact and evidence. A clipped primary action is more consequential than an awkward but usable line wrap. Report preferences as preferences, not defects.

## 4. Verify fixes

1. Capture or record the failing viewport/state where visual evidence is available.
2. Fix the shared cause when practical rather than patching each instance independently.
3. Recheck affected breakpoints, nearby widths, relevant content states, and zoom; expand coverage when the fix may shift another boundary.
4. Record before/after evidence when available and state what was not tested.
5. Add an appropriate regression check when proportionate and supported by the project.

## Report template

```text
SCOPE      <routes, widths, states, zoom, and exclusions>
FINDING    <location/state> — <observed behavior> — <impact and evidence>
CHANGE     <root cause and fix, if requested>
VERIFIED   <viewports/states/method actually checked>
NOT CHECKED <important gaps and why>
```

## Check

1. Does the chosen coverage match the project and risk?
2. Are applicable resize/reflow criteria correctly scoped?
3. Are findings based on a rendered state or reproducible source evidence?
4. Is the distinction between broken behavior, awkwardness, and preference clear?
5. Are affected states rechecked, and are coverage gaps explicit?
