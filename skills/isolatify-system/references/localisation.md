# Localization

Design for the locales the product supports. Layout, formatting, font coverage, and reading direction vary by language and script; verify with real localized content. Planning heuristics below are examples, not guarantees. Craft guidance is in `../../isolatify-design/references/craft-floor.md`.

## 1. Content length and layout

Translated strings may be shorter or longer than the source. Keep layout flexible where content can vary; allow wrapping, growth, and appropriate reflow. Fixed dimensions can still be suitable for icons, compact controls, or known data formats, but do not assume English copy will fit every locale.

Test representative long strings, narrow layouts, and important states such as error messages. A pseudo-locale can reveal expansion and hard-coded text, but it does not replace testing with real translations. Truncation may fit constrained values when the full value remains available; do not obscure an action's meaning or inaccessible content.

## 2. Direction-aware layout

Logical CSS properties such as `margin-inline-start`, `padding-inline-end`, `inset-inline-start`, and `text-align: start` help styles adapt to text direction. Physical left/right properties remain appropriate for genuinely physical placement. Use the DOM order and component semantics that make sense for reading and keyboard access; visual ordering techniques should not create confusing focus or reading sequences.

Set the document's `lang` and, where appropriate, `dir`. Mark inline passages in another language or direction when needed. Use `<bdi>` or another suitable isolation technique for mixed-direction values such as usernames, IDs, or numbers inside prose.

## 3. Right-to-left support

Use `dir="rtl"` or the appropriate direction at the content boundary and test the composed page. Do not mirror the whole layout mechanically. Consider whether each element communicates reading order, physical direction, a familiar platform convention, or product identity.

Arrows and chevrons often follow reading direction, while logos, clocks, media controls, checkmarks, photographs, and scientific notation may not. The correct treatment depends on their meaning, content, and platform convention. Test the full page—including dialogs, menus, charts, progress, and mixed-direction text—rather than only navigation.

## 4. Script and typography

Choose fonts with coverage for every supported script and verify that fallback fonts render the intended glyphs. Line-height, tracking, measure, and line breaking may need to differ across scripts; inspect actual text rather than applying Latin typography unchanged. Avoid uppercase transformations where the script has no case. Consider shaping, diacritics, and script-specific word-breaking behavior.

There is no universal minimum font size specific to Arabic or Hebrew. Choose readable type for the product and check the actual script, diacritics, display, zoom, and contrast.

## 5. Strings and formats

- Keep translatable messages as complete sentences or structured messages; concatenating fragments often breaks grammar and word order.
- Use locale-aware plural rules rather than assuming singular is always count one followed by a suffix.
- Use locale-aware formatters, such as `Intl.NumberFormat`, `Intl.DateTimeFormat`, and `Intl.ListFormat`, for the supported locales and formats.
- Do not hard-code currency placement, separators, date order, or measurement units when they vary by locale.
- Keep product terminology consistent, and give translators context for variables, placeholders, and strings that should not be translated.
- Validate addresses, names, postal codes, phone numbers, and forms according to the markets the product actually serves.

## 6. Review

Test the locales and directionality the product claims to support, at representative viewports and states. Check at least one real RTL locale when RTL support is in scope; an English string with reversed alignment is not sufficient. Report which locales, scripts, and device conditions were checked and which remain unverified.

## Check

1. Can real translated strings wrap or grow without hiding content or actions?
2. Are `lang` and text direction correct at document and inline boundaries?
3. Do logical properties help adapt the layout without mechanically mirroring physical or branded elements?
4. Are font coverage, shaping, line-breaking, and script-specific typography checked?
5. Are dates, numbers, currency, plural forms, and names appropriate to supported locales?
6. Were representative locales, viewports, and states checked or marked unverified?
