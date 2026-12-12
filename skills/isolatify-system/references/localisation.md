# Localisation

This file decides how a layout, a component and a string survive translation and a
right-to-left language. A design that only fits English is a design that fits one market.
Craft numbers are in `../../isolatify-design/references/craft-floor.md`.

## 1. Plan for expansion

| Language | Typical growth |
|---|---|
| German | +20–35% |
| French | +15–25% |
| Finnish | +30–40% |
| Arabic | Shorter, but right-to-left |

These are planning figures, not guarantees. A short English label can double.

Rules:

- Never size a container to English copy. Use `min-width`, flexible height and wrapping.
- Test the navigation at 130% of its English length. It is the first thing to break.
- A one-word button label is the riskiest element on the screen. Check it at 130% and at the
  smallest supported width.
- Truncation is allowed for a value, never for a label that names an action.
- Every truncated value needs a way back: expand, a detail view, or a tooltip that opens on
  focus.
- Put a pseudo-locale (for example `en-XA`, accented and 30% longer) in the test matrix. It
  finds hardcoded widths faster than any real translation.

## 2. Logical properties

Use the logical form for anything that mirrors:

| Instead of | Use |
|---|---|
| `margin-left` | `margin-inline-start` |
| `margin-right` | `margin-inline-end` |
| `padding-top` | `padding-block-start` |
| `left` / `right` | `inset-inline-start` / `inset-inline-end` |
| `text-align: left` | `text-align: start` |
| `border-left` | `border-inline-start` |
| `width` on an inline element | `inline-size` |

Physical left and right stay only for safe-area geometry, where a notch is physically on one
side, plus an explicit `[dir="rtl"]` override.

Never use `order`, `row-reverse` or grid placement to change visual order. Visual order
follows DOM order, so keyboard order and reading order agree.

## 3. Right to left

Mirror the layout, the reading order and the directional icons. Keep everything else as it
is.

| Mirror | Do not mirror |
|---|---|
| Columns and their order | Logos |
| Start and end padding, borders, corners | Clocks and time |
| Progress direction | Media playback controls |
| Arrows, chevrons, send, indent | Checkmarks |
| Text alignment | Maths and formulas |
| Scroll direction where it encodes reading | Images and photographs |
| List and step order | Number displays and phone numbers |

Also:

- Set `dir` on the root, and `lang` on the root and on any inline foreign phrase.
- Wrap a mixed-direction value in `<bdi>` so a Latin username inside Arabic text does not
  reorder the sentence.
- Numbers, code, URLs and file paths stay left-to-right inside RTL text.
- Icons that carry a physical direction (a clock hand, a play triangle) do not flip.
- Test the whole page in RTL, not only the navigation. A mirrored layout with an unmirrored
  dialog is a bug.

## 4. Script-specific rules

- Arabic and Hebrew need at least 16px. Smaller sizes lose the diacritics and the joins.
- CJK has a different line-height, letter-spacing and comfortable measure. Do not carry the
  Latin tracking into it; `letter-spacing` on CJK looks broken.
- Line breaking differs: CJK breaks between characters, Thai has no spaces between words,
  German compounds are long and hyphenation matters.
- Do not use `text-transform: uppercase` on a script without case. It does nothing useful and
  can break shaping.
- Font fallback must cover the locale. A missing glyph shows a box, which is a broken build.

## 5. Strings

- Build strings whole. Never concatenate fragments, because word order changes per language.
- Use plural arguments (`{count, plural, …}`), never `n === 1 ? "" : "s"`.
- Use `Intl` for numbers, currency, dates, relative time, lists and plurals. Never
  `getMonth()`, never a hand-written date format, never a hardcoded separator.
- No idioms, no humour that cannot translate, no gendered wording that the language does not
  need.
- Match the input device's verb (tap, click, select) to what the platform actually does.
- Keep the vocabulary from the copy rules: one name per object, verb-first buttons.
- Mark strings that must not be translated (product names, code) and strings with variables,
  so a translator cannot break them.

## 6. Formats and input

- Dates: `Intl.DateTimeFormat` with the user's locale. A numeric date is ambiguous across
  markets; show a month name where space allows.
- Numbers: `Intl.NumberFormat`. Decimal comma and thousands point swap by locale.
- Currency: `Intl.NumberFormat` with `style: "currency"`. Never hardcode a symbol position.
- Names and addresses: allow long names, no fixed field widths, no "first / last" assumption
  where the market does not use it.
- Phone numbers: `type="tel"`, `inputmode="tel"`, forgiving parsing.
- Postal codes and states: do not validate against one country's pattern unless the product
  is single-market.

## 7. Review

- Screenshot every locale you claim to support, at 390 and 1440, with the longest string.
- Check the layout with the pseudo-locale, then with the real translation.
- Check RTL with a real Arabic or Hebrew string, not a reversed English one.
- Check every state under translation: error, empty, loading. Errors grow too.
- Say which locales you actually looked at. Do not convert an untested locale into a pass.

## Check

1. No container is sized to the English string; the longest string wraps and grows.
2. The navigation is tested at 130% expansion and at the narrowest supported width.
3. Spacing, borders and alignment use logical properties.
4. Visual order equals DOM order; no `order` or `row-reverse` tricks.
5. `dir` and `lang` are set, and mixed-direction values are wrapped in `<bdi>`.
6. The mirror list is followed; clocks, logos and media do not flip.
7. Arabic and Hebrew render at 16px or larger; the font covers the script.
8. Strings are whole, plurals use plural arguments, and no `n === 1` hacks remain.
9. Dates, numbers, currency and lists use `Intl`.
10. Every claimed locale has a screenshot, including error and empty states.
