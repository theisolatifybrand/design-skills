# Typography

Type is the fastest way to make a page look designed or generated. A generic sans at
16/24 with a 48px hero is the signature of a template. A display face set by cap height,
with real scale contrast, is the signature of an art director.

## 1. Roles

| Role | Job | Rules |
|---|---|---|
| Display | Carry the concept. One word or one line, huge. | One family. Tight tracking. Cap height 120–480px on a 1440 frame. |
| Headline | Section titles | Same family as display, 40–90px cap. |
| Subhead | Support a headline | Text family, 20–28px, medium weight. |
| Body | Reading | Text family, 16–19px, 1.5–1.65 line-height, 45–75ch. |
| Caption / label | Metadata, eyebrows, nav | Text family or mono, 11–14px, tracked +0.06 to +0.14em if uppercase. |

Two families maximum. A third is allowed only for numerals or code.

## 2. Set display type by cap height

Font-size is a poor unit for display type because every family has a different cap
ratio. Measure once, then compute.

```js
// once, after fonts load
const ctx = document.createElement('canvas').getContext('2d');
ctx.font = '400 100px "YourDisplay"';
const capRatio = ctx.measureText('H').actualBoundingBoxAscent / 100; // e.g. 0.72

// every display line
const fontSize = capHeightPx / capRatio;
```

To place a line so its **cap centre** sits on a design y, you also need the distance
from the top of a 1em line box to the cap top:

```js
const m = ctx.measureText('H');
const ascent = m.fontBoundingBoxAscent, descent = m.fontBoundingBoxDescent;
const capTop = (fontSize - (ascent + descent)) / 2 + ascent - m.actualBoundingBoxAscent;
const top = capCentreY - capHeightPx / 2 - capTop;
```

This is what makes a 34px logo and a 480px word land exactly where the design says,
instead of 6px off because of line-height.

## 3. Scale

Pick a ratio and stay on it. Display type can jump further than body type.

| Ratio | Use | Example steps (px) |
|---|---|---|
| 1.125 | Dense UI, dashboards | 16, 18, 20, 23, 26, 29 |
| 1.25 | Most marketing pages | 16, 20, 25, 31, 39, 49 |
| 1.333 | Editorial, strong hierarchy | 16, 21, 28, 38, 50, 67 |
| 1.5 | Posters, launch pages | 16, 24, 36, 54, 81, 122 |
| Custom | One giant + one small | 14, 16, 480 |

Five sizes maximum. If you need a sixth, the hierarchy is wrong.

## 4. Pairings that work

| Display | Text | Register | Why |
|---|---|---|---|
| High-contrast serif (Playfair, Newsreader, Fraunces) | Neutral sans (Inter, Archivo) | Editorial, luxury | The serif carries voice; the sans gets out of the way. |
| Condensed grotesque (Anton, Oswald, Archivo Narrow) | Serif text (Newsreader, Source Serif) | Sport, food, poster | Condensed caps shout; the serif makes the body readable and human. |
| Wide geometric sans (Space Grotesk, General Sans) | Same family, lighter | Technical, product | One family, two weights, zero friction. |
| Mono (JetBrains Mono, IBM Plex Mono) | Grotesque | Technical, dev tools | Mono for data and labels, grotesque for prose. |
| Humanist serif (Lora, Source Serif) | Humanist sans (Work Sans) | Botanical, wellness | Soft, warm, not clinical. |
| Heavy display (Archivo Black, Bebas) | Mono | Industrial, brutalist | Weight contrast plus machine detail. |

Rules:

- Contrast in *structure*, not just weight. A condensed display with a wide text face
  reads as a decision; two neutral sans faces read as an accident.
- Never pair two display faces. They fight.
- Test the pairing with the real headline, not "The quick brown fox".

## 5. Tracking and case

| Size / case | Tracking |
|---|---|
| Display 80px+ | −0.03em to −0.045em |
| Headline 32–80px | −0.015em to −0.03em |
| Body 16–19px | 0 |
| Small caps / uppercase labels | +0.06em to +0.14em |
| All-caps display | +0.01em to +0.03em (caps already have air) |

Uppercase body text is almost always wrong. Uppercase labels are fine when tracked.

## 6. Measure and leading

- Body measure: 45–75 characters. On a 1440 frame that is roughly 520–720px at 18px.
- Line-height: 1.5 for UI, 1.6 for marketing body, 1.7 for long reads.
- Display: 0.9–1.0. Tight leading is what makes big type feel like a block.
- Never let a paragraph run the full width of a wide viewport. Break it.

## 7. Optical alignment

- Hanging punctuation: pull quotes and opening quotes hang outside the text box.
- Round letters (O, C, G) overshoot; align by the flat side, not the bounding box.
- Bullets and icons: align to the cap height, not the line box.
- Numerals in tables: tabular, right-aligned, same decimal position.

## 8. Loading

- Self-host or embed the exact weights you use. Do not load a whole family.
- `font-display: block` for display type (a flash of fallback ruins a hero),
  `swap` for body.
- Preload the display woff2. Subset to latin if the copy is latin.
- Wait for `document.fonts.load(...)` and `document.fonts.ready` before drawing text
  into canvas or measuring cap heights.
- Match fallback metrics (`size-adjust`, `ascent-override`) so the layout does not jump.

## 9. Failures to avoid

- One family, one weight, five sizes that are all close together.
- 48px hero on a 1440 screen. It reads as a blog, not a brand.
- Letter-spacing on body text.
- Centred paragraphs longer than two lines.
- Fake small caps (uppercase at 0.8em) instead of real ones.
- A display face used for body copy because "it looks cool".
- Text over a busy photo with no scrim, plate or blur behind it.
