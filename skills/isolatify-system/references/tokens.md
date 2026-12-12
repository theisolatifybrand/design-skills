# Design tokens

Tokens make repeated design decisions named, reusable, and easier to change. Use the project's existing conventions first. Add structure only when it reduces drift or supports real reuse; the model below is one practical option, not a required architecture.

## 1. Name by purpose

A system may separate raw values, semantic roles, and component-specific decisions:

| Layer | Example | Purpose |
|---|---|---|
| Primitive | `--blue-600`, `--space-4` | Source values, when a primitive layer is useful |
| Semantic | `--text-primary`, `--surface-raised` | Roles shared across components |
| Component | `--button-height-compact` | A component decision that genuinely needs its own name |

Smaller projects may use fewer layers. Avoid duplicate aliases, unused tokens, and component tokens that merely restate a shared semantic value. Name roles in the project's vocabulary and document exceptions where they matter.

## 2. Color roles and modes

Group colors by how the interface uses them: text, surface, border, action, focus, status, or data visualization. Choose names and palettes that suit the brand and content. A ramp can support flexibility, but equal perceptual steps or a constant hue are not universal requirements; evaluate the actual colors and use cases.

Test foreground/background pairs in the rendered product against the applicable WCAG criterion and conformance target. For WCAG 2.2 AA, normal text generally needs a 4.5:1 contrast ratio and large text 3:1; relevant non-text visual information has separate criteria. State, size, weight, and use matter. Do not assume a numbered ramp step is accessible without checking the pair.

For dark mode or multiple brands, map semantic roles to theme values and verify each theme. Do not blindly invert a light palette. Consider how surfaces, focus, status, disabled, and data colors retain meaning and sufficient contrast.

## 3. Spacing, type, shape, and elevation

A scale can make repeated spacing, typography, radii, and elevation decisions easier to maintain. Choose steps that fit the product's density and component set; do not force every property onto one scale. Tokens should be distinct enough to serve a purpose, while exceptions remain possible for precise layouts or platform conventions.

## 4. Use in code and design tools

Use the project's source of truth—CSS variables, a code package, Figma variables, native resources, or another established mechanism. Keep naming and export behavior consistent. Document who owns a token, when it is appropriate, and how themes or platforms map to it when that information affects implementation.

Prefer tokens where they improve consistency and future change. A deliberate one-off value may be clearer than creating an artificial token. Review raw values for drift when consistency is a real concern, not as a goal of eliminating every literal.

## Check

1. Does the token architecture fit the project's size and reuse needs?
2. Are names based on stable roles rather than accidental implementation details?
3. Are color pairs checked in their actual context and against the applicable criterion?
4. Do themes preserve readability and meaning rather than merely invert values?
5. Are shared values reused where helpful, with justified exceptions?
6. Does the design tool or code reflect the project's actual source of truth?
7. Are obsolete tokens and aliases handled according to the team's conventions?
