# Accessibility

This file decides the access floor: which criterion applies, what the number is, and what
the correct implementation looks like. It is the only file that blocks a delivery on its own.

Craft values a reviewer also needs (spacing, radius, type) live in `craft-floor.md`. Here the
numbers are legal floors, not taste.

## The criteria, with numbers

| WCAG 2.2 | Requirement | Number |
|---|---|---|
| **1.4.3** Contrast, text | Body text against its rendered background | **4.5:1** |
| **1.4.3** Contrast, large text | 24px, or 18.67px at bold weight | **3:1** |
| **1.4.11** Non-text contrast | Borders, icons, focus rings, chart lines, control boundaries | **3:1** |
| **1.4.4** Resize text | Text scales to 200% with no loss of content | 200% |
| **1.4.10** Reflow | No horizontal scroll at 320px CSS width | 320px |
| **2.4.11** Focus not obscured | A focused element is never covered by sticky chrome | header height in `scroll-padding-block-start` |
| **2.4.13** Focus appearance (AAA) | 2px solid perimeter, 3:1 against adjacent colours | 2px / 3:1 |
| **2.5.8** Target size (AA) | 24×24px, or 24px circle spacing between neighbours | 24px |
| **2.5.5** Target size (AAA) | Touch targets | **44×44px** |
| **2.5.7** Dragging | Every drag has a single-pointer alternative | a button path |
| **2.5.1** Pointer gestures | Multipoint gestures have a single-pointer path | a button path |
| **2.2.2** Pause, stop, hide | Motion or auto-updating content over 5s gets a pause | 5s |
| **1.4.1** Use of colour | Colour is never the only carrier of meaning | icon, label or underline |
| **1.3.1** Info and relationships | Heading order, landmarks, lists, tables with headers | semantic elements |

Aim 44×44 for touch and 40×40 for desktop pointer. The 24px AA floor only passes its spacing
test when two small targets keep 24px of clear circle between them; a 20px target needs 4px
of gap and is still a compromise.

Measure the **rendered** pair: the actual colour behind the text after alpha, scrim, gradient
or image. Disabled text and logos are exempt from 1.4.3; placeholders are not, and should
reach 3:1 at least.

## Native first

| Need | Use | Never |
|---|---|---|
| An action | `<button type="button">` | `<div onClick>`, `<a href="#">` |
| Navigation | `<a href>` | `<span role="link">` |
| A field | `<input>` with a `<label>` | a styled div with `contenteditable` |
| A dialog | `<dialog>` + `showModal()` | a portal div with `aria-modal` and no inert |
| A disclosure | `<details>`/`<summary>`, or a button with `aria-expanded` | a click handler on an icon with no state |
| A list of things | `<ul>` / `<ol>` | a stack of divs with dashes |

Native elements carry keyboard, focus, form and screen-reader behaviour for free. Add ARIA
only where the platform has no equivalent, and remove it when you replace a native element
by mistake. A wrong `role` is worse than no role.

## Focus

- Style `:focus-visible`, not `:focus`. The mouse user does not need a ring; the keyboard user
  cannot work without one.
- Keep the browser ring when you can. If you replace it: 2px perimeter, 2px offset, **3:1**
  against every colour it crosses, and it must survive on top of an image or a filled button.
- Never `outline: none` without a verified replacement.
- `:focus-within` on composite wrappers, so a card holding the focused control shows it.
- `forced-colors: active` must keep a visible edge. A shadow ring needs
  `border: 1px solid transparent` underneath so the system colour paints one.
- Never move focus during an animation callback. Move it after the state is true.
- Scrolling a focused element into view must clear sticky headers: `scroll-padding-block-start`
  equals the header height on the scrolling container.

## Keyboard

| Element | Keys |
|---|---|
| Every control | Enter or Space activates. Tab reaches it. |
| Tabs, menus, toolbars, radio groups, segmented controls | Roving tabindex: one Tab stop, arrows move inside, Home/End jump |
| Combobox with a listbox | `aria-activedescendant` on the input, arrows move the active option |
| Dialog | Tab is trapped inside, Escape closes, focus returns to the trigger |
| Popover, menu, drawer | Escape closes the last opened layer only |
| Scroll container with no focusable child | `tabindex="0"` and `role="region"` with a name |
| Skip link | First focusable element, targets `<main id="main">` |
| SPA route change | `document.title` updates, focus moves to the `<h1>` or `<main>` |
| Page that opens with a modal | Focus lands inside; the background is inert |

Rules: only `tabindex="0"` and `tabindex="-1"`, never a positive value. Visual order equals
DOM order — no `order`, `row-reverse` or grid placement that reorders focus. Every pointer
path has a keyboard path, including drag, swipe, resize and paint.

## Overlays

```html
<dialog id="confirm" aria-labelledby="confirm-title" aria-describedby="confirm-body">
  <h2 id="confirm-title">Delete “Q3 report”?</h2>
  <p id="confirm-body">The report and its 12 versions are removed. This cannot be undone.</p>
  <button type="button" autofocus>Keep report</button>
  <button type="button">Delete report</button>
</dialog>
```

```js
dialog.showModal(); // background inert, Escape handled, focus moved inside
```

- Prefer `<dialog>` and `showModal()`. It gives you inert background, Escape and focus.
- A custom overlay needs `role="dialog"`, `aria-modal="true"`, a name via `aria-labelledby`,
  and `inert` on everything outside the portal.
- Focus the first control, except in a destructive confirm: focus the least destructive action.
- Return focus to the element that opened it, on close.
- `overscroll-behavior: contain` so the page behind does not scroll.
- An overlay that closes must never leave the page blocked: the backdrop gets
  `pointer-events: none` as soon as the close starts.

## Forms

- Every input has a `<label for>` or a wrapping label. **A placeholder is never a label.**
  Label and control share one hit target.
- Correct `type`, `name`, `autocomplete` and `inputmode`. A phone field gets
  `inputmode="tel"`; an email gets `autocomplete="email"`.
- Never block paste. Never disable the submit button until the form is valid; validate on
  submit, then keep the button live and explain the failure.
- A failing field gets `aria-invalid="true"` and `aria-describedby` pointing at its message.
  Focus moves to the first invalid field after submit.
- Keep every entered value when validation fails. Losing a form is a data-loss bug.
- Inputs render at **16px** on mobile or Safari zooms the page.
- Errors are instructions next to the field: "Choose a password with at least 8 characters".
  Never "Invalid input". Never "Oops".
- Multi-error submit: an error summary at the top, focusable, each item linking to its field,
  plus the inline messages.
- An unsaved-changes guard on close. A password-manager-friendly form: real inputs, real
  names, no custom widget pretending to be one.

## Names

- An icon-only control needs `aria-label` naming the action: "Delete project", not "Trash".
- The visible label text must appear inside the accessible name. "Save draft" stays "Save
  draft", not "Submit form".
- Decorative images get `alt=""`. Informative images describe the meaning, not the pixels.
  Functional images describe the action ("Search", not "magnifying glass").
- Decorative layers get `aria-hidden="true"` and `pointer-events: none`, never on an ancestor
  of a focusable element.
- One `<main>` per page. Headings descend; a heading describes its section.
- Alt text by purpose: **decorative** empty, **informative** the meaning, **functional** the
  action, **complex** a short description plus a longer text nearby.

## Announcements

| Situation | Mechanism |
|---|---|
| A field error tied to the field | `aria-describedby` on the input |
| A status update with no focus change ("Saved") | `role="status"`, polite |
| An urgent unrequested error | `role="alert"`, used sparingly |
| A toast with an action, or an error | No auto-dismiss, and a close button |
| A busy region | `aria-busy="true"` on the region while it loads |

Mount the empty live region **before** you put text in it. A region created with its text
already inside is often not announced. Never announce success with `assertive`.

## Reduced motion

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

Keep outside the block: opacity fades under about 150ms, spinners, the brief press scale, and
any state change that would otherwise be invisible. Replace travel with a cross-fade, kill
parallax, kill autoplay, stop idle loops, and render the final state of any scroll-driven
scene. The content and the meaning must survive at motion zero.

## The escalation list

These are always **HIGH**, always fixed before delivery, and never averaged down because the
surface is minor.

1. No accessible name on a control or a link.
2. No visible focus indicator.
3. A pointer-only path: drag, hover-only menu, swipe-only action.
4. Motion that ignores `prefers-reduced-motion`.
5. Clipped or unreachable content at 320px or at 200% zoom.
6. A failing contrast pair, text or non-text.
7. Meaning carried by colour alone.
8. A destructive action with no confirm, undo or distinct treatment.
9. Truncation with no way back to the value.
10. Content hidden past a scroll edge or behind an uncued disclosure.
11. An error message that names no recovery.
12. A status colour used against its meaning.
13. A state change carried by motion alone.
14. A form that loses the user's input on failure.

## Check

1. Every text pair on the rendered background measured: 4.5:1 body, 3:1 large.
2. Every border, icon and focus ring measured at 3:1.
3. Tab through the whole page: every stop visible, in reading order, no trap outside a dialog.
4. Escape closes the last layer; focus returns to the trigger.
5. A dialog, drawer or menu opened with the keyboard alone, used and closed.
6. Every drag or swipe has a visible button alternative.
7. 320px and 200% zoom: no horizontal scroll, no clipped control, no obscured focus target.
8. Every input has a real label, a 16px mobile size, and a message tied by
   `aria-describedby`.
9. Submit a failing form: focus lands on the first error, values are kept, the summary works.
10. The live region exists before its text, and success is never `assertive`.
11. Reduced motion renders the final state, with no travel animation and no autoplay.
12. The escalation list has been read against the actual page, and each item is either fixed
    or reported as not checked.
