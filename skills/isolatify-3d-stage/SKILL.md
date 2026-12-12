---
name: isolatify-3d-stage
description: "Stage a real product as a 3D object in the browser: a pinned hero object, metal, glass, liquid, wood, paper or cloth materials, a scroll-driven camera, a real environment and a still fallback. Use when the user asks for Three.js, React Three Fiber or WebGL, a product stage, a bottle or device that turns as you scroll, real refraction through glass, a shader or material that looks real, a scroll-driven 3D scene, or says 'the object looks fake', 'it looks like plastic', 'make the 3D read as a photograph'. Provides implementation recipes, camera guidance, performance considerations, and fallback patterns that should be adapted and tested for the project. Not for abstract hero shapes with no product meaning."
license: MIT
compatibility: "Any agent that reads SKILL.md. Works with three.js, R3F, Babylon, WebGPU or a custom renderer; no runtime dependency."
metadata:
  version: "3.0.0"
  author: "Isolatify"
  homepage: "https://github.com/theisolatifybrand/design-skills"
---

# Isolatify 3D Stage

A 3D object earns its place when it *is* the argument. A bottle proves the product is the
hero. A device proves the engineering. A floating torus proves nothing.

A model that reads as real is not necessarily a model with more polygons. Coherent physical cues, camera, environment, and tone mapping often matter more; the best treatment depends on the product and target experience.

## 0. Establish the asset and constraints

Inspect supplied models, photographs, product documentation, and existing project rendering code first. Ask only for high-impact missing facts (dimensions, material, target devices, or whether a depicted object is representative). Consider whether a photograph or illustration serves the user better than 3D. If the user delegates, state consequential assumptions and proceed with a fallback suitable to the project. Clearly label representative/generated product imagery; never present it as an official product asset.

## 1. Decide whether 3D earns the cost

3D is useful when it helps people understand a product's shape, material, movement, or spatial
relationship better than a photograph or illustration. Evaluate the trade-offs rather than
applying a binary gate:

- Does interaction or view control reveal something a still image cannot?
- Is the product or object important enough to justify implementation and first-paint cost?
- Can the scene load and perform within the target experience?
- Is there a good still fallback for unsupported devices or reduced capability?

A photograph, illustration, or simple graphic may be stronger for a static or abstract concept.
Ambient 3D can still fit when it supports a real purpose; avoid adding objects or motion only
for novelty.

## 2. Keep material cues coherent

A convincing material usually comes from mutually consistent cues: shape, surface response,
lighting, environment, and detail. Correlated procedural fields can help keep grain, wear, and
relief aligned; independent texture layers can also be valid when they represent distinct
physical causes. Avoid using arbitrary detail to hide a basic mismatch. If a material reads
wrong, inspect lighting, environment, geometry, shader, and texture together rather than
assuming one is always the cause.

## 3. Build order

The sequence and sample dimensions below are a practical starting point for a polished product stage; adapt them to the asset's scale, material, renderer, and reference images, then judge the result in the target lighting.

1. **Geometry first.** Establish real proportions and a useful pivot. Bevel visible edges when
   the object, manufacturing process, and shot justify them. Millimetre-scale widths or a few
   segments can be starting points for small products; measure against the asset and inspect
   silhouette and highlights. A mathematically sharp edge is uncommon in manufactured objects,
   but excessive bevels can distort the form.
2. **For a pure metallic surface, base colour approximates the conductor's F0 in linear space.**
   `metalness: 1` and `color.setRGB(r, g, b, LinearSRGBColorSpace)` are useful starting
   points for many solid metals; tune for the actual alloy, coating, and renderer. Mixed or
   layered surfaces may need different metalness treatment.
3. **Environment and reflected structure.** Give reflective objects something appropriate to
   reflect. An environment map, a set of light cards, or the live scene may fit; Three.js
   PMREM-based workflows are one option. Control exposure and tone mapping in the actual
   renderer rather than assuming one environment recipe fits every pipeline.
4. **Place highlights for the material and shot.** A light card can add a legible reflection
   to polished metal. Its direction and shape depend on camera, object, and intended lighting.
5. **Use surface variation deliberately.** Roughness, scratches, grain, and wear should match
   the material and scale; procedural detail should not swamp the product's shape.
6. **Ground the object when the scene calls for it.** Contact shadows, a floor, or other
   occlusion cues may help it sit in space; lighting and background can also intentionally
   remain graphic or studio-like.
7. **Keep the color pipeline coherent.** Tone mapping, output color space, post-processing,
   and bloom must agree with the renderer and assets. A half-float render target is one
   possible pipeline, not a universal requirement.

Material recipes and example values: `references/materials.md`. Verify them against the actual object, rendering pipeline, and intended appearance.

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

Use this contract for substantial stages; for a small material or lighting fix, document only the decisions needed to implement and test it. Treat the sample fields and values as project-specific, not as a mandatory checklist.

## 5. Camera and lens

Keep pose, focal length, focus distance and aperture as four separate controls, even when the
UI exposes one.

- If matching a photographic lens, derive fov from the sensor gate:
  `fov = 2 * atan(sensorHeight / (2 * focalLength))`, in degrees. A 36mm wide 16:9 gate is
  20.25mm high.
- Focal length and camera distance change perspective and framing. Choose them to suit the
  object and intended image rather than treating one focal length as inherently realistic.
- Dolly changes relative size between foreground and background; zooming at a fixed position
  changes framing without changing perspective.
- For scroll-driven scenes, authored camera poses can make transitions legible and reversible.
  Interpolate or use another mapping that fits the experience; there is no required keyframe count.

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

Transmission can be GPU-expensive, especially with overlapping refractive surfaces. Measure
its cost in the target scene and choose the number of transmission materials accordingly.
Example values: `references/materials.md`.

## 7. Pose and interaction

- For scroll-driven poses, a deterministic mapping from scroll position makes reversal
  predictable and helps avoid fighting user input.
- Keep rotation proportionate to the story; repeated full turns can feel like a turntable
  unless that is the intent.
- Establish a clear focal object. Secondary movement can work when it supports, rather than
  competes with, that hierarchy.
- If turning or moving the object is useful, direct manipulation can offer more control than
  an idle loop. Keep tracking, release, boundaries, and non-gesture alternatives appropriate
  to the input method and interaction.
- Pause or reduce rendering when the scene is idle or offscreen where the rendering setup allows.
- Preserve the object's essential information when motion is reduced. Remove or simplify
  nonessential movement while keeping necessary controls and content available.

Numbers for the orbit and inspect gesture: `references/camera.md`.

## 8. Fallback contract

The fallback is not an apology. It is a shipped state, and it gets designed.

| Condition | Fallback to consider |
|---|---|
| No WebGL or a lost context | A still image or other representation that preserves the subject and purpose |
| Reduced-motion preference | A stable state or calmer movement; keep necessary controls and information available |
| Slow network or constrained device | Show useful content before or instead of the 3D asset where appropriate |
| Hidden tab | Pause or reduce nonessential rendering when appropriate; handle time on resume |
| Resize | Respond to the actual container or viewport with the mechanism used by the project |

Preserve essential product information and controls if the 3D asset cannot load; the still
fallback should communicate the same subject and purpose. If the object is the story, its
static representation still needs to make sense. Give the fallback suitable alternative text
for its role.

## 9. Performance

- Choose a representative target device and frame-time budget from the product's requirements.
  At 60Hz, a frame is about 16.7ms; 120Hz gives about 8.3ms for the entire frame, not just this
  stage. Tune pixel ratio and quality using measured performance rather than a universal cap.
- Textures can consume substantial GPU memory. A 4096² RGBA8 texture with full mip levels is
  roughly 85 MiB before implementation-specific overhead; a small download can still allocate
  much more in memory.
- **Record what you measure:** draw calls, triangles, textures, programs, median and p95
  frame time, GPU texture estimate. There is no universal triangle budget.

The double-sizing trap, the profile lever order, the startup order and the symptom table:
`references/performance.md`.

## 10. Integration with the page

- Choose a canvas placement and DOM layering that fit the layout. Keep essential content and
  controls accessible; place interactive controls in the DOM where that best serves semantics,
  focus, and input.
- **Pick one z-order story and keep it.** Either the object sits in front of all content, or
  content passes in front of it at named moments. Never both by accident. Front layer:
  headlines, buttons, nav. Back layer: outline type, body copy, photographs.
- **The object's shadow belongs to the object**, as a soft ellipse under it, not a drop
  shadow on the page.
- **Pointer events:** assign hit testing to the canvas or DOM controls according to the interaction; do not let an inert layer block page controls.
- **Responsive behavior:** recompose or reduce quality only where the viewport, input, or device constraints require it. State what changes across breakpoints when relevant.

## 11. Workflow

Use the steps that fit the requested work; a material tweak does not need a full stage review.

| Concern | Consider |
|---|---|
| Purpose | Does 3D help communicate the product or idea better than a simpler medium? |
| Asset and assumptions | Are proportions, source, and representativeness understood or clearly labeled? |
| Material and lighting | Do visible cues fit the object and intended appearance? |
| Camera and motion | Does framing serve the subject, and is movement predictable when present? |
| Integration and fallback | Does the page retain useful content and controls if the scene is unavailable? |
| Performance | Were relevant costs measured on target devices when possible? |
| QA | Were representative states and viewports checked, with limitations reported? |

**QA evidence:** choose representative viewports, states, and interaction paths for the stage.
When scroll-driven, check reversal and interrupted movement. Where relevant, check loading,
resize, fallback, visibility, and performance. Record the methods and limitations; do not
convert missing evidence into a pass.

## 12. Reference files

| File | Use for |
|---|---|
| `references/materials.md` | Example procedural approaches and material values for metal, wood, paper, and cloth |
| `references/camera.md` | Camera and lens concepts, plus example scroll-tour and inspect-interaction implementations |
| `references/performance.md` | Performance measurement, resolution and texture costs, and Three.js troubleshooting hypotheses |

Companion skills: `isolatify-design` for the page around the stage, `isolatify-motion` for
the interaction around the object, `isolatify-critique` for the review pass.

## 13. Risks to review

- A 3D object may add cost without helping the product or story.
- A transparent surface may read poorly when it has no meaningful environment to reflect or refract; liquid is not required for every glass object.
- Perspective, base color, roughness, or other cues may mismatch the intended product; diagnose in the target lighting rather than relying on a universal appearance rule.
- The object may clip, float, or compete with content if composition and depth are not checked.
- Loading may delay useful content; measure the relevant startup path and provide a suitable fallback where needed.
- A model may not match the product's actual proportions or finish; label representative imagery honestly.
- A fallback can lose important information or change the intended crop; check it when a fallback is part of the experience.
- An always-running idle scene can waste resources; measure or pause it when appropriate.

## 14. Output contract

Report:

For substantial work, report what the stage communicates, the key material/camera decisions,
its fallback and interaction, and what was measured or not verified. Keep details proportional
to the change and name any target environment not tested.

Summarize what was built, the key decisions, and what was actually verified.
