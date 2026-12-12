# Colour

This file decides the palette: how it is built, how it is named, how contrast is proven,
and how dark mode and theming work without a second palette. Canonical values are in
`references/craft-floor.md`. This file explains the construction that produces them.

## 1. A system is ramps, not swatches

- **One neutral, one accent, and 0–4 status ramps** only for states the product renders.
- The neutral carries 80–90% of the interface. The accent appears on ~5% of pixels.
- **Every step has a job.** A ramp step nothing uses is deleted, not kept "for later".
- Eight to ten shades per hue. A single-value accent with no lighter or darker step is not
  a system. Collapse near-duplicates within **0.02 OKLab ΔE** — keep the one in use, never
  average two close values into a third.

## 2. Two step models

Pick one and stay on it; the difference is where the solid fill sits.

| Job | Tailwind 50–950 | Radix 1–12 |
|---|---|---|
| Page or subtle background | 50 | 1–2 |
| Component background | 100 | 3 |
| Hover, selected, subtle border | 200 | 4–5 |
| Border and focus ring | 300 | 6–7 |
| Hovered border | 400 | 8 |
| **Solid fill** | **600** | **9** |
| Fill hover, low-contrast text | 700 | 10 |
| High-contrast text | 900 | 11–12 |

- Prefer the Radix model for a new system: it is defined by role, and step 9 is a solid
  fill in both appearances.
- **White on a 500 hue usually fails 4.5:1.** That is why the fill sits on 600 (or 9).
  Green and amber still need measuring — they are the common failures.

## 3. Build ramps in OKLCH

Never by eye, never in HSL. Use culori, colorjs or chroma.

| Property | Rule |
|---|---|
| Hue | Constant across the ramp |
| Lightness steps, light end (50–200) | `0.04`–`0.05` L apart |
| Lightness steps, mid ramp | `0.07`–`0.10` L apart |
| Adjacent steps | Never closer than `0.03` L |
| Chroma | Peaks mid-ramp, falls toward both ends |
| Ends | Stop short of pure black and pure white |

```css
/* one accent, one neutral, same hue, hue locked */
--a-100: oklch(0.96 0.02 42);
--a-300: oklch(0.86 0.06 42);
--a-600: oklch(0.58 0.16 42);   /* solid fill */
--a-900: oklch(0.30 0.09 42);
--n-50:  oklch(0.98 0.004 42);
--n-900: oklch(0.22 0.010 42);
```

- If a lightness step pushes the colour out of gamut, reduce chroma — do not move the hue.

## 4. Neutrals

- Pure grey is a fine default. Tinting is stylistic: chroma `0.005`–`0.02` at the accent
  hue, held constant across the ramp.
- **More neutral steps than accent steps.** A neutral ramp of five steps cannot carry a
  whole surface ladder.
- Use a surface ladder, not "white plus #f5f5f5 plus a border": page, raised, sunken,
  overlay scrim. Three to five steps, each named.

## 5. Status colours

- Red danger, amber warning, green success. Blue information only if it is not the accent.
- **Keep every status hue ≥ 15° from the accent.** A red brand cannot own red danger;
  give destructive a pattern, icon or wording of its own.

## 6. Tokens: two tiers, one word per concept

```css
:root {
  /* tier 1 — primitives, never used in a component */
  --clay-600: oklch(0.58 0.16 42);
  --sand-50:  oklch(0.98 0.006 42);

  /* tier 2 — semantic roles, the only names a component may use */
  --surface-page: var(--sand-50);
  --surface-raised: oklch(1 0 0);
  --text-primary: oklch(0.22 0.012 42);
  --text-secondary: oklch(0.45 0.010 42);
  --border-subtle: oklch(0.90 0.008 42);
  --accent-solid: var(--clay-600);
  --on-accent: oklch(0.99 0 0);
  --focus-ring: var(--clay-600);
}
```

- **Components only reference the semantic tier.** That seam is what lets a theme repoint
  without touching a component.
- **One word per concept:** text, surface, border, accent. Never `fg` beside `fill`,
  `stroke`, `brand`, or `primary` used as both a colour and a text role in one system.
- Role inventory: surfaces (page, raised, sunken, scrim) · text (primary, secondary,
  disabled, inverse, on-accent) · borders (subtle, default, strong, focus ring, separator) ·
  accent (subtle, border, solid, solid-hover, text) · status × the same four.
- Never a hue-named semantic token (`--color-primary` beside `--color-text-primary`), and
  never a border token used in `color:`.

## 7. Contrast is measured on the rendered pair

Measure what is actually behind the text — the card, the scrim, the photograph, the alpha
layer — not the declared pair.

| Check | Ratio |
|---|---|
| Body text | 4.5:1 |
| Large text: 24px, or 18.67px bold | 3:1 |
| UI borders, icons, focus ring, chart lines | 3:1 |
| AAA body | 7:1 |
| Disabled text, logos | Exempt — but aim for Lc 30 anyway |

APCA reference, for perceptual read: Lc 75 body · 60 labels · 45 large text and fine icons ·
30 solid icons and UI · 15 dividers.

- **Fix contrast on lightness only.** Moving the hue is a palette change, not a fix.
- A mid-lightness background caps everything: at L≈0.75 even black reaches only about
  Lc 60. Change the surface, or move the text to a darker surface.
- The WCAG neutral crossover is about 56% OKLCH L. Above it, use dark text; below it, light.
- Text on an alpha layer or over a photograph needs a scrim or a measured backdrop.

```css
@media (hover: hover) {
  .card:hover { background: color-mix(in oklch, var(--text-primary) 6%, var(--surface-page)); }
}
```

## 8. Balance and emphasis

- **~60% neutral / 30% secondary / 10% accent.** One accent, reserved for the primary
  action and true interaction.
- **One filled primary action per view.** Colour goes on the background, not the label:
  accent text on a neutral button reads as a link.
- Two accents competing above the fold means one of them is wrong.

## 9. Dark mode is a role swap, not an inversion

- Swap the roles, then **lower accent chroma a step or two** — the same chroma on
  near-black reads as neon.
- Widen the dark end of the neutral ramp: dark surfaces need more separation than light
  ones, because depth shadows disappear.
- **Re-measure every pair.** APCA scores mirrored pairs differently, and a pair that
  passed in light can fail in dark.
- **One switching mechanism:** `prefers-color-scheme` alone, or a `.dark` class plus
  `color-scheme`, or `light-dark()`. Never a media query for some tokens and a class for
  others.
- Set `color-scheme: light dark` so form controls and scrollbars follow.

## 10. Tonal derivation, when the brand needs a full ladder

One seed hue, five tonal palettes, sixteen stops — the fastest route to a coherent palette
that is not "brand colour plus grey".

Stops: `0 10 20 25 30 35 40 50 60 70 80 90 95 98 99 100`.

| Role | Light | Dark |
|---|---|---|
| accent / on-accent | P40 / P100 | P80 / P20 |
| accent-container / on- | P90 / P10 | P30 / P90 |
| surface / on-surface | N98 / N10 | N6 / N90 |
| surface-container / low / lowest | N94 / N96 / N100 | N12 / N10 / N4 |
| surface-container high / highest | N92 / N90 | N17 / N22 |
| outline / outline-variant | NV50 / NV80 | NV60 / NV30 |

- Legal pairs only: `X` with `on-X`, `X-container` with `on-X-container`, `surface*` with
  `on-surface` or `on-surface-variant`. Never a pair outside the set.
- Dividers use `outline-variant`; interactive borders use `outline`.
- Borrow the role discipline and the tonal maths. Do not borrow the purple baseline, the
  Roboto identity, or pill buttons everywhere — that reads as an Android app.
- `@material/material-color-utilities` can compute this: `themeFromSourceColor(...)`, or
  `new SchemeContent(Hct.fromInt(seed), isDark, contrast)`.

## 11. Gradients and wide gamut

- Default to `in oklab`. Use `in oklch` when a two-hue gradient goes grey in the middle.
- Name what the gradient is made of. A decorative wash is a tell.
- No gradient text as emphasis. Use weight or size.
- P3 colours: declare the sRGB value first, then the vivid one inside
  `@media (color-gamut: p3)`. Never ship a P3 value with no fallback.

## 12. Audit procedure

Grep every literal colour (hex, `rgb()`, `hsl()`, `oklch()`, SVG `fill`, chart config,
email), sort by perceived lightness per hue family, collapse duplicates within ΔE 0.02,
assign each survivor a role, count the ramps. **Report the inventory before you change
anything**, then map primitives to semantics and delete what has no role.

## 13. Failure list

- Pure `#000` on pure `#fff` with no relationship to the palette; eight accents.
- White text on a 500-step fill, or a "contrast fix" that changes the hue.
- Status hue within 15° of the accent.
- A dark ramp that is the light ramp reversed.
- Two theme mechanisms in one codebase.
- Colour as the only carrier of meaning.
- Raw hex in a component where a token exists, or a primitive used directly.
- A gradient used as decoration with no material reason.

## Check

1. One neutral, one accent, and no status ramp the product never renders.
2. Every ramp built in OKLCH with constant hue and steps of 0.03 L or more.
3. Solid fills on step 600 (or 9), and measured with white text.
4. Every text pair measured on the rendered background: 4.5:1, 3:1 large, 3:1 UI.
5. Components use only semantic tokens; primitives never appear in a component.
6. One word per concept across the whole system; no hue-named roles.
7. One filled primary action per view; accent on ≤ 10% of the surface.
8. Dark mode swaps roles, lowers accent chroma, and re-measures every pair.
9. One theme-switching mechanism, with `color-scheme` set.
10. Gradients in `oklab`, P3 values with an sRGB fallback.

Values are graded in `references/craft-floor.md`. Type and colour interact through size
and weight — see `references/typography.md`. State colours are specified in
`references/states.md`.
