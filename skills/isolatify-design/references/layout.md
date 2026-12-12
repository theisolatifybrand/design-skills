# Layout

This file decides the grid, the space, the composition and the behaviour under pressure:
where things sit, what holds together, and what happens at 320px, at 200% zoom, with
German copy and a 60-character email. Canonical values are in
`references/craft-floor.md`; this file is the working method.

## 1. One grid, one scale

- **8pt base**, with 4 for fine work: `4 8 12 16 24 32 48 64 96 128 192`.
- Every gap, pad and margin is a step on that scale. 37px and 15px are defects.
- Density-dialled variant: 8/12/16/24 for dense product UI, 24/32/48/64/96 for editorial.
- **One step per nesting level.** A card inside a section inside a page does not gap the
  same value at all three levels.

```css
:root {
  --space-1: 4px;  --space-2: 8px;  --space-3: 12px; --space-4: 16px;
  --space-5: 24px; --space-6: 32px; --space-7: 48px; --space-8: 64px;
  --space-9: 96px; --space-10: 128px;
  --shell: 1280px;      /* outer shell */
  --content: 960px;     /* text and composition cap */
}
```

## 2. Grouping and proximity

- **Space before borders.** Separate with air first, a tint second, a line or a box last.
- Inner gap ≈ 8px, outer gap ≈ 32px. Between-group must be **at least 2× within-group**.
- A heading sits closer to its own text than to the block above it. If the computed values
  say otherwise, the heading belongs to the wrong block.
- One project spacing step per nesting level, and a small set of shared edges everything
  aligns to. A single 4px drift off the shared left edge reads as careless.
- Group with **space first, background shape second, separator lines last.** A card is not
  the default wrapper for a paragraph.

## 3. Section rhythm

- **Alternate dense and open.** A page of equal sections is a list.
- Marketing sections hold **0.45–1.25 screens** of content, with about **a quarter screen**
  between them.
- A section under ~360px of content merges with its neighbour or gains its picture;
  495–708px is one screen; 708–1320px has no valid height and must be cut, split or
  restructured.
- The hero fills the first screen with nothing of the next section visible.
- Density within one surface stays consistent. A region **3× denser** than its neighbours
  needs a reason.

## 4. Content width

- Cap the reading column: **840–1040px** on large screens for composition, and 45–75
  characters for text (see `references/typography.md`).
- Endless-width text lines are unreadable. A dashboard that fills 2560px without a cap is
  a defect, not a feature.
- Let media go full-bleed while the text keeps its column. Containment is for reading;
  bleed is for emotion.

## 5. Grid recipes

```css
.shell    { max-width: var(--shell); margin-inline: auto; padding-inline: var(--space-5); }
.cols-12  { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); gap: var(--space-5); }
.cols-fit { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: var(--space-6); }
.split    { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: var(--space-7); }
```

- **`minmax(0, 1fr)` for any track that holds text.** A bare `1fr` will not shrink below
  its content and pushes the grid out of the viewport.
- **`min-width: 0`** on shrinking text children. **`flex-shrink: 0`** on icons, avatars and
  checkboxes.
- Prefer `auto-fit` with a real minimum over three fixed column counts.
- Container queries for components: `@container`, not a viewport `@media`. Note that
  `container-type: inline-size` collapses a shrink-to-fit box to zero width — set a width
  or a max-width first.

## 6. Control clearance

- Bordered or filled controls: **12px** minimum between them.
- Borderless text and icon buttons: **24px** between the visible glyphs.
- Unrelated groups: **24px+**.
- Controls must be distinguishable from content: a background, a border, an underline, or
  a consistent zone such as a toolbar.
- Hit areas may extend past the visible box with a pseudo-element — never `padding` on the
  input itself, which changes the layout.

## 7. Breakpoints come from content

- Move a breakpoint when the layout stops fitting, not at a device width.
- **Test both sides of every breakpoint:** the value and one pixel less (768 and 767). That
  is where squeezed and stretched layouts break.
- Standard sweep: **320, 390, 768, 1024, 1440, 1920**, plus landscape 844×390.
- Window classes, if the project follows them: 600 / 840 / 1200 / 1600.
- Use `clamp()` for fluid type and space instead of a breakpoint per size.

## 8. Viewport and safe areas

- **`100dvh`, never `100vh`** on mobile. `100%`, never `100vw`.
- `viewport-fit=cover` plus `env(safe-area-inset-*)` for edge-anchored controls.
- Content bleeds to the edge; controls float inside the margins and safe areas.
- Sticky chrome needs `scroll-padding-block-start` equal to the header height, so an
  anchor or a focused element is never hidden behind it.
- Overlay scroll containers need `overscroll-behavior: contain`.

## 9. Logical properties and direction

- Use logical properties for anything that mirrors: `margin-inline-start`,
  `padding-block-end`, `inset-inline-*`, `text-align: start`.
- Physical `left`/`right` only for safe-area geometry, plus a `[dir="rtl"]` override.
- **Visual order equals DOM order.** No `order`, `row-reverse` or grid-placement tricks to
  fix a reading sequence. Fix the markup.
- Mirror only reading-direction icons. Never mirror clocks, media controls, checkmarks,
  numbers or logos.

## 10. Hidden content needs a cue

- A scroll container shows a peeking item **16–32px** past the edge, so the eye knows there
  is more.
- A disclosure names what is hidden: "Show 12 more results", not "More".
- Scroll containers with no focusable child get `tabindex="0"` and a region name, so a
  keyboard user can reach them.
- Nothing important sits behind a hover that a touch device cannot produce.

## 11. Plan for growth

- **`min-height`, never a fixed `height`**, on anything containing text.
- `max-width` plus wrapping, not a wider container, for long labels.
- Test with real strings: a 60-character email, an ID with no spaces, a 1,000-row table,
  emoji, RTL, and German (+30–40% length) or Finnish (+30–40%).
- **A one-word button label is the riskiest element on the screen.** Give it room.
- Check 200% text zoom and 320px width. Both must keep every action reachable, with no
  horizontal scroll.
- Never park a critical action where the on-screen keyboard, zoom or a resize clips it.

## 12. Composition

- **One strong edge.** Pick a shared alignment line and let the page hang from it. Equal
  margins on every side read as a template.
- **One deliberate grid break per page:** a headline crossing the column, an image bleeding
  off the edge, a caption in the margin. One, not five.
- **Edge tension:** type runs close to the viewport edge, then the next section gets air.
- **Overlap is depth:** type over image, object over type, card over rule.
- **Density curve:** loud → quiet → loud. Never loud → loud → loud.
- **Responsive is a re-composition, not a shrink.** Decide what mobile keeps — the anchor,
  the headline, the action — and drop the rest without apology.
- Section order comes from the reader's questions, never from a template.

## 13. Failure list

- Horizontal scroll at 320px, 200% zoom or with German copy.
- `overflow-x: hidden` on the root used as a fix.
- Fixed `height` on a text container, or `100vh` on mobile.
- `width: 100vw`, a `1fr` track holding text, or an ellipsis in a flex child without
  `min-width: 0`.
- Equal margins everywhere; centred everything; no shared edge.
- **Cardification:** every paragraph in a rounded card.
- **Zigzag monotony:** three or more consecutive left/right splits.
- Section-header formula repeated: eyebrow, headline, paragraph, cards.
- Bento cells used as filler.
- A device-width breakpoint, or `display: none` on content to make a layout fit.
- Sticky header with no `scroll-padding-block-start`.
- Visually reordered content that does not match the DOM.

## Check

1. Every gap and pad is a step on the scale; 1–2px optical nudges are the only exception.
2. Inner gap smaller than outer gap, and headings closer to their own text.
3. Sections alternate density and hold 0.45–1.25 screens.
4. Text capped at 45–75 characters; composition capped at 840–1040px.
5. No track holding text uses a bare `1fr`; long strings test clean.
6. Breakpoints tested at N and N−1, plus 320, 390 and 1920.
7. `100dvh`, `100%`, safe-area insets and `scroll-padding` set where needed.
8. Nothing important is hidden behind hover, a scroll edge, or a sticky header.
9. German copy, a 60-character email and 200% zoom keep the layout intact.
10. One shared edge, one deliberate break, and a mobile composition that was re-decided.

Space values are graded in `references/craft-floor.md`. Type and colour rules live in
`references/typography.md` and `references/colour.md`. Layout failures at other widths are
listed in the viewport audit inside `isolatify-critique`.
