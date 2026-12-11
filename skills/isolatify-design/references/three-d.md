# 3D staging

A real object in the browser is the strongest anti-slop move available. It gives the
page a material, a light source and a reason to move. It also fails loudly when it is
done badly: a floating torus, a spinning logo, a glass blob with no product inside.

Use 3D when the product *is* the argument. Do not use it to decorate a SaaS page.

## 1. The staging idea

- **One object.** The hero product, at real proportions, centred or anchored to one
  edge. Not a scene of five objects.
- **Pinned.** The object stays in the same screen position while sections scroll behind
  it. The page moves; the product is the constant. This is the whole trick.
- **Real material.** Glass, wax, metal, paper — with roughness, transmission and a
  light source that matches the page. Not a flat-shaded primitive.
- **Depth separation.** Page content sits far behind the object (hundreds of units), so
  the object never clips into it when it turns.

## 2. Camera and pixel mapping

Use a narrow field of view (14–20°) and a long lens distance. It flattens perspective
and makes the object feel photographed rather than modelled.

```
CAMZ = (viewportHeight / 2) / tan(fov / 2)
```

At `z = 0`, one world unit equals one screen pixel. Put page layers deep at `z = -D`
and scale them by:

```
KZ = (CAMZ + D) / CAMZ
```

so they stay pixel-perfect. Multiply their x/y positions by `KZ` too. This is what keeps
a turning object from cutting into the page.

## 3. Building the object

- **Profile first.** For a bottle, jar or can, trace the silhouette as a table of
  `(height, radius)` pairs and revolve it. Sample every 2 units, then smooth the radius
  with a Gaussian (σ ≈ 9px). A spline overshoots and leaves a ridge at the shoulder.
- **Separate the materials.** Glass shell, liquid, cap, label. Each has its own
  roughness, transmission and colour. One material for the whole object reads as plastic.
- **The liquid is the lens.** Give the liquid transmission (0.9–0.97), a real IOR
  (1.33–1.4), a thickness equal to the body diameter, and an attenuation colour. That is
  what makes the page behind it bend and flip.
- **The glass is only reflections.** A black, additive shell with low roughness and a
  modest environment intensity adds highlights without washing out the liquid.
- **The label is printed, not painted.** Use an alpha map from real label art, wrapped
  around the body. Text should run around the circumference, not face the camera.
- **The cap is a shape, not a cylinder.** Wax drips, a crimped crown, a screw thread —
  one irregular detail sells the object.

## 4. Lighting

- **One environment** (a room or studio HDRI) for reflections, at low intensity.
- **One key light** from a consistent direction, intensity 2–3.
- **One ambient** at 0.2–0.4 so shadows are not black.
- **No tone mapping** if you want the palette to stay exact; sRGB output, antialias on.
- **Emissive glow** on the liquid, masked by the view angle, makes it read as backlit
  rather than painted.

## 5. Pose from scroll

Drive the object's rotation from scroll position, not from time:

```
tilt = -0.087 * (1 - smoothstep(0, 0.9, scrollScreens))   // hero dip
roll = 0.55 + scrollScreens * PI                          // label travels
yaw  = 0.7 * smoothstep(2.25, 3.0, scrollScreens)         // final turn
```

- Pivot at the base, not the centre, so turns keep the object anchored.
- Keep the total turn under ~1.5 revolutions across the page.
- The pose must be a pure function of scroll so it reverses exactly.

## 6. Depth order

1. Page planes (deepest).
2. Floating objects (slightly in front of the planes, still behind the product).
3. Shadow (under the product).
4. Liquid.
5. Label.
6. Glass highlights.

Transparent objects need explicit render order; do not rely on distance sorting alone.

## 7. Performance budget

- One object, under ~150k triangles.
- One transmission material. Transmission is expensive; two will cost you the frame.
- Cap pixel ratio at 2. Pause the loop when the tab is hidden.
- Preload textures before the first frame; show a stage-coloured veil until then.
- Provide a static poster image fallback for low-power devices and reduced motion.

## 8. Fallback

If WebGL is unavailable or the device is weak:

- show a high-quality still of the same object in the same position,
- keep the page content and the scroll,
- drop the refraction, keep the layout.

The page must still make sense. 3D is the argument, not the only content.

## 9. Failures to avoid

- A spinning primitive with no product meaning.
- Glass with no liquid, so nothing refracts.
- An object that clips into the page when it turns.
- A camera so wide the object looks like a toy.
- Five objects floating with no composition.
- 3D that blocks the first paint for three seconds.
