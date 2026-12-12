---
name: isolatify-3d-stage
description: "Stage a real product as a 3D object in the browser: a pinned hero object, metal, glass, liquid, wood, paper or cloth materials, a scroll-driven camera, a real environment and a still fallback. Use when the user asks for Three.js, React Three Fiber or WebGL, a product stage, a bottle or device that turns as you scroll, real refraction through glass, a shader or material that looks real, a scroll-driven 3D scene, or says 'the object looks fake', 'it looks like plastic', 'make the 3D read as a photograph'. Gives the exact build order, material recipes, lens maths, performance budget and the fallback contract. Not for abstract hero shapes with no product meaning."
license: MIT
compatibility: "Any agent that reads SKILL.md. Works with three.js, R3F, Babylon, WebGPU or a custom renderer; no runtime dependency."
metadata:
  version: "2.0.0"
  author: "Isolatify"
  homepage: "https://github.com/theisolatifybrand/design-skills"
---

# Isolatify 3D Stage

A 3D object earns its place when it *is* the argument. A bottle proves the product is the
hero. A device proves the engineering. A floating torus proves nothing.

A model that reads as real is not a model with more polygons. It is a model with one
physical cause behind its colour, roughness, relief and light — and a camera, an environment
and a tone map that agree with that cause.

## 0. Ask first (hard gate)

**Your first message is the questions.** Do not open an editor before you know what the
object is for.

1. **What is the object, and do you have a model, a spec, or only photographs?** A real
   model, a dimensioned spec, or good photos decide the whole approach.
2. **What must it prove?** That the product is physical, that the material is real, that the
   mechanism works. If it proves nothing, say so.
3. **Would a photograph do this better?** Often yes. A great photo beats a mediocre model.
4. **What is the fallback?** Which still image, at which crop, at which time?
5. **What device will the user open this on?** A mid-range phone decides the budget, not the
   laptop you are building on.

Defaults when the user has no answers: one object, real proportions, a designed still, a
mid-range phone as the target. If the object stands in for something the user does not own,
label it. Never present a generated object as the real product.

## 1. Decide first

Use 3D only when all four are true.

1. The product is physical and visual.
2. The page has one product, not a catalogue.
3. The object can carry the concept: its material, shape or label does the arguing.
4. You can afford the first-paint cost, and the still fallback is good enough to ship alone.

Otherwise use a photograph, and make the photograph the event.

Never use 3D for a hero gradient with a shape in it, a background loop with no product, five
floating objects, or a scene that could be a PNG.

## 2. One physical cause

This is the rule the whole skill rests on.

| Material | The single cause |
|---|---|
| Metal | A dark room with a few very bright, hard-edged cards, bent by roughness that varies across the surface |
| Wood | One periodic noise field read at several stretches: rings, pores, fibres, rays and tool marks all come from the same grain |
| Paper | Transmission driven by the same formation and fibre fields as the albedo |
| Cloth | One grid, one crease field, one weave that survives mipmapping |

Never add a second, unrelated texture to fake what the first one should already carry. If the
metal looks wrong, fix the environment, not the bump map.

## 3. Build order

1. **Geometry first, bevelled.** Real proportions, pivot at the base, chamfer every arris:
   1–3mm at object scale, 3–5 segments. A sharp 90° edge catches no highlight, and past
   ~6–19% of the smallest side the chamfer reads as soap.
2. **Base colour is the material's F0, in linear.** `metalness: 1` and
   `color.setRGB(r, g, b, LinearSRGBColorSpace)`, never a bright base colour. A bright base
   colour is white paint; `metalness < 1` is a plastic leak.
3. **Environment is a scene, not a sky.** A `Scene` of `MeshBasicMaterial` planes with
   `toneMapped: false`, radiance above 1, near-black background, captured with
   `PMREMGenerator.fromScene`. A uniform sky can never make a window brighter than white;
   `envMapIntensity` only lifts the mean.
4. **Aim one card at the object.** Turn the hero plate to the bisector of eye and window
   (yaw −0.38, pitch −0.36 rad). Facing a dark region, polished steel renders black.
5. **Vary roughness, do not set it.** Smears, two angles of micro-scratch, fine grain, each
   faded by its pixel footprint `fw = max(length(dFdx(p)), length(dFdy(p)))`. Uniform
   roughness reads as "rendered".
6. **Ground it in darkness.** Contact-shadow blobs under the object plus one shadow-casting
   key, on a dark surface. Metal on a bright floor reflects the floor and loses contrast.
7. **Tone-map last.** Render into a HalfFloat target, add bloom, then apply ACES and sRGB by
   hand with `renderer.toneMapping = NoToneMapping` while rendering into the target.

Full recipes, exact values and the finish table: `references/materials.md`.

## 4. The staging contract

Write this down before you build. It is the contract the render must keep.

```
OBJECT     <what it is, real proportions, units in metres>
CAUSE      <the one physical cause: room cards / one grain field / one weave>
MATERIALS  <body / cap / label / liquid / metal — with the finish>
LIGHT      <environment scene + one key + contact shadow>
CAMERA     <sensor, focal length, fov, distance, focus plane, aperture>
POSE       <what moves: scroll, pointer, or nothing>
COMPOSITION<where it sits, how much of the frame it takes, what is behind it>
FALLBACK   <still image, same crop, same time, same pose>
BUDGET     <target device, dpr cap, frame time, texture memory>
```

If a line is blank, you are not ready to build.

## 5. Camera and lens

Keep pose, focal length, focus distance and aperture as four separate controls, even when the
UI exposes one.

- **fov comes from the sensor gate**, not from taste:
  `fov = 2 * atan(sensorHeight / (2 * focalLength))`, in degrees. A 36mm wide 16:9 gate is
  20.25mm high.
- **A narrow fov at a long distance looks photographed.** A wide fov close up looks modelled,
  and makes any object resemble a toy.
- **Dolly, not zoom.** Dolly changes relative size between foreground and background; zooming
  at a fixed position only crops the same perspective.
- **Scroll is a tour of authored keyframes**, 5–7 of them, each holding `pos`, `target`,
  `fov`, `aperture` and `focusOffset`. Never a continuous maths function.

Formulas, the Catmull-Rom tour, the damping constant and the orbit interaction numbers:
`references/camera.md`.

## 6. Materials, in short

| Part | Recipe | Typical mistake |
|---|---|---|
| Metal | `metalness: 1`, F0 base colour in linear, roughness varied, bright cards in a dark room | Flat colour, uniform roughness, no environment |
| Glass shell | Black colour, roughness ~0.02, reflections only, depth write off | Glass with nothing behind it, so nothing refracts |
| Liquid | Transmission 0.9–0.97, roughness 0.05–0.1, IOR 1.33–1.4, thickness = body diameter, attenuation colour and distance | Opaque liquid, or tinted plastic |
| Cap / wax | Roughness ~0.3, clearcoat, one irregular crimp or drip | Perfectly machined, perfectly boring |
| Label | Real label art as an alpha map, wrapped around the body, roughness ~0.45, depth write off | A drawn look-alike of the client's label |
| Paper | Four-field bake, four independent tear lines, transmission as thickness | One sine-wave edge, which reads as a CSS wave |
| Cloth | Real grid, UV as rest metres, creases under 17 cycles/m | Rebuilt UVs, so the weave crawls |

One transmission material per scene. Two will cost the frame. Exact numbers:
`references/materials.md`.

## 7. Pose and interaction

- **Scroll-driven pose is a pure function of scroll position.** It reverses exactly and never
  fights the user's input.
- **Under 1.5 revolutions across the whole page.** More is a turntable, not a hero.
- **One object turns at a time.** If two objects move, neither is the hero.
- **Direct manipulation beats an idle loop.** If a user would grab it, let them: 1:1 track
  while the pointer is down, physics on release, rubber band at the ends.
- **Render nothing when nothing moves.** An idle scene at rest renders zero frames.
- **Reduced motion does not remove the object.** It removes the lean, the idle spin and the
  lift animation; direct manipulation still works, and the still is the shipped path.

Numbers for the orbit and inspect gesture: `references/camera.md`.

## 8. Fallback contract

The fallback is not an apology. It is a shipped state, and it gets designed.

| Condition | What ships |
|---|---|
| No WebGL, or context lost | The still image, same crop, same position, same colour grade |
| `prefers-reduced-motion: reduce` | One designed still at a stated time, controls live, re-render on change |
| Slow network or weak GPU | Poster first, upgrade to 3D when ready; never a blank canvas |
| Tab hidden | Loop paused, time base reset on resume |
| Resize | Size from a `ResizeObserver`, never a one-off window read |

The page must make sense with the 3D removed. Toggle the DOM copy off: if the frame becomes
meaningless, the 3D is not carrying the story. Label the still with the same alt purpose as
the canvas.

## 9. Performance

- **Target the mid-range phone.** 8ms per frame at 120Hz, 16.7ms at 60Hz. dpr capped at 2,
  stepped down by 0.25 when a 60-frame average exceeds 26ms.
- **Textures are the hidden cost.** A 4096² RGBA8 texture with full mips is about 85.3MiB of
  GPU memory. A small download can still be a large allocation.
- **Record what you measure:** draw calls, triangles, textures, programs, median and p95
  frame time, GPU texture estimate. There is no universal triangle budget.

The double-sizing trap, the profile lever order, the startup order and the symptom table:
`references/performance.md`.

## 10. Integration with the page

- **One fixed canvas**, `position: fixed; inset: 0`, behind a DOM layer. Anything clickable
  lives in the DOM, above the canvas.
- **Pick one z-order story and keep it.** Either the object sits in front of all content, or
  content passes in front of it at named moments. Never both by accident. Front layer:
  headlines, buttons, nav. Back layer: outline type, body copy, photographs.
- **The object's shadow belongs to the object**, as a soft ellipse under it, not a drop
  shadow on the page.
- **Pointer events:** `none` on wrappers, `auto` only on interactive cards.
- **Mobile** is a re-composition: a shorter tour, fewer keyframes, a cheaper material, or the
  still. Say which one you chose.

## 11. Workflow

| Step | Do | Gate |
|---|---|---|
| 0 | Ask: object, proof, photo alternative, fallback, device | Answers or declared defaults |
| 1 | Decide that 3D is warranted | The four conditions hold |
| 2 | Write the staging contract | No blank line |
| 3 | Geometry and bevels | Silhouette matches the real product |
| 4 | Environment cards and PMREM | Metal reads as metal, not plastic |
| 5 | Material and finish | One cause per material |
| 6 | Camera and keyframes | fov from the sensor gate, 5–7 keyframes |
| 7 | Pose, interaction, reduced-motion path | Scroll reverses exactly |
| 8 | Budget: dpr, textures, frame time | Measured on a mid-range profile |
| 9 | Still fallback and labels | Same crop, same grade, same alt purpose |
| 10 | QA with the evidence matrix | Every chapter, every viewport, recorded |

**QA evidence:** one row per chapter × viewport (1440×900, 768×1024, 390×844), with a
screenshot, a reverse-seam pass or fail, an interaction pass or fail, a fallback pass or
fail, and the frame time and draw calls. Exercise slow forward, slow reverse, a fast flick
across two chapters, a scrollbar drag to a non-adjacent chapter, every anchor both ways, a
reload mid-segment, a resize between endpoints, and a hidden tab for 10s. Do not convert
missing evidence into a pass.

## 12. Reference files

| File | Use for |
|---|---|
| `references/materials.md` | Metal, wood, paper and cloth recipes with exact values; the finish table; the reduced-motion lifecycle rule |
| `references/camera.md` | Sensor-gate fov, focus plane, depth of field, dolly vs zoom, the scroll tour, the orbit interaction numbers |
| `references/performance.md` | dpr and composer sizing, texture memory, the profile lever order, startup, the symptom-to-cause table |

Companion skills: `isolatify-design` for the page around the stage, `isolatify-motion` for
the interaction around the object, `isolatify-critique` for the review pass.

## 13. Failures

- A spinning primitive with no product meaning.
- Glass with no liquid, so nothing refracts.
- A camera so wide the object looks like a toy.
- A bright base colour on metal, so it reads as painted plastic.
- Uniform roughness, so the surface reads as "rendered".
- The object clipping into the page when it turns, or five objects floating with no
  composition.
- 3D that blocks first paint for three seconds.
- A model that does not match the real product's proportions.
- A fallback that is a different crop, a different colour grade, or a blank canvas.
- An idle scene that renders 60 frames a second forever, or a generated object presented as
  the client's real product.

## 14. Output contract

Report:

1. What the object is, and what it proves.
2. The one physical cause, and the material values that carry it.
3. The camera: sensor, focal length, fov, distance, keyframes.
4. The fallback: which still, which crop, which state.
5. What you measured, and what you could not measure. Name the device you did not test on.

Do not open with "Done" or "It renders". Say what you built, then what you verified.
