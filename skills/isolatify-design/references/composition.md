# Composition

Layout is not "where things fit". It is where the eye is sent, in what order, and how
hard. A page with no composition is a stack of sections that happen to be the same width.

## 1. The frame

Design in a fixed frame, then scale it. This keeps proportions stable across screens and
stops the layout from being "whatever the browser did".

```
Desktop frame: 1440 × 900
Mobile frame:  390 × 844

S  = min(viewportWidth / frameWidth, viewportHeight / frameHeight)
OX = (viewportWidth  - frameWidth  * S) / 2
OY = (viewportHeight - frameHeight * S) / 2

screenX = OX + designX * S
screenY = OY + designY * S
```

- Every design coordinate goes through this mapping. No ad-hoc pixel values.
- Each section is exactly one viewport tall when the section is a full-screen beat.
- Text sizes scale with `S`, but body text has a floor (15px mobile, 16px desktop).
- Tablets in portrait get the mobile frame scaled up, not the desktop frame squeezed.

## 2. Grid

- **12 columns, 24px gutter** on a 1440 frame, 56px outer margin. Or **8 columns** for
  editorial pages with a wide outer margin.
- **One strong edge.** Left rail at x=56 for text, or right rail for display type. The
  page hangs from it. Do not centre every block.
- **Baseline:** 4px or 8px. Text baselines and section paddings land on it.
- **Optical margins:** a round letter or a quote mark sits 2–4px outside the rail so the
  ink looks aligned.

## 3. Anchors

Every section needs one anchor: the thing the eye lands on first.

| Anchor | When |
|---|---|
| Giant word | Launch, manifesto, chapter break |
| Product object | Single-product page |
| Full-bleed photograph | Emotional proof |
| One number | Proof, stats, pricing |
| A single line of copy | Editorial, quiet sections |
| A diagram | Technical product |

If a section has two anchors, it has none. Demote one to support.

## 4. Scale contrast

The fastest way to look designed: make the biggest thing much bigger and the smallest
thing much smaller.

- Display cap 120–480px next to a 12px tracked label.
- A 1px rule next to a 600px image.
- A 56px margin next to a full-bleed edge.

If every element is between 16 and 48px, the page is flat no matter how nice the colours
are.

## 5. Rhythm and density

Plan a density curve before building:

```
loud  →  quiet  →  loud  →  quiet  →  loud
```

- **Loud:** full-bleed, huge type, saturated accent, motion.
- **Quiet:** small type, lots of air, one image, no motion.
- Two loud sections in a row cancel each other.
- A page of identical sections is a list. Vary height, width, alignment and density.

## 6. Overlap and layering

Depth is what makes a page feel expensive. Build three layers:

1. **Back:** background colour, giant type, photography, 3D object.
2. **Middle:** outline type, secondary copy, floating objects.
3. **Front:** solid headlines, buttons, navigation.

Rules:

- Front elements must be readable at a glance. Back elements may be cropped.
- Overlap type with image, object with type, card with rule. One overlap per section.
- Keep a consistent z-order across the page. If a headline is in front in one section,
  it is in front everywhere.
- When an object sits in front of type, the type must still be legible where it emerges.

## 7. Negative space

- Space is a material. Give the hero 40–60% empty area.
- Space before borders: separate with air first, a line second, a box last.
- Do not fill a section because it looks empty. Empty is a decision.
- Edge tension: let one element run close to the viewport edge, then give the next
  section air. Uniform margins everywhere read as a template.

## 8. Responsive re-composition

Mobile is not a smaller desktop. Decide what survives.

| Keep | Drop | Change |
|---|---|---|
| The anchor | Secondary objects | Stack, do not shrink |
| The headline | Long body copy | Shorten the copy |
| The one action | Secondary actions | Full-width button |
| The concept | Decorative rules | Fewer layers |

- Recompute the frame, do not scale the desktop layout.
- Re-check every overlap at 390×844. Objects that sat behind type on desktop may now
  cover it.
- Tap targets ≥ 44px. Body ≥ 15px. Nothing leaves the viewport.

## 9. Wireframe in words

Before code, write the page as a list. One line per section:

```
01 HERO      giant word behind a pinned object; logo top-left; one CTA bottom-right
02 PROOF     outline headline left, three numbers right, no image
03 PRODUCT   full-bleed photo, caption in the margin, no headline
04 DETAIL    two columns: copy left, spec table right
05 CTA       colour flood, one line, one button
```

If you cannot write it in one line, the section is doing too much.

## 10. Failures to avoid

- Centred hero, centred features, centred CTA, equal margins.
- Every section the same height and the same width.
- A 12-column grid used as 3 equal cards, four times.
- Text over an image with no scrim.
- Elements that almost align (3px off) — either align or clearly offset.
- Mobile that simply stacks the desktop layout with 16px padding.
