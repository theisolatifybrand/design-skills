---
name: isolatify-3d-stage
description: "Stage a real product as a 3D object in the browser: pinned hero object, glass and liquid materials, scroll-driven pose, depth layers and a static fallback. Use when the user wants a product to sit in front of the page, a bottle or device that turns as you scroll, real refraction through glass, or a WebGL hero that is not a floating abstract shape. Includes camera maths, material recipes, performance budget and fallback rules."
license: MIT
compatibility: "Any agent that reads SKILL.md. Works with three.js, Babylon, WebGPU or a custom renderer."
metadata:
  version: "1.0.0"
  author: "Isolatify"
---

# Isolatify 3D Stage

A 3D object earns its place when it *is* the argument. A bottle proves the product is
the hero. A device proves the engineering. A floating torus proves nothing.

## 0. Ask first

1. **Do you have the product, a model, or photos?** A real model or good photos decide
   the approach.
2. **What is it made of?** Glass, wax, metal, paper — the material is the look.
3. **Is 3D the argument, or decoration?** If decoration, use a photograph.

Defaults: one object, real proportions, a still fallback. If the user has no model but
has photos, offer to build the object from the silhouette and label art.

## 1. Decide first

Use 3D only if all four are true:

1. The product is physical and visual.
2. The page has one product, not a catalogue.
3. The object can carry the concept (material, shape, label).
4. You can afford the first-paint cost.

Otherwise use a photograph. A great photo beats a mediocre model every time.

## 2. The staging contract

```
OBJECT    <what it is, real proportions>
MATERIALS <glass / liquid / cap / label / metal>
LIGHT     <one environment + one key + ambient>
CAMERA    <fov 14–20°, distance so 1 unit = 1px at z=0>
POSE      <scroll-driven: tilt, roll, yaw>
DEPTH     <page layers at z = -D, object at z ≈ +R>
FALLBACK  <still image, same position>
```

## 3. Camera and pixel mapping

```
CAMZ = (viewportHeight / 2) / tan(fov / 2)
KZ   = (CAMZ + D) / CAMZ
```

- Page layers at `z = -D` scale by `KZ` and their positions multiply by `KZ`, so they
  stay pixel-perfect.
- The object sits in front at `z = R * scale + margin`.
- Compensate the object's position and scale by `CAMZ / (CAMZ - z)` so it lands exactly
  where the design says.
- Narrow FOV (18°) + long distance = photographed, not modelled.

## 4. Materials

| Part | Recipe |
|---|---|
| Glass shell | Black colour, roughness 0.02, additive blending, env intensity 0.5–0.6, depth write off. Reflections only. |
| Liquid | Transmission 0.9–0.97, roughness 0.05–0.1, IOR 1.33–1.4, thickness = body diameter, attenuation colour + distance. This is the lens. |
| Cap / wax | Roughness 0.3, clearcoat 1, sheen 0.3, one irregular drip or crimp. |
| Label | Alpha map from real label art, wrapped 250° around the body, roughness 0.45, depth write off. |
| Metal | Metalness 1, roughness 0.2–0.35, env map, no flat colour. |

Rules:

- One transmission material. Two will cost the frame.
- The liquid's attenuation distance controls how much of the page survives. Too short
  and the object is opaque; too long and it looks like tinted plastic.
- Add an emissive term masked by the view angle so the liquid reads as backlit.

## 5. Geometry

- Trace the silhouette as `(height, radius)` pairs, sample every 2 units, revolve with
  96–160 segments.
- Smooth the radius with a Gaussian (σ ≈ 9px, window ±30px). A spline overshoots and
  leaves a ridge at the shoulder.
- Separate meshes per material. One mesh with one material reads as plastic.
- Pivot at the base, not the centre, so turns keep the object anchored.

## 6. Pose from scroll

```
tilt = -0.087 * (1 - smoothstep(0, 0.9, screens))   // hero dip
roll = 0.55 + screens * PI                          // label travels
yaw  = 0.7 * smoothstep(2.25, 3.0, screens)         // final turn
```

- Under 1.5 revolutions across the page.
- Pure function of scroll, so it reverses exactly.
- The object must never clip into the page: keep the depth gap large.

## 7. Integration with the page

- One fixed canvas at z-index 0; a DOM layer above it for anything clickable or in front.
- Draw page content into the canvas as textures, or use DOM and let the object sit in
  front. Pick one and keep the z-order consistent.
- Front: solid headlines, buttons, nav. Back: outline type, body copy, photographs,
  floating objects.
- The object's shadow is a soft ellipse under it, not a drop shadow on the page.

## 8. Performance

- Under 150k triangles.
- Textures at device pixel ratio capped at 2.
- Preload images and fonts before the first frame; show a stage-coloured veil.
- Pause the loop when the tab is hidden.
- Provide a poster fallback for weak GPUs and reduced motion.

## 9. Fallback

- No WebGL → still image, same crop and position.
- Reduced motion → still image, or a static pose with no idle float.
- Slow network → poster first, upgrade to 3D when ready.

The page must make sense without the 3D.

## 10. Failures

- A spinning primitive with no product meaning.
- Glass with no liquid, so nothing refracts.
- A camera so wide the object looks like a toy.
- The object clipping into the page when it turns.
- Five objects floating with no composition.
- 3D that blocks first paint for three seconds.
- A model that does not match the real product's proportions.
