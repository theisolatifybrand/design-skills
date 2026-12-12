# Accessibility

Check accessibility against the relevant user needs, platform behavior, product requirements, and cited standards. This guide is practical implementation guidance, not a complete audit or legal certification. Classify findings as an applicable requirement, project constraint, or usability recommendation; check the success criterion's scope, conformance level, and exceptions before calling something a failure.

For a broader review, use `../../isolatify-critique/references/accessibility-audit.md`. The design-skill craft-floor reference summarizes key WCAG 2.2 criteria and caveats.

## 1. Semantics and operation

- Prefer native HTML controls when they match the interaction: links for navigation, buttons for actions, labels associated with form fields, and appropriate headings and lists. Custom controls may be appropriate, but must expose their name, role, state, and behavior to assistive technology.
- Check that controls have accessible names and that visible labels are represented in those names. Give decorative images empty alt text; provide useful alternatives for informative or functional images.
- Test the relevant interaction with a keyboard. Follow the expected keyboard pattern for the component type; don't assume every control uses the same keys. Ensure focus is visible, order is understandable, and dialogs or other layers manage and restore focus appropriately.
- Do not rely on color, position, sound, or motion alone when conveying essential meaning or state.
- Ensure users can identify errors and recover without losing entered data. Choose confirmation, review, reversibility, or undo according to the action's consequences; confirmation is not required for every destructive-looking action.

## 2. Contrast and color

Measure rendered foreground and background colors, including transparency and overlays. Identify applicable exceptions and text classification before reporting:

- WCAG 2.2 SC 1.4.3 (AA): generally 4.5:1 for normal text and 3:1 for large text (at least 24 CSS px regular or about 18.66 CSS px bold); criterion exceptions apply.
- SC 1.4.6 (AAA): generally 7:1 for normal text and 4.5:1 for large text; criterion exceptions apply.
- SC 1.4.11 (AA): 3:1 for visual information necessary to identify UI components/states and meaningful graphical objects against adjacent colors; exceptions apply. This does not make every decorative boundary or chart element subject to the same threshold.
- SC 1.4.1 requires color not be the only visual means of conveying information, indicating an action, prompting a response, or distinguishing an element.

A color tool can help identify a failing pair but cannot establish full-page conformance on its own. See `colour.md` for palette and measurement guidance.

## 3. Focus, keyboard, and layers

Provide a visible focus indication for keyboard users (WCAG 2.4.7 AA). Under SC 2.4.11 AA, author-created content must not entirely obscure the focused component. A particular ring width, offset, or color is an implementation choice; verify that it remains visible against its actual backgrounds and in forced-colors mode where relevant.

Test the expected keyboard behavior for each component: tab sequence, activation keys, arrow navigation, Escape behavior, focus entry/return, and traps as applicable. Use the component's platform convention rather than a one-size-fits-all key table. Provide a bypass mechanism for repeated blocks when required by SC 2.4.1.

Native `<dialog>` can support modal behavior, but still verify naming, initial focus, close behavior, and focus return in target browsers. Custom dialogs and menus need equivalent semantics and interaction handling. Do not hide a closing layer in a way that leaves focus or pointer input blocked.

## 4. Forms and content

- Give fields persistent accessible labels; placeholder text is not a robust substitute. Associate instructions and errors programmatically where useful.
- Identify errors in text and provide a useful correction path when one is known. Preserve entered values when validation fails.
- Use appropriate input types, autocomplete, and input modes to support browsers and assistive technology.
- Ensure text can be resized to 200% without loss of content or functionality (SC 1.4.4). Check reflow at 320 CSS px width for SC 1.4.10; exceptions exist for content that requires two-dimensional layout.
- A 16px input size can prevent automatic zoom in some mobile browsers, but it is a compatibility/usability technique, not a WCAG minimum.
- Use headings, landmarks, and document structure to support navigation. Verify the actual screen-reader experience when the review claims it.

## 5. Targets, gestures, motion, and time

WCAG 2.2 SC 2.5.8 (AA) generally requires pointer targets of at least 24×24 CSS px or sufficient spacing, with exceptions. SC 2.5.5 (AAA) generally uses 44×44 CSS px, also with exceptions. Larger targets are often beneficial, especially for touch, but name the level and exceptions when reporting conformance.

Check SC 2.5.1 for multipoint or path-based gestures and SC 2.5.7 for dragging movements; provide an applicable single-pointer alternative. A keyboard alternative is a separate operability concern and should be tested when relevant.

Respect the user's reduced-motion preference and preserve essential meaning and controls without nonessential movement. WCAG includes specific criteria, including 2.2.2 (A) for certain moving, blinking, or scrolling content and 2.3.3 (AAA) for interaction-triggered animation; it does not require all animation to stop for every user or situation. Provide pause/stop controls when the applicable criterion or product need calls for them.

## 6. Review and report

1. Identify the page, flow, component, user needs, and claimed WCAG level, if any.
2. Check relevant states and input methods using the evidence available: rendered views, keyboard, assistive technology, source, automated checks, and manual measurements.
3. Cite the specific criterion, scope, location, evidence, and impact for a verified requirement failure.
4. Label recommendations as recommendations, not WCAG failures. Distinguish automated results from manual review.
5. Record untested states, browsers, themes, or assistive technologies as not verified. A limited check is not a conformance claim.

## Check

1. Are the relevant user needs and applicable criteria in scope identified?
2. Are the names, roles, states, focus, and keyboard behavior understandable and operable?
3. Are applicable contrast pairs and non-color cues verified on the rendered interface?
4. Can the user resize and reflow content as required, and use alternate gesture paths where applicable?
5. Are forms and errors understandable, recoverable, and data-preserving?
6. Are motion and time-based behaviors appropriate to the user's preferences and applicable criteria?
7. Does the report separate verified requirements, project rules, recommendations, and unverified areas?
