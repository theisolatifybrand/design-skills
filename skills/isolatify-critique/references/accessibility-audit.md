# Accessibility review

Assess the stated scope against applicable user needs and accessibility criteria. This guide supports a manual review; it is not legal advice or a substitute for full conformance testing. Check each criterion's version, level, scope, and exceptions before reporting a failure. See `../../isolatify-design/references/craft-floor.md` for a concise summary of key WCAG 2.2 criteria.

## 1. Set the review scope

Record the route, states, input methods, browsers, assistive technologies, and claimed conformance level that are in scope. Use evidence suited to the question: source inspection, rendered views, keyboard operation, contrast measurement, screen-reader testing, or automated scans. A tool result is evidence only for the checks it actually performed.

## 2. Criteria to consider

| Criterion | Summary | Important qualification |
|---|---|---|
| **1.4.3 (AA)** Contrast (minimum) | Generally 4.5:1 for normal text and 3:1 for large text (24 CSS px regular or about 18.66 CSS px bold) | Exceptions apply; evaluate the rendered foreground/background pair. |
| **1.4.6 (AAA)** Contrast (enhanced) | Generally 7:1 for normal text and 4.5:1 for large text | AAA, not an AA requirement; exceptions apply. |
| **1.4.11 (AA)** Non-text contrast | 3:1 for visual information necessary to identify UI components/states and meaningful graphical objects against adjacent colors | Exceptions apply; decorative items are not all subject to this rule. |
| **1.4.1 (A)** Use of color | Color is not the only visual means of conveying information, indicating an action, prompting a response, or distinguishing an element | Check the actual information being conveyed. |
| **1.4.4 (AA)** Resize text | Text can be resized to 200% without loss of content or functionality | Test actual content and controls. |
| **1.4.10 (AA)** Reflow | Content reflows at 320 CSS px width without two-dimensional scrolling | Exceptions exist for content requiring two-dimensional layout. |
| **2.4.7 (AA)** Focus visible | Keyboard focus is visible | The criterion does not prescribe a universal 2px ring. |
| **2.4.11 (AA)** Focus not obscured (minimum) | Focused components are not entirely hidden by author-created content | Check scrolling, sticky regions, and overlays. |
| **2.5.8 (AA)** Target size (minimum) | Generally 24×24 CSS px or the defined spacing alternative | Exceptions apply. Larger targets can be a usability improvement. |
| **2.5.5 (AAA)** Target size (enhanced) | Generally 44×44 CSS px | AAA, not an AA minimum; exceptions apply. |
| **2.5.1 / 2.5.7 (A)** Pointer gestures / dragging | Multipoint or path-based gestures and dragging movements have applicable alternatives | Check each criterion's specific requirements and exceptions. |
| **2.2.2 (A)** Pause, stop, hide | Certain automatically moving, blinking, scrolling, or updating content has a way to pause, stop, or hide | Scope, duration, and exceptions in the criterion matter. |
| **2.3.3 (AAA)** Animation from interactions | Interaction-triggered motion can be disabled unless essential | AAA; support reduced-motion preferences as good practice even when this criterion is not in scope. |

Disabled-control exemptions, logo exceptions, and other exceptions are criterion-specific. Do not apply one exception across all criteria. APCA may help compare designs, but is not a replacement for a WCAG contrast check.

## 3. Practical checks

### Structure, names, and operation

- Check that interactive elements expose the correct accessible name, role, and state.
- Test keyboard access and the expected pattern for each control type, including focus entry/return and dismissal for dialogs or menus.
- Check focus visibility and whether sticky content or overlays obscure the focused control.
- Check that meaningful content and state are not communicated by color, location, or motion alone.
- Inspect headings, landmarks, instructions, and reading order in the actual product.

### Forms and feedback

- Check that inputs have persistent programmatic labels and relevant instructions.
- Check that errors identify the field or problem, are announced appropriately, and provide a recovery path where one is known.
- Check that failed validation preserves entered data and that required actions remain operable.
- Verify that live-region roles and update timing fit the message's urgency and purpose.

### Motion, time, and gesture

- Review moving content against the exact pause/stop criteria and the user's preferences.
- Verify that essential information and controls remain usable with reduced motion.
- Test applicable pointer alternatives to multipoint gestures or dragging. Test keyboard operation separately where relevant.

## 4. Prioritize and report

Severity reflects user impact and scope; a reported criterion failure should be specific and evidenced. Include:

- location and affected state;
- the criterion, conformance level, and exception analysis when applicable;
- what was observed and how it was checked;
- users or tasks affected;
- a practical remediation;
- untested browsers, assistive technologies, states, or criteria as **Not verified**.

Automated scans can find some issues but do not establish conformance. Do not infer full accessibility from source or screenshot inspection alone. Keep design recommendations separate from verified requirement failures.

## Check

1. Is the scope and conformance target stated, if one was provided?
2. Are criteria checked only where they apply, with their exceptions considered?
3. Are findings grounded in direct evidence and linked to a user impact?
4. Are automated results separated from manual and assistive-technology checks?
5. Are recommendations distinguished from verified failures?
6. Are all important limitations marked **Not verified**?
