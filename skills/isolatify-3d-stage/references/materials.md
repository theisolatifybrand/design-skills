# Materials

This file decides how a surface earns the word "real". Every recipe below follows one
rule: **one physical cause drives colour, roughness, relief and light together.** If the
surface looks wrong, fix the cause, not the bump map.

Values are in metres and linear colour unless stated. They come from measured scenes, so
copy them before you tune them.

## Metal

### The build order

1. `metalness: 1`. `color` is the metal's F0 in linear:
   `color.setRGB(r, g, b, LinearSRGBColorSpace)`. A bright base colour is white paint.
2. Environment is a real `Scene` of `MeshBasicMaterial` planes, `toneMapped: false`,
   radiance above 1, near-black background, captured with `PMREMGenerator.fromScene`.
   `renderer.toneMapping = NoToneMapping` while capturing.
3. Aim the hero card at the bisector of eye and window: yaw −0.38, pitch −0.36 rad.
4. Vary roughness across the surface (see the finish table). Uniform roughness reads as
   a render.
5. Bevel every arris. Chamfer 1–3mm at object scale, 3–5 segments.
6. Ground it: contact-shadow blobs, one shadow-casting key, a dark floor.
7. Tone-map last, after bloom.

### F0 in linear

| Metal | R | G | B |
|---|---|---|---|
| Steel | 0.56 | 0.57 | 0.58 |
| Brass | 0.89 | 0.72 | 0.36 |
| Gold | 1.00 | 0.71 | 0.29 |
| Copper | 0.95 | 0.64 | 0.54 |

### Environment cards that worked

| Card | Size (m) | Position (m) | Linear radiance |
|---|---|---|---|
| Window (3×4 panes 1.08×1.20 on a 1.30×1.47 pitch) | — | (−5, 4.2, 4.8) | 3.8 / 3.55 / 3.05 |
| Cool side | 3.0 × 5.4 | (6, 1.6, 2) | 0.52 / 0.68 / 0.90 |
| Warm back | 2.0 × 4.6 | (2.5, 2.2, −5.5) | 1.50 / 1.22 / 0.88 |
| Top | 7.5 × 2.2 | (0, 6, 0) | 0.52 / 0.55 / 0.60 |
| Floor bounce | 9 × 9 | (0, −4, 0) | 0.18 / 0.12 / 0.07 |
| Background | — | — | 0.045 / 0.050 / 0.060 |

One bright window and one warm card are usually enough. Four cards with equal radiance give
a flat, showroom look.

### Finishes

| Finish | Roughness | Range | envMapIntensity | Detail |
|---|---|---|---|---|
| Polished | 0.09 | 0.045–0.6 | 1.0 | Low-frequency smears for fingerprints |
| Brushed | 0.26 | 0.10–0.75 | 0.72 | `anisotropy` 0.85, streaks at 520 and 1500 cycles/unit |
| Aged | 0.36 | 0.10–0.95 | 0.85 | Patina: metalness drops to 0.28, roughness +0.42, bump 0.9 |

Intensity falls as roughness rises: a rough finish spreads the window and clips.

Patina is not one big noise field. Multiply a large region mask by a fine fbm
(~70 cycles/unit), add dust, and wear it off the bevels with
`edgeK = 1 − max(|n.x|, |n.y|, |n.z|)`. Drop metalness inside the patina, or it reads as
camouflage paint.

### Bloom

Threshold 5.0 linear, clamp 1.0, gain 0.22, quarter resolution. A lower threshold turns one
glint into an orange halo.

## Glass and liquid

| Part | Recipe |
|---|---|
| Glass shell | Black colour, roughness ~0.02, additive blending, env intensity 0.5–0.6, depth write off. Reflections only. |
| Liquid | Transmission 0.9–0.97, roughness 0.05–0.1, IOR 1.33–1.4, thickness equal to the body diameter, attenuation colour plus attenuation distance |
| Label | Real label art as an alpha map, wrapped around the body, roughness ~0.45, depth write off |

- **One transmission material per scene.** Two will cost the frame.
- **The liquid is the lens.** Attenuation distance decides how much of the page survives
  through it: too short and the object is opaque, too long and it is tinted plastic.
- **Add an emissive term masked by view angle** so the liquid reads as backlit, and keep the
  mask tight. A flat emissive reads as a lamp inside the bottle.
- **Glass needs something behind it.** Refraction of a flat stage colour is invisible.

## Wood

`MeshPhysicalMaterial({ color: 0xffffff, roughness: max(0.43, r), ior: 1.43,
specularIntensity: 0.72 })`, patched with `onBeforeCompile` on `map_fragment`,
`roughnessmap_fragment` and `normal_fragment_maps` only. Keep the stock lighting, shadow,
IBL and tone mapping.

- **One 1024² bake**, `RepeatWrapping`, `NoColorSpace`, of periodic gradient noise
  (period 64; `.r` base, `.g` fbm 0.60/0.27/0.13, `.b` shifted). Every board shares it.
  Per-board difference is a seed offset, not a second texture.
- **Rings:** drift the pith with two slow fields,
  `radius = |(cross2 + (-drift, offAxis + 0.48)) * (1, 0.56)|`,
  `phase = fract(radius * ringFreq + fbm)`, each ring drawing its own width
  `lateWidth = 0.065 + annual * 0.21`. Small `offAxis` gives cathedral arcs; large gives
  quarter-sawn lines.
- **Layers:** pores `(fiberX * 96, along * 7.5)` tone +0.25 / rough +0.19 / height −0.42;
  fibres `(fiberX * 230, along * 2.4)`; rays `(across * 13, along * 115)`; checks; knots
  (hash cell 1.85 × 4.6, 29% occupied); tool marks.
- **Bump** is un-normalised Mikkelsen, height in world units, gradient clamped to
  `0.38 * |det|`, `uBump = 0.020`.
- **Chamfer** `min(w, h, d) * 0.055`.

### Species

| Species | Light | Dark | ringFreq |
|---|---|---|---|
| Keyaki | `#8a5f38` | `#3d2412` | 20–34 |
| Sugi | `#c8a579` | `#9b774d` | 8–30 |
| Hinoki | `#d8c096` | `#8a6b40` | 6–42 |
| Kuri | `#6f4d2c` | `#2c1a0b` | 5–22 |
| Charred | `#1a1511` | `#0e0b08` | 9 |

`ringFreq` comes from real ring spacing (2–5mm). Never copy a frequency between scales.

### Finishes as parameters

| Finish | Colour | Roughness | Clearcoat |
|---|---|---|---|
| Oil | `pow(rgb, 1.16)` | ×0.88 | 0.10 / 0.55 |
| Wax | — | 0.22 | 0.38 |
| Urushi | `pow(l, 0.5)`, end grain ×(1 − eg × 0.55) | — | 0.42 / 0.40 |

## Paper

Bake four fields once into a half-float target: `R` height, `G` formation, `B` fibre,
`A` fleck. Paint the mask in Canvas 2D (`R` tear strip, `G` silhouette + fibres, `B` ink
halo, `A` blurred shadow) and merge it through `getImageData` into a `DataTexture` with rows
flipped and `flipY: false`.

| Paper | Colour | Thickness | Transmission | Roughness | Sheen |
|---|---|---|---|---|---|
| Washi | `#f0e8d2` | 0.0045 | 1.0 | 0.93 | 0.4 |
| Rag | `#f0eee6` | 0.0085 | 0.42 | 0.90 | 0.25 |
| Kraft | `#a88f70` | 0.011 | 0.16 | 0.96 | 0.10 |

- **Cut the outline from four independent tear lines.** Cut sides amplitude 3–4, torn sides
  60–100. One sine or noise edge reads as a CSS wave.
- **Pull fibres past the edge** at 0.3–0.7px, 30–75% alpha, with `alphaToCoverage: true`
  and `alphaTest: 0`. Give the shadow depth material its own alpha map and test.
- **Stack three offset copies** (0.0045–0.011 unit) behind the front sheet, or it has no
  thickness from the side.
- **Transmission is not flat:** `emissive += L * tr` with
  `tr = 0.74 + (0.5 − form) * 0.85 + (0.5 − lowfbm) * 0.45 − fibre * 0.22 − fleck * 0.45`.
- **Bake a second macro window** (0.5 unit at 22.8 px/mm) instead of tiling the same sheet
  at two scales.

## Cloth

- **Grid:** 160 × 120 (≈21k vertices, 45k triangles) for a 2.0 × 1.95m sheet.
- **UV is rest metres.** Rebuilding UVs from arc length makes the weave crawl.
- **Crease octaves stay below 17 cycles/m**, scale 0.016, or the sheet moirés.
- **Mipmaps plus 16× anisotropy** carry the weave at grazing angles.
- **`normalBias`, not `bias`**, for shadow acne on double-sided sheets.
- **Backlight tint** `(1.7, 1.2, 0.85)`. At `(2.1, 1.35, 0.72)` backlit cloth glows orange.

## The lifecycle rule

Applies to every material in this file.

| Condition | Behaviour |
|---|---|
| `prefers-reduced-motion: reduce` | Render one designed still at a stated time, stop the loop, keep controls live |
| Resumed from hidden tab | Reset the time base, do not jump |
| Frame delta | Clamp `dt` to 1/30s |
| Sustained slowness | 60-frame average above 26ms → step dpr down by 0.25, floor at 1 |
| Resize | Size from a `ResizeObserver`, never a one-off window read |
| At rest | Render zero frames |

## Check

1. Is there one physical cause per material, or two unrelated textures?
2. Is metal `metalness: 1` with an F0 base colour in linear?
3. Is the environment a captured scene with radiance above 1, not a uniform sky?
4. Is roughness varied across the surface, and faded by pixel footprint?
5. Is every arris bevelled, at 1–3mm and 3–5 segments?
6. Is there exactly one transmission material per scene?
7. Does the glass have something behind it to refract?
8. Are the bevel-adjacent values (chamfer 5.5%, ringFreq from real spacing) respected?
9. Does reduced motion still render one designed still?
10. Does the scene render zero frames when nothing moves?
