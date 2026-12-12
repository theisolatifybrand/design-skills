# The craft floor

One canonical number per concern, merged from every skill this pack studied. Use these
numbers in the build and in the review. Do not approximate them. When a value is a
judgement call, the table says **heuristic** — report it only where it breaks the
project's own system, never as a personal preference.

Every other reference file in this pack points here instead of repeating a value. If two
files disagree, this file wins.

## How to grade a finding

| Grade | Meaning | Behaviour |
|---|---|---|
| **law** | Accessibility and physics. Never broken. | Block the delivery. |
| **strong** | Craft. Broken only with a stated reason that the user accepted. | Fix, or name the reason. |
| **heuristic** | Taste. Depends on the project's own system. | Report only against a stated system, and say so. |

## Space

| Concern | Value | Grade |
|---|---|---|
| Spacing scale | `4 8 12 16 24 32 48 64 96 128` — one scale, 8 base, 4 for fine work | strong |
| Off-scale gap (37px, 15px) | A defect. Snap to the scale. | strong |
| Grouping | Inner gap ≈ 8px, outer gap ≈ 32px. Between-group ≥ 2× within-group. | strong |
| Heading proximity | A heading sits closer to its text than to the block above it. | strong |
| Space before borders | Air first, tint second, border or shadow last. | strong |
| Borderless control clearance | 24px between the visible glyphs of text or icon buttons; 12px between bordered or filled controls | strong |
| Section padding | 48–96px desktop, 24–48px mobile. Same value per side. | heuristic |
| Section rhythm | Alternate dense and open passages. Uniform density is a list, not a page. | strong |
| Density consistency | One surface holds one density. A region 3× denser than its neighbours needs a reason. | strong |

## Type

| Concern | Value | Grade |
|---|---|---|
| Families | 2 maximum (display + text). A third only for code or numerals. | strong |
| Body size | 16–19px web. 16px is the absolute floor. 14px only for dense product UI. | strong |
| Weight below 18px | 400 or heavier. 100–300 only at 28px+ and contrast-checked. | exact |
| Sizes in a system | 4–6, from one ratio (1.2–1.25). Collapse 17px next to 16px. | strong |
| Hierarchy | Title ÷ body ≥ 2.5×. Hero 4–6×. Size + weight + colour, not size alone. | strong |
| Line-height | Unitless. Display 1.05–1.15, heading 1.2–1.3, body 1.5–1.65, long-form 1.6–1.75. | exact |
| Measure | 45–75 characters (~65 ideal), always capped. Never over 80ch. | strong |
| Tracking | Display −0.01 to −0.04em, body 0, uppercase labels +0.05 to +0.14em. | strong |
| Truncation | `-webkit-line-clamp` needs `-webkit-box`; truncated text needs a way back to the full value. | exact |
| Dashes | A range takes an en dash (`2024–2026`, `10–20`); a compound word takes a hyphen. Never a spaced hyphen as a dash. | strong |
| Numerals | `tabular-nums` for tables, counters, prices, timers. Proportional in prose. | exact |
| Display ceiling | 6rem on a normal page, up to 40–60% of viewport height only for a type-as-image device | heuristic |
| Mobile input text | Inputs render at 16px or Safari zooms the page. | exact |
| Cap-height setting | Set display size by cap height: `font-size = capHeight / capRatio`, where `capRatio = measureText('H').actualBoundingBoxAscent / fontSize`. | strong |

## Colour

| Concern | Value | Grade |
|---|---|---|
| Palette size | ≤ 4 named values on a page; 8–10 shades per hue in a system. | strong |
| Roles | stage/surface, ink/text, accent, muted, plus status only where rendered. | strong |
| Solid accent fill | Sits on the 600 step (or Radix 9). White on a 500 hue usually fails 4.5:1. | exact |
| Pure black and white | Not used as a pair with no relationship. Use near-black `oklch(0.20 …)` and off-white `oklch(0.98 …)`. | strong |
| Ramp construction | Constant OKLCH hue, finer steps at the light end (0.04–0.05 L), 0.07–0.10 mid, no neighbours under 0.03 L. | strong |
| Accent balance | ~60% neutral / 30% secondary / 10% accent. One accent, on ~5% of pixels. | strong |
| Contrast, text | 4.5:1 body, 7:1 AAA. Large text (24px, or 18.67px bold) 3:1. | **law** |
| Contrast, non-text | UI borders, icons, focus rings, chart lines 3:1. | **law** |
| APCA reference | Lc 75 body, 60 labels, 45 large text, 30 icons and UI, 15 dividers. | heuristic |
| One meaning per colour | Red is error **or** sale, never both. Status hues stay ≥ 15° from the accent. | strong |
| Dark mode | Swap roles, do not reverse the light ramp. Lower accent chroma, widen the dark end, re-measure every pair. One switching mechanism. | strong |
| Colour as sole cue | Never. Add an icon, label or underline. | **law** |

## Depth, shape, alignment

| Concern | Value | Grade |
|---|---|---|
| Light source | One. Shadows fall from above: positive Y, near-zero X, Y ≈ 2× X. | **law** |
| Shadow values | Layered 3–5, each roughly doubling offset and blur, opacity falling. Tinted to the background hue, not pure black. | strong |
| Shadow vs border | Shadow for elevation, border for structure. A light ring `0 0 0 1px oklch(0 0 0/0.06)` plus a 1px transparent border keeps forced-colors working. | strong |
| Elevation ramp | 3–6 steps, tokenised. Random per-card shadows are a tell. | strong |
| Tonal elevation | On surfaces that must stay flat, raise the surface one step instead of adding a shadow. Shadow only over busy imagery. | strong |
| Radius | Two or three radii by role: 4–8 control, 12–16 card, 20–28 panel, 9999 pill. Never one radius on everything. | strong |
| Nested radius | `inner = outer − padding`. Past 24px padding, treat the layers as separate surfaces. | strong |
| Alignment | One shared edge, usually left. Centred only for a hero or a pull-quote. | strong |
| Optical nudges | 1–2px is allowed and expected (play triangle, round glyphs, icon-side padding). | strong |
| Grid break | One deliberate break per page. Five breaks is chaos. | heuristic |

## Motion (floor only — full detail in `isolatify-motion`)

| Concern | Value | Grade |
|---|---|---|
| Duration | UI under 300ms; tooltip 125ms, popover 200ms, modal 250ms, toast 400ms, drawer 500ms. | strong |
| Easing | `--ease-out: cubic-bezier(0.23,1,0.32,1)` default. Never `ease-in` on UI. | strong |
| Press | Scale 0.96–0.97 over 150ms, `:not(:disabled)` only. | exact |
| Entry | Never from `scale(0)`. Start 0.9–0.97 with opacity 0, or 0.98 for a modal. | strong |
| Origin | Popovers scale from their trigger. Modals stay centred. | strong |
| One moment | One authored moment per page. Identical section fades are a tell. | strong |
| Interruption | State changes on the click; the animation never decides state. Reversal retargets from the current value. | **law** |
| Reduced motion | Final state, no autoplay, no parallax, no idle loop. Opacity fades may stay. | **law** |

## Interaction, states, layout

| Concern | Value | Grade |
|---|---|---|
| Touch target | 44×44px (WCAG 2.5.5 AAA). WCAG 2.5.8 floor is 24×24 with a 24px-circle spacing test; aim 44 anyway. | **law** |
| Focus ring | Visible on `:focus-visible`, 2px + 2px offset, ≥ 3:1 against every adjacent colour. Never `outline: none` without a replacement. | **law** |
| States per control | default, hover (`@media (hover: hover)` only), focus-visible, active, disabled, loading, error, success, selected, read-only. | strong |
| States per data view | loading, empty, error, one item, long set, partial, stale refetching. | strong |
| Section height | One section per screen on marketing pages; 0.45–1.25 screens of content, ~a quarter screen between sections. | heuristic |
| Content width | 840–1040px cap on large screens. Endless-width text lines are unreadable. | strong |
| Breakpoints | From content, not devices. Test 320, 390, 768, 1024, 1440, 1920, plus both sides of every breakpoint (N and N−1). | strong |
| Viewport units | `100dvh`, not `100vh`. `100%`, not `100vw`. | exact |
| Overflow | No horizontal scroll at 320px or at 200% zoom. No `overflow-x: hidden` on the root as a fix. | **law** |

## Performance and copy floors

| Concern | Value | Grade |
|---|---|---|
| Frame budget | 16.7ms at 60Hz, 8ms at 120Hz. Animate `transform` and `opacity` only. | strong |
| Layout shift | Reserve space before load (dimensions, font metrics with `size-adjust`, fixed-width numerals). Never hide or delay content to mask a shift. | strong |
| Presentational limits | 3–5 WebGL contexts maximum, animated blur under 20px, one marquee. | strong |
| Real content | No lorem ipsum, no `{{tokens}}`, no "Your Brand", no invented metrics, no placeholder testimonials. Mark assumed facts as assumed. | **law** |
| One name per thing | The button says "Publish", the toast says "Published". Synonyms for one object are a finding. | strong |
| Banned vocabulary | See `anti-slop.md`. Hype adjectives stand in for a fact — use the fact. | strong |

## The check order

When a page fails, fix in this order. It is cheaper first, and foundations must not be
hidden by polish.

1. **Delete.** The cheapest fix. If removing it loses nothing, it was decoration.
2. **Platform.** Native element, native behaviour, browser default before a custom one.
3. **Reuse.** An existing token, component or pattern before a new one.
4. **Correct the value.** Snap it to the scale, the role, the law.
5. **Add.** A token, a wrapper, an ARIA attribute — last, and named as an addition.

An "after" that adds a wrapper where a deletion would do is itself a finding.
