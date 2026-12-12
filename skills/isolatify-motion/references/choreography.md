# Choreography

Choreography is subtraction. One container gets one entrance, everything else is either
already there or deliberately quiet. The failure mode is not a bad curve; it is five things
moving at once with no order.

## Cast the elements

Before timing anything, give every moving element a role.

| Role | Job | Example |
|---|---|---|
| **Lead** | The one thing the eye must follow | The hero headline, the product, the sheet |
| **Support** | Confirms the lead without competing | The subhead, the meta line, the button |
| **Decoration** | Adds material or depth, never information | Grain, an accent line, a background shift |
| **Static** | Does not move at all, and holds the frame | Chrome, navigation, captions, body copy |

Rules:

- Exactly one Lead per container. Two leads means nothing is primary.
- If everything is Support, there is no Lead: promote one element or delete the motion.
- Static is a role, not an omission. Say which elements are deliberately still.

## One entrance per container

Never animate a parent in **and** stagger its children. Pick one:

- The parent enters as one object; children are already in place.
- The container is static; the children stagger in.
- The container is static and only the Lead enters.

Cut moving parts before you tune them. Run the survivors in parallel rather than in sequence,
unless order carries meaning.

## Ordering

| Relationship | Use when | Behaviour |
|---|---|---|
| **Together** | Elements are one idea | Same start, same duration |
| **Overlap** | Elements are related but distinct | Start 30–80ms apart, same family |
| **Sequence** | Order carries information, like steps or a story | Start after the previous ends |
| **Carry** | Children cannot be animated directly | Animate the parent; children ride along |

Sequence only when order means something. For a list that is not a sequence, overlap.

## Stagger

- Product UI: 30–80ms between items, total sequence ≤300ms.
- Beyond the first five items, share the last delay. Do not let a 40-row list take 3 seconds.
- Marketing or hero: 100–150ms steps over 0.5–0.6s entrances.
- Stagger only infrequent entrances. Never stagger a list the user interacts with constantly.
- Direction should match the layout: reading order in a list, centre-out for a symmetric
  cluster.

## The timeline contract

Write this for any sequence longer than one element. It is the spec the code must match.

```
SEQUENCE   <name>
LEAD       <element>, <property>, <from → to>, <curve>, <duration>, <delay>
SUPPORT    <element>, <property>, <from → to>, <curve>, <duration>, <delay>
STATIC     <elements that do not move>
TOTAL      <last delay + last duration>  (≤300ms product UI, ≤600ms marketing entrance)
EXIT       <what leaves, in what order, and how much faster than the enter>
REDUCED    <the static state>
```

If `TOTAL` is over budget, remove a beat. Do not shorten every duration until nothing reads.

## Exits

- Exits are usually shorter and simpler than enters. An exit as long or as far as its enter
  makes the interface feel reluctant.
- Direction-aware: an element leaves along the axis it entered on.
- Exiting content must leave the layout immediately, so siblings close the gap while it fades.
  In Motion, `AnimatePresence mode="popLayout"`; otherwise take it out of flow at its current
  rect with `position: absolute`.
- `mode="wait"` only when two rich states would visibly overlap and neither can be layered.
- A closed overlay must not keep catching pointers while it fades: `pointer-events: none`.
- Nothing that decides state may wait on `onAnimationEnd`, `transitionend` or a timeout.

## Recipes

**Crossfade between two states.** Add `filter: blur(2px)` and `opacity: .7` to the outgoing
content so the two states read as one transformation, not two. Keep animated blur under 20px;
2–5px is enough.

**Clip-path reveal.** Animate `inset(t r b l)`: `inset(0 0 100% 0)` → `inset(0 0 0 0)` over
600ms, or 1000ms through WAAPI. It suits scroll reveals, a hold-to-confirm fill, a before/after
slider, and a tab colour move (duplicate the tab list, clip the active copy, animate the clip).

**Own-height travel.** `translateY(100%)` moves an element by its own height. Prefer it to a
hardcoded pixel value that breaks when the content changes.

**Entry without a mounted flag.** `@starting-style` handles CSS-only entries for toasts and
popovers. Where it is unavailable, use a `data-mounted` attribute toggled after mount. Base UI
exposes `data-starting-style` and `data-ending-style` for the same job.

**Reveal on scroll.** Reveal the anchor, not the wrapper. One reveal per page section at most,
and never a fade-up on every section.

**Resize crossfade.** Clamp the duration to the size of the change:
`clamp(0.15s, Δheight / 500, 0.27s)` — minimum 0.15s, maximum 0.27s. A big change needs more
time than a small one, but never more than 270ms.

**Checkbox draw.** Square draws over 0.6s, the check draws over 0.4s starting at 0.5s — 100ms
before the square finishes — both with `forwards` fill.

**Attention loop.** If something must draw attention once, first run after ~2.5s, repeat delay
~6s, and stop the loop on interaction. Under reduced motion, show the final state and never
loop.

## Check

1. Every moving element has a role, and there is exactly one Lead per container.
2. No container animates in while its children stagger.
3. The ordering choice (together, overlap, sequence, carry) is stated, and sequence is used
   only where order means something.
4. Stagger gaps are 30–80ms in product UI and the total is ≤300ms.
5. Items beyond the fifth share the last delay.
6. The timeline contract is written for any multi-element sequence.
7. Exits are shorter or simpler than enters, and direction-aware.
8. Exiting content leaves the layout immediately.
9. No state or correctness depends on an animation event.
10. The reduced-motion state is written down and shows the final composition.
