# Camera

This file provides camera, scroll-tour, and inspect-interaction techniques for product stages. Treat values and code patterns as examples for the described Three.js setup; adapt them to the renderer, product, framing, input, and performance budget. Keep pose, focal length, focus distance, and aperture separate when the experience needs those controls.

## Fov when matching a photographic lens

If the stage should match a physical camera, derive fov from sensor height and focal length:

```
fovDegrees = 2 * atan(sensorHeight / (2 * focalLength)) * 180 / PI
```

A 36mm wide, 16:9 gate is 20.25mm high. For a perspective camera, keep aspect and projection updated on resize; other camera types use their own projection parameters.

| Look | Focal length | Result |
|---|---|---|
| Longer focal length, greater distance | Can reduce perspective exaggeration |
| Shorter focal length, closer distance | Can emphasize foreground/background scale differences |

These are photographic tendencies, not quality rules. Choose framing for the product and intended image; wide-angle perspective may be expressive or appropriate.

## Pixel mapping

When page layers and the object share one canvas:

```
CAMZ = (viewportHeight / 2) / tan(fov / 2)
KZ   = (CAMZ + D) / CAMZ
```

- Page layers at `z = -D` scale by `KZ`, and their positions multiply by `KZ`, so they stay
  pixel-perfect.
- The object sits in front at `z = R * scale + margin`.
- Compensate the object's position and scale by `CAMZ / (CAMZ - z)` so it lands where the
  design says.

## Focus and depth of field

- **The focus plane is a distance in metres** along the camera's local forward.
- **Find it from the subject, not necessarily the world origin.** For a product, choose a
  meaningful focal plane on the visible subject; character-specific scenes may use the nearer
  eye. Account for off-centre subjects and intended depth of field.
- **Blur radius is proportional to focal length squared** times the difference in reciprocal
  depth. Carry the sign: foreground and background blur in opposite directions.
- **Recompute at the backing-buffer height** for Retina and 4K, or the blur is twice as wide
  as designed.
- **Keep the in-focus subject at full resolution** and reject far samples that bleed over a
  sharp foreground edge.
- **Tone-map once**, after combining passes.
- **Disable `renderer.shadowMap.enabled` during the depth prepass**, then re-enable it.

## Dolly, not zoom

- **Dolly** moves the camera: foreground and background change relative size.
- **Zoom** changes focal length at a fixed position: only crops the same perspective.
- If both camera position and focal length animate, control them deliberately so the intended perspective change is clear.
- Example arc: 24mm wide for the room, 35mm for the building, 40–58mm on the subject.

## The scroll tour

Authored keyframes are useful for a scroll-driven stage with distinct shots. The count and
fields depend on the scene; interpolate or use a different mapping when it produces clearer,
more controllable motion.

- A keyframe may hold `pos`, `target`, `fov`, `aperture`, or `focusOffset` as needed.
- In this example implementation, a centripetal `CatmullRomCurve3` interpolates positions;
  choose interpolation that avoids overshoot and preserves authored framing.
- **Arc weight** `arcWeight = sin(t * PI) * 0.65` keeps the path from bowing away from the
  intended line.
- One example of frame-rate-independent damping is `1 - exp(-dt * 6.8)` toward the target
  pose; tune it to the scene and interaction. A deterministic snap option can help capture.
- **Fixed canvas, native scroll** is one implementation: a fixed canvas with document scroll
  mapped to progress. Other layouts may keep the canvas in flow or use another stage contract.
- **Pointer events** depend on layering; assign hit testing so the canvas does not block page controls.
- **Mood or time of day** blends from the same progress:
  `applyMoodBlend(moodA, moodB, u)`, with a pre-warmed PMREM cache and a `userLockedMood`
  flag once the user picks one.
- **Raycasting during the damp:** the hit proxy uses the rendered pose, availability uses the
  exact chapter state. Do not let a moving camera steal a click.

## Pose from scroll

When the object itself turns rather than the camera, a deterministic mapping from scroll
can make reversal predictable. Example values only:

```
tilt = -0.087 * (1 - smoothstep(0, 0.9, screens))   // hero dip
roll = 0.55 + screens * PI                          // label travels
yaw  = 0.7 * smoothstep(2.25, 3.0, screens)         // final turn
```

- Keep rotation proportionate to the story; repeated turns can feel like a turntable unless
  that is intentional.
- A deterministic mapping from scroll position makes reversal predictable.
- Check clearance at relevant poses so the object does not clip unintentionally.

## Orbit and inspect

For a press-to-open, drag-to-turn object, tune the interaction to its scale and input. The
following are starting examples, not required settings:

| Behaviour | Example value |
|---|---|
| Drag rotation | 0.0085 / 0.0065 rad per px |
| Damping | 2.4 per second |
| Idle spin | 0.26 rad/s, starting after 2.2s idle |
| Lift | 1.0s, eased `1 - (1 - k)^4.4`, arc `sin(πe) * 0.06` m |
| Return home | 0.60s (fast close 0.28s), straighten `sstep(0, .36)` then descend `sstep(.24, 1)` |
| Dim behind | Overlay opacity 0.80 |
| Warm point light | Intensity 3.0, layer 1 only |
| At rest | Pause rendering where practical |

Reduced-motion treatment depends on the interaction. A stable pose, reduced travel, or faster
transition may be preferable; keep essential information and controls available.

## Guards for the example multi-render setup

The following notes target the described Three.js layering and multi-render approach; verify each against the installed version and renderer configuration.

- Set `light.layers.enable(1)` for any light that must reach the lifted object, or it
  renders black.
- `scene.background` re-clears on a second render. Use `setClearColor` plus
  `autoClear = false` when a room and a piece render separately.
- `shadowMap.autoUpdate = false` plus `needsUpdate` on change, or a piece that moved layer
  leaves a ghost shadow.
- Draw both light states once at load, so the first click does not compile a shader.
- On Safari, `ctx.filter` is unreliable for a blurred edge band. Draw the shape 20000px away
  with `shadowOffsetX = -20000` so only the blur lands in frame.

## Check

1. Does the chosen camera framing fit the product and reference, and is lens math appropriate if matching a physical camera?
2. Is focus and depth of field intentional for the subject and target resolution?
3. Does scroll or pointer movement behave predictably, including reversal and interruption?
4. Are canvas placement, focus, and pointer interactions compatible with the page controls?
5. Is rendering paused or reduced when appropriate for the implementation?
6. Does the reduced-motion path preserve essential content and control?
7. Were the chosen target devices and interaction paths checked or marked unverified?
