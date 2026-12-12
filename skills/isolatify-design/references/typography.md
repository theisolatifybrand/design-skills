# Typography

This file decides the type system: the faces, the scale, the measure, the spacing inside
the letters, and the loading that keeps it from moving. Canonical values live in
`references/craft-floor.md`; this file explains how to apply them and adds the rules that
only matter for type.

## 1. Two families, chosen for contrast

- **One display face, one text face.** A third only for code or numerals.
- **Pair for contrast of kind**, not of mood: serif display over sans text reads as a
  decision. Two near-identical sans-serifs read as a mistake.
- **Never use Inter, Roboto, Arial, Helvetica, Open Sans, system-ui or a generic serif as
  the identity face.** They are the default of every model. If the subject has no
  typeface, choose one from the subject's world — a ticket, a label, a sign, a book.
- **Source and self-host**, or load from one foundry with a real licence. Name the face in
  the brief and say why it belongs to this brand.

| Direction | Display logic | Text logic |
|---|---|---|
| Editorial | High-contrast serif, tight tracking, large sizes | Neutral sans or a quiet serif at body size |
| Industrial | Condensed grotesque, heavy weights | Grotesque or mono for detail |
| Botanical | Humanist serif, generous ascenders | Airy sans, light tracking |
| Brutalist | One heavy grotesque, huge, very tight | The same face, small |
| Cinematic | Wide display, small caps | Small sans, wide tracking |
| Technical | Grotesque with tabular figures | Mono only for data, never as costume |
| Luxury | Thin serif or wide sans, wide tracking | Light sans at larger size |
| Playful | Rounded display, one weight | Friendly sans, normal tracking |

## 2. The role scale

Five roles, not eight sizes. Every size is a step on one ratio (1.2–1.25). Name roles by
use, then map them to real rem values.

| Role | Size | Line-height | Weight | Tracking | Use |
|---|---|---|---|---|---|
| Display | `clamp(2.5rem, 6vw, 4.5rem)` | 1.05–1.1 | 500–700 | −0.02 to −0.04em | Hero, one word, one number |
| Title | `2.25rem` | 1.1 | 600 | −0.02em | Section opener |
| Heading | `1.5rem` | 1.2 | 600 | −0.01em | Card or block title |
| Body | `1rem`–`1.125rem` | 1.5–1.6 | 400 | 0 | Paragraphs, controls |
| Caption | `0.8125rem` | 1.4 | 400–500 | +0.02em (caps: +0.06em) | Labels, meta, footnotes |

Product-interface variant: title `1.5rem`/1.2/600, heading `1.125rem`/1.3/600, body
`1rem`/1.5/400, caption `0.8125rem`/1.4/400. Deep heading levels may share a size when
weight and colour separate them.

- **Size in `rem`**, never `px` in a system. Body floor 16px; 14px only for dense product
  UI; captions 13px; rarely below 12px.
- **Inputs render at 16px on mobile** or Safari zooms the page on focus.
- **Hierarchy is size + weight + colour.** Demote with a weight step and a ~60% text
  colour; promote with weight and near-black. One weight step (400→500) is emphasis
  inside a role — not a size change.
- **Title ÷ body ≥ 2.5×.** Hero 4–6×. Display ceiling 6rem, unless the device is
  type-as-image, which may reach 40–60% of viewport height.

```css
:root {
  --text-display: clamp(2.5rem, 6vw, 4.5rem);
  --text-title: 2.25rem;
  --text-heading: 1.5rem;
  --text-body: 1.0625rem;
  --text-caption: 0.8125rem;
  --leading-display: 1.06;
  --leading-heading: 1.2;
  --leading-body: 1.55;
}
```

## 3. Line-height

- **Unitless only.** `1.55`, never `24px` or `1.5rem`.
- Display 1.05–1.15, headings 1.2–1.3, body 1.5–1.65, long-form 1.6–1.75.
- **Any text that wraps to 3+ lines needs ≥ 1.4** — card descriptions, table cells,
  narrow columns.
- Serif body text needs slightly more leading than sans at the same size.
- Never `leading-none` on text that can wrap.

## 4. Measure and wrapping

- **45–75 characters per line** (~65 ideal). Cap it with `max-width` in `ch`, always.
  Never over 80ch. Long-form may reach 75ch; UI text stays near 45–60ch.
- `text-wrap: balance` on headings and short descriptions only. Chromium stops balancing
  past ~6 lines, so never on paragraphs.
- `text-wrap: pretty` on paragraphs to avoid orphans.
- `overflow-wrap: break-word` for IDs, URLs and emails. `white-space: nowrap` on badges
  and short labels. `text-align: start` in UI, never `justify`.
- `hyphens: auto` only with a set `lang`, and never in headings.
- Set `lang` and `dir` on the root, and wrap mixed-direction values in `<bdi>`.

## 5. Tracking by size and case

| Case | Tracking |
|---|---|
| Display 24px+ | −0.01 to −0.04em |
| Headings | −0.01 to −0.02em |
| Body | 0 |
| Caption, sentence case | +0.01 to +0.02em |
| Uppercase labels ≤14px | +0.05 to +0.14em |

Tracking is a heuristic: report it only where it breaks the project's own scale or makes
text hard to read. `font-kerning: none` is never a fix.

## 6. Set display type by cap height

Font-size guessing makes a headline land at 34px instead of 40px. Measure the cap ratio
once, then solve for the size.

```js
// capRatio for a face is stable: ascent of "H" over the font size
const capRatio = measureText('H').actualBoundingBoxAscent / fontSize;
const fontSize = capHeight / capRatio;          // 34px cap at 0.7 → 48.6px
```

- Use it whenever the type is the design (a giant word, a headline that must align to a
  rule or an image edge).
- Leave `font-optical-sizing: auto` on. Set custom axes (e.g. `"GRAD"`) only when the face
  exposes them.
- Set `text-box: trim-both cap alphabetic` in tight buttons and badges so the visual box
  matches the ink.

## 7. Numerals

- `font-variant-numeric: tabular-nums` on timers, counters, prices, scores and any numeric
  column. Proportional figures in prose.
- Use `Intl.NumberFormat`, `Intl.DateTimeFormat` and `Intl.PluralRules`. Never
  `n === 1 ? '' : 's'`.
- Relative timestamps become absolute after about a week.
- Axis labels and chart ticks inherit the tabular setting.

## 8. Truncation

```css
.one-line { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.n-lines {
  display: -webkit-box; -webkit-box-orient: vertical;
  -webkit-line-clamp: 3; overflow: hidden;
}
```

- `-webkit-line-clamp` does nothing without `-webkit-box` and `-webkit-box-orient`.
- **Every truncated value needs a way back:** expand, a detail view, or a tooltip that
  opens on focus as well as hover. Truncation with no way back is a finding.
- Ellipsis in a flex child needs `min-width: 0` on the ancestor.
- Never render `...` or `--` as literal text; use the real value or a real empty state.

## 9. Weight rules

- **400 or heavier below 18px.** 100–300 only at 28px+ and only after a contrast check.
- Load every face you use. A synthesised bold is a defect, not a shortcut.
- `font-synthesis: none` on the body hides missing faces by refusing to fake them — use it
  only when you have loaded the correct weights.
- Emphasis in UI: one weight step or a colour change, not italic by default.

## 10. Loading without a shift

- Subset to the characters you use, and preload only the display face:
  `<link rel="preload" as="font" type="font/woff2" href="…" crossorigin>`.
- `font-display: swap` for text faces, `optional` for a display face that must not flash.
- **Match the fallback metrics** so the swap does not move the layout:

```css
@font-face {
  font-family: "Fallback";
  src: local("Arial");
  size-adjust: 96%; ascent-override: 90%; descent-override: 22%;
}
```

- Reserve space for anything that loads late. A layout shift after the fonts arrive is a
  defect, and hiding the text until the font lands is not a fix.
- Two families means at most four files. Do not ship nine weights to use two.

## 11. Optical alignment

- Mathematical centring is not visual centring. Nudge 1–2px where the eye disagrees.
- Icon-side padding in a button is 2px less than the text side.
- Round glyphs (O, C, S) sit 1px below the cap line to look level. Fix asymmetric glyphs
  in the SVG `viewBox`, not with a transform.
- Hanging punctuation and bullets hang slightly outside the text box so the ink aligns.
- `text-underline-position: from-font`, with a real offset, beats a default underline.

## 12. Housekeeping

- Type the characters, do not fake them: `…`, `—`, `–`, curly quotes, `×`, `°`.
- Use a non-breaking space inside short units and before a lone dash (`10 kg`,
  `Page 4`), never a run of spaces.
- Store text in natural case and use `text-transform` only for display.
- `-webkit-font-smoothing: antialiased` once on the root, never per component.
- Never `user-select: none` on body text or layout.
- Style with properties (`font-weight: 650`, `font-variant-numeric`), not with tags.

## 13. Failure list

- Inter, Roboto, Arial or system-ui carrying the brand.
- Five sizes that are really three, or eight sizes with no ratio.
- `px` line-height, or `leading-none` on wrapping text.
- Measure past 80ch, or uncapped paragraphs on a wide screen.
- Weight 300 at 15px. Synthesised bold. Italic as the only emphasis.
- `text-wrap: balance` on paragraphs. `text-align: justify` in app UI.
- Proportional figures in a counter, a price column or a table.
- Truncation with no way back. Literal `...` in rendered text.
- Inputs under 16px on mobile.
- A font swap that moves the layout.

## Check

1. Two families, and neither is a banned identity face. Both loaded at the weights used.
2. Body ≥ 16px, inputs 16px, captions ≥ 13px, everything in `rem`.
3. Every size is a step on one ratio; display ÷ body ≥ 2.5×.
4. Line-heights unitless; every 3+ line block ≥ 1.4.
5. Measure capped between 45 and 75 characters, checked with real copy.
6. Tracking negative on display, zero on body, positive on uppercase labels.
7. Numerals tabular where values change; `Intl` used for numbers and plurals.
8. Long strings, German and 200% zoom do not break a heading or a card.
9. Font swap produces no layout shift; fallback metrics set.
10. Strip the imagery: the type still says what this brand is. If it does not, type was a
    delivery vehicle, not a decision.

Read `references/craft-floor.md` for the graded values, `references/colour.md` when type
and surface contrast interact, and `references/qa.md` for the delivery gate.
