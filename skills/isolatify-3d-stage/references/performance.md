# 3D-stage performance

There is no universal triangle, draw-call, texture, DPR, or frame-time budget. Choose a budget for the product's target devices, scene, and interaction; measure rather than assuming desktop behavior represents a phone. The Three.js examples below describe common implementation concerns, not fixed requirements.

## 1. Measure the relevant cost

Depending on the problem, inspect draw calls, geometry, texture allocation, shader compilation, frame-time distribution, JavaScript work, network transfer, or memory over repeated mount/unmount. A full performance report need not collect every metric for a small change. Median and tail frame times can reveal hitches that an average hides.

At 60Hz, a frame is about 16.7ms; at 120Hz, about 8.3ms for the full page and renderer. These figures help explain a budget, but the right target depends on the experience, device, and other work sharing the frame.

## 2. Resolution and post-processing

Rendering at a higher pixel ratio increases pixel work and memory; 2× each dimension means about 4× the pixel count. Use the effective ratio set on the renderer when calculating sizes. Keep renderer, composer, render targets, and sampling uniforms consistent with whether their dimensions are logical or backing-buffer pixels.

Example Three.js pattern when CSS owns display size:

```js
renderer.setPixelRatio(pixelRatio);
renderer.setSize(width, height, false);
composer.setSize(width, height); // confirm the library's expected sizing contract
```

Do not assume this snippet applies to every composer or post-processing API. Cap or adapt pixel ratio based on measured quality and performance, not a universal value. Lower-resolution post passes can reduce cost, but may affect quality; compare the result.

## 3. Texture and loading costs

Uncompressed textures can use far more GPU memory than their transfer size suggests. For example, a 4096 × 4096 RGBA8 image uses about 64 MiB for one base level; full mip chains add roughly one third (about 85 MiB), before implementation and driver overhead. Compression, mipmaps, anisotropic filtering, atlases, and texture dimensions all involve trade-offs; inspect quality and GPU support.

Lazy loading of DOM images does not automatically control WebGL texture loading. Stage asset requests according to the renderer and route. A poster or still can preserve useful page content while the scene loads, when that suits the experience. Dispose resources that are no longer used when the lifecycle and shared ownership permit it.

## 4. Profile one lever at a time

Potential levers include pixel ratio, post-processing resolution, shadows, transparency/overdraw, scene visibility, level of detail, shader complexity, update frequency, and application scripting. Change one likely cause and compare under the same conditions. If a GPU setting does not improve frame time, investigate CPU work, layout, raycasting, loading, or memory instead.

For important assets, a lower-detail proxy can make progressive loading possible. Keep the subject legible in a fallback, but choose responsive framing and size according to design intent rather than a blanket prohibition.

## 5. Lifecycle and pointer sizing

Pause or reduce nonessential loops when the page is hidden, offscreen, or static if doing so matches the experience; preserve correct time and state on resume. Use the project's resize mechanism to keep the renderer aligned with its actual container. Avoid repeated render loops and resource leaks across navigation.

Pointer input is normally measured in CSS pixels; backing-buffer and shader sampling calculations may use physical pixels. Transform coordinates deliberately, especially when DPR, zoom, or render-target sizes change.

## 6. Troubleshooting notes

These implementation-specific examples may help when diagnosing Three.js scenes; verify against the installed Three.js version and pipeline:

| Symptom | Possible cause to investigate |
|---|---|
| Metal looks flat or environment intensity seems ineffective | Confirm how the installed version uses `material.envMap`, `scene.environment`, and environment intensity |
| A custom `onBeforeCompile` variant is not reused correctly | Inspect the material's program cache key and uniform ownership |
| GLSL compilation fails after adding a comment | Check whether JavaScript template-string contents use valid GLSL comment syntax |
| First interaction stutters | Shader compilation, lazy assets, or other first-use work may need staging or prewarming |
| Re-entry leaks memory | Inspect renderer targets, materials, textures, and shared-resource disposal |
| Shadows or environment disappear between render passes | Check clear behavior, layers, and shadow-map update settings |

Treat these as hypotheses; capture a trace or isolate the cause before applying a workaround.

## Check

1. Is the target device, route, and interaction clear?
2. Was the relevant bottleneck measured or accurately marked unverified?
3. Are renderer and post-processing sizes consistent with the library's contract?
4. Are texture, shader, and scene-loading costs appropriate to the experience?
5. Are pause, resize, and cleanup behaviors correct for this renderer?
6. Were quality and interaction rechecked after any performance trade-off?
