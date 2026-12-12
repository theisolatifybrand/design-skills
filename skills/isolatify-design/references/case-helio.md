# Worked example: Helio & Co

A four-section page for a fictional hot-sauce brand. It is a useful case because it is
simple in structure and strong in execution: one object, one word, one accent, one
transition.

## The concept sentence

> A launch page for a small-batch hot sauce that feels like a sunlit kitchen at noon,
> built around one bottle pinned in the centre of the screen.

Everything below follows from that sentence.

## The device

**Pinned object.** A real 3D glass bottle stays at the same screen position for the whole
page. Four full-screen sections scroll behind it. The bottle is the constant; the page is
the thing that moves.

Why it works:

- The product is literally the hero, not a picture of the hero.
- The page can change subject four times without losing the product.
- The object gives the eye a fixed point, so the scroll feels calm even when the type is
  enormous.

## The system

| Token | Value | Role |
|---|---|---|
| Stage | `#14120b` | Near-black with a warm bias |
| Ink | `#eeede8` | Warm off-white body and outline strokes |
| Accent | `#e6c254` | Mustard, from the label print |
| Muted | `#626a8a` | Slate nav and secondary text |
| Divider | `#3f4145` | 1px rules |
| Badge | `#606485` | The one non-palette surface |

Type:

- **Anton** for every display line, set by cap height (34px logo, 480px giant word,
  163px section headlines).
- **Newsreader** for body copy at 23px, measure ~60 characters.
- **Archivo Narrow 600** for numerals and spec labels only (13px, tracked) — the one
  third family the floor allows, and it carries no prose.

Two voices and a numerals face, each with one job and no overlap.

## The composition

| Section | Anchor | Density |
|---|---|---|
| 1 Hero | 480px word behind the bottle | Loud |
| 2 Slow burn | Outline headline, right-aligned solid type | Medium |
| 3 Small batches | Taco photograph, rounded card | Quiet |
| 4 All good heat | Three-column feature blurbs | Medium |

- One strong edge: text hangs from x=56, display type from the right.
- The giant word is 1209px wide on a 1440 frame — 84% of the width, cropped by the
  viewport on small screens.
- Solid headlines sit in front of the bottle; outline headlines, copy, chillies and the
  photo sit behind it. That single z-order rule creates the depth.
- The accent is mustard on roughly 5% of the page: the word, the logo, the pills.

## The motion

One moment: **the flavour switch.**

- The bottle slides out left (0.43s, `--ease-out` cubic-bezier(0.23, 1, 0.32, 1)).
- A liquid wipe sweeps right to left (0.23–1.07s, ease-in-out cubic), dragging the old
  word into S-shaped bends and pulling the new word in behind it.
- The nav, logo and pills recolour as the wipe edge passes their horizontal centre.
- The new bottle slides in from the right (0.90–1.35s, ease-out cubic).

Everything else is quiet: a 5° hero tilt, a slow roll of the label as you scroll, a
0.7 rad turn in the last section. All of it is a pure function of scroll, so it reverses
exactly.

## The numbers that made it feel expensive

- Camera FOV 18°, distance ≈ 2844px at 900px tall. A long lens flattens the object.
- Bottle length 864px on a 1440 frame — 60% of the viewport width.
- Page layers 1100 units behind the object, scaled to stay pixel-perfect.
- Liquid: transmission 0.96, IOR 1.38, thickness = body diameter, attenuation distance
  3.2× the body radius.
- Glass: black, additive, roughness 0.02, environment intensity 0.55 — reflections only.
- Type: 480px cap for the word, 23px body, 13px labels. A 37× scale jump.
- Palette: four colours plus one badge. No gradient anywhere.

## What to steal

1. **One object, pinned.** The strongest structural idea in the page.
2. **One word, enormous.** Type as image, cropped by the viewport.
3. **A strict z-order.** Front: solid type and actions. Back: outline type, copy, objects.
4. **A material palette.** Colours taken from the product, not from a colour wheel.
5. **One transition.** The switch is the only loud motion; everything else whispers.
6. **Numbers, not vibes.** Cap heights, camera distance, attenuation — the craft is in
   the values.

## What not to copy

- Do not copy the hot-sauce content, the mustard palette or the bottle. The lesson is the
  structure, not the skin.
- Do not pin an object if the product is not visual.
- Do not build a 3D bottle for a B2B dashboard.

The transferable idea: **find the one thing the page is about, make it physical, keep it
still, and let everything else move around it.**
