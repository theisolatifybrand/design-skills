# Tokens

This file decides the vocabulary of a system: which tiers exist, how a token is named, which
scales are allowed, and how the same names survive a rebuild in Figma, CSS or a native app.
The canonical craft numbers live in `../../isolatify-design/references/craft-floor.md`; this
file is the structure that carries them.

## 1. The three tiers

| Tier | Holds | Example | Used by |
|---|---|---|---|
| **Primitive** | Raw values, never semantic | `--blue-600`, `--space-4`, `--radius-2` | The semantic tier only |
| **Semantic** | Roles, by purpose | `--color-text-secondary`, `--space-inline-md` | Components, themes, pages |
| **Component** | One component's internals | `--button-bg`, `--button-radius` | That component only |

Rules:

- A component that reads a primitive has broken the seam. Fix the component, not the name.
- A theme overrides only the semantic tier. If a theme edits a component, the component is
  holding a value it should not own.
- A third tier is allowed for documented one-offs. Three one-offs are a missing semantic
  role, not a new tier.
- If a semantic role exists but nothing uses it, delete it.

## 2. Naming

Grammar: `{category}-{property}-{concept}-{variant}-{state}`.

```
color-text-primary
color-surface-raised
color-border-subtle
color-accent-solid-hover
space-stack-lg
radius-panel
```

- Names describe purpose, never appearance. `grey-500` is a primitive; `text-secondary` is a
  role.
- One word per concept: **text**, **background**, **border**, **accent**. Never `fg` beside
  `text`, `primary` beside `brand`, `fill` beside `background`.
- No private abbreviations. CSS is kebab case, React props camel case, component folders
  `category/name/variant/state`, icon assets `icon-[category]-[name]-[variant]`.
- One linted reference page lists every token with a sample, so a reviewer can see the name
  and the value in one place.

## 3. Colour roles

A system is ramps: one neutral (it carries 80–90% of the interface), one accent, and 0–4
status ramps — only the statuses the product actually renders.

| Group | Roles |
|---|---|
| **Surface** | `page`, `surface`, `raised`, `sunken`, `overlay-scrim` |
| **Text** | `primary`, `secondary`, `disabled`, `inverse`, `on-accent` |
| **Border** | `subtle`, `default`, `strong`, `focus-ring`, `separator` |
| **Accent** | `subtle`, `border`, `solid`, `solid-hover`, `text` |
| **Status** | the same four roles per status (subtle, border, solid, text) |

Step to role, Tailwind-style 50–950:

| Step | Job |
|---|---|
| 50 | Page or subtle background |
| 100 | Component background |
| 200 | Hover, selected, subtle border |
| 300 | Border and focus ring |
| 400 | Hovered border |
| **600** | **Solid fill** |
| 700 | Fill hover, low-contrast text |
| 900 | High-contrast text |

White on most 500 hues fails 4.5:1, which is why the solid fill sits on 600. Green and amber
still need measuring. Radix 1–12 is role-defined (9 is the solid fill in both appearances),
so prefer that model for a new system.

Ramp construction:

- Constant OKLCH hue down the ramp; vividness peaks mid-ramp.
- Steps are finer at the light end: 50–200 about 0.04–0.05 L apart, mid-ramp 0.07–0.10.
- No two adjacent steps under 0.03 L apart.
- Both ends stop short of pure black and pure white.
- Build with a colour library (culori, colorjs, chroma), never by eye.
- Neutrals: pure grey is a fine default. A tint is stylistic — OKLCH chroma 0.005–0.02 at
  the accent hue, held across the whole ramp.
- Status: red danger, amber warning, green success. Keep every status hue at least 15° from
  the accent. Collapse near-duplicates within 0.02 OKLab ΔE.

## 4. Two-tier CSS scaffold

```css
:root {
  /* primitives */
  --blue-600: oklch(0.52 0.16 258);
  --blue-700: oklch(0.45 0.15 258);
  --grey-200: oklch(0.92 0.004 258);
  --grey-900: oklch(0.24 0.006 258);

  /* semantic — the only tier a component reads */
  --color-text-primary: var(--grey-900);
  --color-text-secondary: oklch(0.45 0.006 258);
  --color-surface-page: oklch(0.99 0.002 258);
  --color-border-subtle: var(--grey-200);
  --color-accent-solid: var(--blue-600);
  --color-accent-solid-hover: var(--blue-700);
  --color-on-accent: oklch(0.99 0 0);
}
```

One switching mechanism for dark mode: `prefers-color-scheme` alone, or a `.dark` class
with `color-scheme`, or `light-dark()`. Never a media query for some tokens and a class for
others.

Dark mode is a role swap, not an inverted ramp: lower the accent chroma a step or two,
widen the dark end, re-measure every pair (mirrored pairs do not score the same in APCA),
and provide image variants instead of inverting them.

## 5. Figma twin

Two colour layers, so a rebrand edits one file:

1. **Core Colors** — the raw palette. Primary, secondary, accent, grayscale, status, plus a
   `Grayscale-Alpha` ramp for opacity (17–80%) because aliases cannot add opacity. Use ten
   steps per hue from `00` near-white to `1000` near-black, `500` as the base.
2. **Color System** — the roles, with **Light and Dark as variable modes**. Groups:
   `Border`, `Surface`, `Action`, `Text`, `Icon`, `Overlay`. Each role plus `-Hover`,
   `-Selected`, `-Disabled`, `-Subtle`, `-Inverted`.

Rules:

- Designs bind to `Color System` only. `Core Colors` is never used directly on a frame.
- Scope every variable: `FRAME_FILL`, `TEXT_FILL`, `STROKE_COLOR`, `GAP`,
  `CORNER_RADIUS`. Never `ALL_SCOPES` — it lets a colour appear in a spacing field.
- Named text styles, not ad hoc sizes: Heading 1–6, Title 1–5, Body 1–6, Button
  lg/md/sm/xsm, Caption 1–5. A new need takes the next number in its group, from a scale
  step.

## 6. Scales

| Scale | Values |
|---|---|
| **Spacing** | `4 8 12 16 24 32 48 64 96 128` — one scale, 8 base, 4 for fine work |
| **Type** | `12 14 16 18 20 24 30 36 48 60 72 96 128` — snap down, take that step's line-height |
| **Radius** | `0 2 4 6 8 12 16 24 full` |
| **Z-index** | `0 10 20 30 40 50` plus `dropdown 1000`, `sticky 1100`, `modal 1200`, `popover 1300`, `tooltip 1400` |
| **Elevation** | 3–6 steps, tokenised, one light source: positive Y, Y ≈ 2× X, layered and tinted |

Name text styles by role — Display, Headline, Title, Body, Label — and take every size
from the scale above, with its own line-height. What matters is that no size is invented and
every role has a line-height of its own.

## 7. Motion tokens

Durations follow the craft floor, so the system and the page cannot disagree:

| Token | Value | Used for |
|---|---|---|
| `instant` | 50ms | Checkbox tick, toggle |
| `fast` | 125ms | Tooltip, chip dismiss |
| `normal` | 200ms | Dropdown, popover, focus ring |
| `moderate` | 250ms | Modal, panel |
| `slow` | 400ms | Toast, page-level change |
| `drawer` | 500ms | Full-width edge sheet |
| `deliberate` | 600ms | Onboarding reveal, clip-path reveal |

Easing, one family: `ease-out cubic-bezier(0.23,1,0.32,1)` is the default for entering,
exiting and state changes; `ease-in-out cubic-bezier(0.77,0,0.175,1)` for movement and
morphs; `ease-drawer cubic-bezier(0.32,0,0.72,1)` for a full-width edge sheet; a spring
`cubic-bezier(0.34,1.56,0.64,1)` only for playful brands; `linear` only for loops. Never
`ease-in` on UI. When a host library ships its own names (Material's `standard`,
`decelerate`, `accelerate`), map them onto these values and record the mapping — do not
ship two default curves.

Stagger 30–80ms, lead with the most important item, total sequence ≤300ms in product UI
(≤600ms on marketing surfaces), direction consistent in and out. Reduced motion is handled at system level: remove slides, scale and
rotation, keep opacity fades.

## 8. States and surfaces

A state layer is the `on-*` colour at low opacity over the container: hover 8%, focus 10%,
pressed 10%, dragged 16%.

```css
@media (hover: hover) {
  .control:hover {
    background: color-mix(in srgb, var(--color-text-primary) 8%, var(--color-surface));
  }
}
```

When shadows must stay off, a surface ladder carries elevation tonally: five container
levels (page, low, base, high, highest). Shadow only over busy imagery. Window classes for a
responsive system: compact under 600, medium 600–839, expanded 840–1199, large 1200–1599,
extra-large 1600+. Content caps at 840–1040 on large screens.

## 9. Export and validation

- Export tokens as DTCG JSON (`$value`, `$type`) when a portable file is asked for, and as
  CSS custom properties for the web.
- A validation script fails the build on a hardcoded hex, `rgb()`, `hsl()` or raw `oklch()`
  in a component. No exceptions; a needed value becomes a token first.
- One source of truth in the repo (`docs/brand-guidelines.md` or a token file), generated
  into CSS and JSON. Never hand-edit the generated file, and never regenerate the master
  document with a force flag without reading the current one.

## Check

1. Count the primitives, the semantic roles and the component tokens. Every one has a job.
2. Grep the components for hex, `rgb(`, `hsl(`, `oklch(` and raw `px`. Zero results.
3. Every semantic role name uses one vocabulary: text, background, border, accent.
4. Ramps hold a constant hue, steps are finer at the light end, no neighbours under 0.03 L.
5. Solid fills sit on 600 (or Radix 9) and their text passes 4.5:1.
6. Status hues are at least 15° from the accent, and never mean two things.
7. Dark mode repoints aliases, re-measures every pair, and uses one switching mechanism.
8. Spacing, type, radius, z-index and duration all come from their declared scale.
9. Figma variables are scoped, and the Light and Dark modes exist for every role.
10. The token export builds from one source and the validation script fails on a raw value.
