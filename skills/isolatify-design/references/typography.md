# Typography

Typography should support the voice, content, language, and tasks of the product. Begin with the existing system and licensed assets. The scale and examples below are starting points, not requirements. Check actual font metrics, rendered text, zoom, and supported locales.

## 1. Choose and load typefaces

Use one or more type families where they help hierarchy or identity; a single family can work as well as several. Pairfaces by function and legibility, not by an assumption that every design needs a serif display face and a sans-serif body. Common directions include editorial, technical, industrial, playful, or neutral, but the subject and brand determine the choice.

Verify font licensing, required character coverage, variable axes, and available weights. Load only what the project needs. A suitable fallback and metric adjustments can reduce visible layout shifts when a web font loads; test in target browsers. Avoid a face because it is fashionable, and avoid rejecting a familiar system face solely because it is common.

## 2. Build a hierarchy

Define semantic roles such as display, page title, section heading, body, label, and caption where those roles help implementation. Choose a compact scale if it makes the interface more coherent; products may need more or fewer sizes. Relative scales (such as a 1.2 ratio) are a useful way to generate candidates, not a requirement.

```css
:root {
  --text-display: clamp(2.5rem, 6vw, 4.5rem);
  --text-title: 2.25rem;
  --text-heading: 1.5rem;
  --text-body: 1rem;
  --text-caption: 0.8125rem;
  --leading-body: 1.5;
}
```

These are example values only. Tune size, weight, line-height, tracking, color, and spacing using real content and rendered examples. WCAG does not set a universal minimum font size. Consider that small or thin text may be harder to read, particularly at low contrast, under zoom, or on certain displays. In some mobile browsers, a 16px input avoids automatic zoom; verify whether it matters to the project's target browsers.

## 3. Measure and wrapping

Choose line length for the typeface, language, and reading task. Long-form text often benefits from a moderate measure; controls and dense data may need different widths. `ch` can provide a starting constraint but is not a universal measure of readability.

Use `text-wrap: balance` for headings or short blocks when it improves the result; check how it behaves in target browsers. Ensure URLs, IDs, names, and translated strings do not overflow. Use language-aware hyphenation only when it improves readability and the document's `lang` is correct. For bidirectional content, use logical properties and isolate embedded values appropriately.

## 4. Numerals, truncation, and emphasis

Tabular numerals can help columns of changing numbers align. Use locale-aware APIs such as `Intl.NumberFormat`, `Intl.DateTimeFormat`, `Intl.PluralRules`, and `Intl.ListFormat` for localized values. Keep typographic punctuation and sentence case consistent with the product's voice and locale.

Truncation can work in dense or constrained interfaces, but preserve a way to access important hidden text through an appropriate detail view, expansion, or accessible name. Avoid abbreviations or ellipses that make values ambiguous. Use weight, color, size, or emphasis where they clarify hierarchy; no one emphasis technique is required.

## 5. Optical and responsive details

Mathematical alignment can differ from optical alignment, especially for icons, punctuation, and rounded glyphs. Make small adjustments only after inspecting the rendered result. Ensure text can wrap, scale, and reflow with actual content; do not hide a font-loading shift by delaying essential text.

## Check

1. Does typography fit the brand, audience, content, and language?
2. Are hierarchy and measure clear in the rendered interface?
3. Are fonts licensed, loaded, and available in the weights and scripts used?
4. Do long strings, zoom, and localization behave correctly?
5. Are numbers and dates formatted for the active locale?
6. Are truncation and emphasis understandable and accessible?
7. Were the actual viewport and browser behaviors checked or marked unverified?
