# Icons

This file decides how an icon set is drawn, named, sized, coloured and labelled, so a screen
does not carry four stroke weights and five grid sizes. Numbers that also appear in the craft
floor (`../../isolatify-design/references/craft-floor.md`) come from there.

## 1. The grid

One grid: **24×24**, with keylines for circles, squares and vertical or horizontal rectangles.
The stroke width and the corner radius are fixed by the set, not by the icon.

- Design on the 24 grid, export at 24, and scale by integer multiples.
- Keep the visual mass consistent: a circle that fills the grid optically reads heavier than
  a square of the same box. Nudge the shape, not the box.
- Corner radius is a property of the set (for example 2 on a 24 grid). Do not mix sharp and
  rounded icons in one set.
- Optical fixes belong in the `viewBox` and the path, never in a transform or a margin offset.

## 2. Stroke weight tracks the text

The stroke must match the weight of the text beside it, in rendered pixels:

| Text weight | Icon stroke | Typical icon size |
|---|---|---|
| 400 | 1.5px | 14–16px |
| 500–600 | 2px | 16–20px |
| 700 | 2.5px | 20–24px |

On a scaled icon the stroke scales with it, so use absolute-stroke or `non-scaling-stroke`
when the icon is drawn at more than one size. A 24px icon drawn with a 1.5px stroke scaled to
48px shows a 3px stroke; decide whether that is correct before you ship it.

## 3. Sizes

`12–16`, `20`, `24`, `32`, `48+`. That is the whole list.

- Inline with text: `1em` to `1.25em`, so the icon follows the font size.
- Never scale a 24px drawing down to 12px by transform. Use the drawing made for 12–16px:
  fewer details, thicker relative stroke, simplified shapes.
- Never use a raster image as an icon at any of these sizes.
- The touch target is at least 44×44px, even when the glyph is 16px. Extend the hit area with
  a pseudo-element on the button or label, never on the input.

## 4. Colour

- Every icon uses `currentColor`. No hardcoded `fill` or `stroke` in the SVG.
- Outline is the default state. Fill marks the active or selected state, and the pair is
  drawn as one family so the switch does not change the silhouette.
- The icon inherits contrast from its text. An icon that carries meaning on its own needs
  3:1 against its background.
- Never colour an icon to carry state alone. Pair it with a label, shape change or text.

## 5. Naming

`icon-[category]-[name]-[variant]`.

Categories: action, navigation, content, communication, social, status, file, device.

```
icon-action-search
icon-navigation-chevron-right
icon-status-warning-filled
```

- Name the meaning, not the picture. `icon-status-success`, not `icon-green-tick`.
- One name per concept across the library. Two icons for "delete" is a finding.
- Components reference the name, never a path. Swapping the library must not touch a
  component.

## 6. Accessibility

- Decorative icon: `aria-hidden="true"`, `focusable="false"`.
- Icon-only control: `aria-label` naming the action — "Delete project", not "Trash".
- Icon with a visible label: the icon is decorative, and the visible text is the name.
- Critical actions pair the icon with text. An icon alone is a guess for a first-time user.
- Never put `aria-hidden` on an element that contains a focusable control.
- A status icon does not replace the status text. Colour and shape are never the only cue.

## 7. Direction and language

Mirror only the icons that describe reading direction: arrows, chevrons, back and forward,
text alignment, send, indent, list order, undo and redo where they point along the flow.

Never mirror: clocks, media playback, checkmarks, logos, numbers, maps, or any icon whose
meaning is physical rather than directional.

Under RTL, the layout mirrors through logical properties. The icon set mirrors through the
same mechanism, not through a second set of files.

## 8. SVG hygiene

- `viewBox` present, `width` and `height` set by CSS, not baked in.
- No inline `style`, no `<title>` duplicated from the label, no editor metadata, no
  `id` collisions when several icons are inlined on one page.
- Paths simplified to the drawing: no hidden layers, no clipped overflow outside the grid.
- Optimise before committing. Keep the editable source, ship the optimised file.
- One library per surface. Two icon libraries side by side is a stroke-weight and
  silhouette mismatch a user can feel even when they cannot name it.

## 9. Never

- Emoji or Unicode glyphs as icons.
- A hand-drawn look-alike of a logo.
- Mixed fill and outline in one family with no state meaning.
- A 20px icon in a 24px slot padded by margins.
- Icons with three different corner radii.
- An icon that means two things in two places.

## Check

1. One grid (24), one stroke logic, one corner radius, across the whole set.
2. Stroke weight matches the adjacent text weight at 400, 500–600 and 700.
3. Every size in use comes from 12–16, 20, 24, 32, 48+.
4. Inline icons size with `em`, not with a fixed pixel value.
5. Every icon uses `currentColor`; no fill or stroke is hardcoded in the file.
6. Decorative icons are `aria-hidden`; icon-only controls have an action-named `aria-label`.
7. Every icon-only control has a 44×44px hit area.
8. Reading-direction icons mirror under RTL; clocks, media and logos do not.
9. No emoji, no raster icon, no second library on the same surface.
10. Unused icons are deleted, not left in the folder.
