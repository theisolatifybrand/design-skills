# Colour

Colour is where AI slop is most visible: the indigo-to-violet gradient, the pastel
blobs, the eight accents, the pure black. A disciplined palette is four tokens and a
rule about how often the accent may appear.

## 1. The four tokens

| Token | Job | Share of surface |
|---|---|---|
| **Stage** | Background. Sets the room. | 60–80% |
| **Ink** | Primary text and strokes. | 10–20% |
| **Accent** | The one thing to see or click. | ~5% |
| **Muted** | Secondary text, dividers, disabled. | 5–10% |

Add a fifth only for a semantic state (success, warning, error). Never add a sixth
"for variety".

## 2. Build the palette from a material

Do not pick colours from a colour wheel. Pick them from the thing the brand is about:
a chilli, a limestone wall, a circuit board, a night sky, a bank vault.

1. Name the material and its light. "Dried chilli in afternoon sun."
2. Take the **stage** from the shadow side of the material, not from black.
3. Take the **ink** from the lit side, not from white.
4. Take the **accent** from the one saturated detail (the skin, the LED, the leaf).
5. Take the **muted** by desaturating the ink toward the stage.

Example (hot sauce):

```
stage  #14120b   near-black with a warm bias
ink    #eeede8   warm off-white
accent #e6c254   mustard, from the label print
muted  #626a8a   slate, for nav and secondary text
```

Example (private bank):

```
stage  #0f1216   cold near-black
ink    #e8e6df   bone
accent #c8a45c   brass
muted  #6b7280   graphite
```

## 3. Contrast

Check the real pairs. These are minimums, not targets.

| Pair | Minimum | Notes |
|---|---|---|
| Body text on stage | 4.5:1 | 7:1 for long reads |
| Large display (24px+ bold / 32px+) | 3:1 | Big type can go lighter |
| UI borders, icons, focus rings | 3:1 | Focus rings 3:1 against both sides |
| Accent text on accent fill | 4.5:1 | Test the actual button |
| Disabled text | exempt | But still legible enough to read |

Tools: compute relative luminance yourself, or use an OKLCH/APCA checker. Do not eyeball
it on a bright monitor.

## 4. Dark stages

- Light text on dark optically gains weight. Drop body weight one step, or use a
  slightly dimmer ink (`#eeede8`, not `#ffffff`).
- Shadows barely read on dark. Use a lighter surface or a 1px inner highlight instead.
- Keep the accent saturated; it is the only colour the eye can find.
- Avoid pure black. `#0e0f11`, `#14120b`, `#101418` all read deeper than `#000`.
- Test on an OLED phone: near-black stages can band. Add 1–2% noise if needed.

## 5. Accent discipline

The accent is a budget, not a mood.

- One accent element per screen. If the CTA and the badge and the link and the icon are
  all accent, the eye has no path.
- Use the accent for: the primary action, the current state, the one number that
  matters, the one word that carries the idea.
- Do not use the accent for decoration (underlines on every heading, dots on every list).
- A second colour is allowed only as a **state** colour (hover, error, success), and it
  should be a variation of the accent, not a new hue.

## 6. Semantic colour

| State | Rule |
|---|---|
| Success | Green that shares the palette's temperature. Not `#00ff00`. |
| Warning | Amber that is distinct from the accent, or the accent plus an icon. |
| Error | Red with 4.5:1 on the stage. Never colour alone — add an icon or text. |
| Focus | 2px ring, 3:1 against the adjacent colours, offset 2px. |

## 7. Gradients

A gradient is allowed only when it describes light or material:

- a light falloff on a 3D object,
- a photographic scrim so text stays readable,
- a metal or glass reflection,
- a sky.

A gradient is not allowed as the brand, as a background "because it looks modern", or
as a substitute for a decision. If you remove the gradient and the design collapses,
the design was the gradient.

## 8. Material colour vs brand colour

A photograph or a 3D object brings its own colour. Let it. The interface stays
disciplined around it:

- The bottle is red-orange; the page is near-black and mustard. The object is the
  colour event.
- Do not tint the photo to match the palette unless the concept is monochrome.
- Do not put a coloured object on a coloured stage of the same hue; it disappears.

## 9. Tests

- **Grayscale test:** convert the page to grey. Hierarchy must survive. If it does not,
  you are using colour as the only hierarchy.
- **Squint test:** blur the page. The accent should still be the first thing you see.
- **5% test:** the accent should cover roughly 5% of the pixels. More means it is
  decoration.
- **Dark room test:** view at low brightness. Does the stage still read as a colour, or
  as a hole?

## 10. Failures to avoid

- Indigo/violet gradient hero.
- Pastel blobs behind a product screenshot.
- Eight accents, one per feature icon.
- Pure black background with pure white text and a `#3b82f6` button.
- Accent used for headings, links, buttons, badges and icons at once.
- Low-contrast grey-on-grey "elegance" that fails 4.5:1.
- Colour as the only signal for state (red/green dots with no label).
