# Camera

This file decides where the camera is, what it focuses on, how it moves, and how the object
responds to a pointer. Keep pose, focal length, focus distance and aperture as four separate
controls, even when the UI exposes one.

## fov comes from the sensor

```
fovDegrees = 2 * atan(sensorHeight / (2 * focalLength)) * 180 / PI
```

A 36mm wide, 16:9 gate is 20.25mm high. Set the camera aspect on resize and update the
projection matrix after every change.

| Look | Focal length | Result |
|---|---|---|
| Photographed, calm | 40–58mm on the subject | Compression, shallow depth, product still |
| Establishing | 24–35mm | Space, context, building-to-subject arc |
| Toy-like (usually a mistake) | wide fov close up | Exaggerated perspective |

A narrow fov at a long distance photographs. A wide fov close up models.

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
- **Find it from the subject, not the origin.** Transform both eye centres into camera
  space and use the nearer visible eye. An off-centre subject otherwise sits behind the
  plane and goes soft.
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
- Animate millimetres and camera motion on separate curves so a dolly does not also change
  the lens by accident.
- Example arc: 24mm wide for the room, 35mm for the building, 40–58mm on the subject.

## The scroll tour

A scroll-driven stage is a tour of authored keyframes, never a continuous formula.

- **5–7 keyframes.** Each holds `pos`, `target`, `fov`, `aperture` and `focusOffset`.
- **Centripetal `CatmullRomCurve3`** through the positions, with hermite segment easing, so
  the camera lands exactly on every authored shot.
- **Arc weight** `arcWeight = sin(t * PI) * 0.65` keeps the path from bowing away from the
  intended line.
- **Damp, do not snap:** `1 - exp(-dt * 6.8)` toward the target pose. Provide a `snap`
  option for deterministic screenshots.
- **Fixed canvas, native scroll:** canvas at `position: fixed; inset: 0`, document scroll
  mapped to `scrollProgress ∈ [0, 1]` by chapter centres.
- **Pointer events** are `none` on wrappers and `auto` only on interactive cards.
- **Mood or time of day** blends from the same progress:
  `applyMoodBlend(moodA, moodB, u)`, with a pre-warmed PMREM cache and a `userLockedMood`
  flag once the user picks one.
- **Raycasting during the damp:** the hit proxy uses the rendered pose, availability uses the
  exact chapter state. Do not let a moving camera steal a click.

## Pose from scroll

When the object itself turns rather than the camera, keep the pose a pure function of scroll:

```
tilt = -0.087 * (1 - smoothstep(0, 0.9, screens))   // hero dip
roll = 0.55 + screens * PI                          // label travels
yaw  = 0.7 * smoothstep(2.25, 3.0, screens)         // final turn
```

- Under 1.5 revolutions across the whole page.
- Pure function of scroll position, so reversing the scroll reverses the pose exactly.
- Keep the depth gap large enough that the object never clips into the page as it turns.

## Orbit and inspect

For a press-to-open, drag-to-turn object:

| Behaviour | Value |
|---|---|
| Drag rotation | 0.0085 / 0.0065 rad per px |
| Damping | 2.4 per second |
| Idle spin | 0.26 rad/s, starting after 2.2s idle |
| Lift | 1.0s, eased `1 - (1 - k)^4.4`, arc `sin(πe) * 0.06` m |
| Return home | 0.60s (fast close 0.28s), straighten `sstep(0, .36)` then descend `sstep(.24, 1)` |
| Dim behind | Overlay opacity 0.80 |
| Warm point light | Intensity 3.0, layer 1 only |
| At rest | Zero frames rendered |

Reduced motion: no lean, instant lift (`rate = 1e3`), no idle spin. Direct manipulation still
works.

## Guards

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

1. Is fov computed from sensor height and focal length, not chosen by eye?
2. Is the focus plane taken from the subject's eye centres, not the origin?
3. Is the blur radius recomputed at the backing-buffer height?
4. Is the scroll path 5–7 authored keyframes with a centripetal curve?
5. Does the camera land exactly on every keyframe rather than drifting past it?
6. Is damping `1 - exp(-dt * 6.8)`, with a `snap` option for capture?
7. Does the canvas stay fixed while the document scrolls?
8. Do wrappers pass pointer events, with `auto` only on cards?
9. Does the scene render zero frames at rest?
10. Does reduced motion remove the lean, the lift animation and the idle spin, while keeping
    direct manipulation?
