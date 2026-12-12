# Performance

This file decides how many pixels, textures and frames the stage may spend, and how to find
what is costing them. There is no universal triangle budget. There is a measured budget on a
named device.

## Record, do not guess

Keep these per chapter and per viewport:

| Metric | Why |
|---|---|
| Draw calls | The usual cause of a stutter that survives every shader fix |
| Triangles | Only matters after draw calls and fill rate |
| Textures and GPU texture estimate | The silent allocation |
| Programs (compiled shaders) | First-click hitches |
| Median and p95 frame time | p95 is what the user feels |
| JS heap trend | Leaks from disposed-then-retained assets |
| Transfer bytes and long tasks | The load, not the frame |

Frame budget: 16.7ms at 60Hz, 8ms at 120Hz.

## dpr, and the composer trap

```
renderer.setPixelRatio(ratio);
renderer.setSize(w, h, false);       // CSS owns the size
composer.setPixelRatio(ratio);
composer.setSize(w, h);              // logical px, not backing px
```

- Passing doubled dimensions to a composer at dpr 2 allocates **4×** the pixels.
- Full-resolution depth and normal targets at physical pixels; AO and bloom at deliberate
  fractions.
- Set sampling uniforms to the size actually sampled.
- Explicit "200%" means ratio 2 regardless of device. "Auto" means
  `min(devicePixelRatio, 2)`.
- Step dpr down by 0.25 when a 60-frame average exceeds 26ms, floor at 1.

## Texture memory

- A 4096² RGBA8 texture with full mips is about **85.3MiB** of GPU memory before driver
  overhead. A small compressed download can still be a large allocation.
- KTX2 or Basis cuts GPU storage; anisotropy helps grazing angles, not missing detail.
- Pad and bleed atlas cells across mips, or the edges fringe.
- DOM `loading="lazy"` does **not** schedule WebGL texture requests.

## Profile levers, in order

| Lever | What a win here proves |
|---|---|
| dpr | Fill rate |
| Post-processing | Per-pixel cost |
| Shadows | Second render pass and resolution |
| Transparent atmosphere or particles | Overdraw |
| Hide chapter groups | Draw calls |
| Swap LODs | Geometry and vertex cost |
| Basic materials | Shader cost |

If none of these moves the frame time, the cost is scripting, layout or raycasting, not the
GPU.

## Startup

1. Hero geometry first. A coarse proxy until the detailed asset lands.
2. Defer interiors and secondary chapters.
3. Use workers for procedural bakes.
4. Prewarm shader variants.
5. Dispose superseded textures explicitly.
6. Show a stage-coloured poster, never a blank canvas.

## Retina and pointer

- Pointer coordinates are CSS pixels. Custom hit targets are physical pixels.
- Sampling uniforms use the sampled texture size, not the canvas size.
- Do not infer dpr from `window.devicePixelRatio` alone on a zoomed page; read the ratio the
  renderer was given.

## Symptom to cause

Keep the symptom as the label. It is how you search.

| Symptom | Cause |
|---|---|
| Metal looks like grey plastic, `envMapIntensity` does nothing | On r163+ it only applies with `material.envMap`; with `scene.environment` use `scene.environmentIntensity` |
| Patina looks like camouflage | One big fbm field; multiply a large region mask by fine fbm (~70 cycles/unit) and dust, wear it off bevels |
| `onBeforeCompile` silently ignored on the second finish | Missing `customProgramCacheKey`; uniforms must sit on the material, not the mesh |
| The mesh draws nothing after adding a shader comment | A `//` comment inside GLSL in a JS template string; use `/* */` |
| Bump relief stronger far away, gone in macro | `perturbNormalArb` normalises derivatives; use un-normalised Mikkelsen with height in world units |
| Half-float bake resolves to blocky tiles | MSAA it, `samples: 0` on the target |
| Fringe fibres vanish, or a black fringe appears | `alphaTest` cuts below 0.5; use `alphaToCoverage` with `alphaTest: 0`, and give the depth material its own map |
| Lifted object renders black | Lights are layer-filtered; `light.layers.enable(1)` |
| Room disappears when the piece appears | `scene.background` re-clears on the second render; `setClearColor` plus `autoClear = false` |
| Ghost shadow of a piece that moved layer | `shadowMap.autoUpdate = false` with `needsUpdate` on change |
| Shader hitch on first click | Draw both light states once at load |
| Blurred edge band missing on Safari | `ctx.filter` unreliable; draw the shape 20000px away with `shadowOffsetX = -20000` |

## Mobile re-composition

Mobile is not a smaller desktop. Choose one, and say which:

| Reduction | What the user loses |
|---|---|
| Shorter tour, fewer keyframes | Some camera moves; the product still turns |
| Cheaper material (drop one transmission, drop the depth pass) | Refraction detail |
| Lower dpr floor | Sharpness on high-density screens |
| The still only | Motion, not the product |

The still is a legitimate mobile answer. A stuttering stage is not.

## Failure modes

- **Context lost** (`webglcontextlost`): show the still, do not attempt a silent rebuild loop.
- **Sustained slowness on a real device**: step down dpr, then post, then shadows, then the
  tour length. Never lower the size of the object to fit the budget.
- **Long first frame**: the poster was missing, or the shader variants were not prewarmed.
- **Leak after re-entry**: textures and targets kept across a route change.

Do not conclude that the stage is fast because it is fast on your machine.

## Check

1. Is dpr capped at 2, and set on both renderer and composer?
2. Are composer dimensions logical pixels, not doubled?
3. Are AO and bloom targets at a deliberate fraction, with sampling uniforms matching?
4. Is the hero geometry first, with a proxy until the detailed asset lands?
5. Are superseded textures disposed?
6. Is there a poster instead of a blank canvas?
7. Do you have median and p95 frame time on a named device?
8. Are draw calls and GPU texture estimate recorded?
9. Did you try the levers in order before calling the stage optimised?
10. Does the still fallback ship when the budget cannot be met?
11. Is the mobile re-composition named, with what the user loses?
