---
name: isolatify-motion
description: "Decide, specify and build motion for interfaces and websites so it feels physical and intentional instead of decorative. Use when a page needs scroll-linked animation, a pinned section, a page or tab transition, a sheet, drawer, toast or modal, hover feedback, gestures and drag, or when the user says the site feels static, cheap, 'like a template', 'make it feel alive', 'the animation feels wrong', or asks to review or remove animations. Starts with a seven-step gate that can end in no animation at all, gives exact easing, duration, spring and gesture values, makes every animation interruptible, and always ships a reduced-motion path. Works with CSS, WAAPI, Motion, GSAP or plain rAF."
license: MIT
compatibility: "Any agent that reads SKILL.md. No runtime dependency; works with CSS, WAAPI, Motion, GSAP or plain rAF."
metadata:
  version: "2.0.1"
  author: "Isolatify"
  homepage: "https://github.com/theisolatifybrand/design-skills"
---

# Isolatify Motion

Motion is a relationship made visible. If you cannot say what relationship a movement
shows, it is decoration, and decoration is what makes a site feel generated.

Most bad motion is not badly drawn. It is motion that should not exist: a fade on every
section, a 400ms expand on a menu opened twenty times an hour, an animation that blocks the
click it was meant to confirm. This skill starts by deciding **whether** to animate. A
well-argued "no motion here" is a correct output.

**Read the gate before you write any transition.**

---

## 0. Ask first

When the request is ambiguous about feel, ask three questions in one message, then work:

1. **What is the one moment?** The transition the page should be remembered by.
2. **What should it prove?** The relationship it shows.
3. **Anything to avoid?** Motion sickness, old phones, no WebGL, a brand that must stay still.

Defaults: one scroll-linked moment, reversible, with a reduced-motion path, everything else
under 200ms. If the user says "you decide", pick the moment that carries the product and say
why. If the user asks for motion on a keyboard-driven action, do not build it — explain the
frequency problem and offer the alternative.

---

## 1. The gate: seven steps before code

Every animation passes all seven. Steps 1 and 2 can end the work with zero lines of code,
and that is a success, not a failure.

| Step | Question | Fails when |
|---|---|---|
| 1. **Frequency** | How often will a person see this? | 100+ times a day or keyboard-triggered |
| 2. **Purpose** | Which one word names it? | Only "it looks cool" |
| 3. **Tool** | CSS transition, WAAPI, spring, scroll-linked rAF? | A keyframe on something a gesture can touch |
| 4. **Properties** | Transform and opacity only? | Height, width, top, left, margin, padding |
| 5. **Curve and duration** | Which named token, and why that duration? | `ease-in`, or UI over 300ms with no reason |
| 6. **Interruption and exit** | What happens if the user does it again mid-flight? | It restarts, or ignores the click |
| 7. **Reduced motion** | What is the static end state? | Nothing stays visible |

### Step 1 — frequency decides life or death

| Seen | Times | Motion budget |
|---|---|---|
| **Constant** | 100+ a day, or keyboard-triggered | **None, ever.** Raycast has none. |
| **Frequent** | Tens a day | Near-imperceptible: colour or opacity, ≤150ms |
| **Occasional** | Modals, drawers, toasts, menus | Standard motion: 150–300ms |
| **Rare** | First run, empty state, success, a launch page | The delight budget. This is where the one moment lives |

Frequency is the first question, not the last. A beautiful 400ms menu on a tool used all day
is worse than no motion at all.

### Step 2 — name the purpose in one word

Allowed words: **feedback** · **spatial consistency** · **state indication** · **preventing a
jarring change** · **explanation** · **delight** (rare tier only).

If the honest answer is "delight" on a frequent element, stop. If there is no word at all,
delete the animation. Full decision procedure and the review tables: `references/gate.md`.

---

## 2. Ten non-negotiable standards

1. **Justified.** Every animation has a named purpose from the list above.
2. **Frequency-appropriate.** The budget matches how often it is seen.
3. **Responsive easing.** Custom ease-out on deliberate motion; never `ease-in` on UI.
4. **Sub-300ms UI.** Modals, drawers, sheets and toasts are the documented exceptions.
5. **Physical correctness.** Popovers grow from their trigger, elements leave the way they
   came, press feedback lands on pointer-down.
6. **Interruptible.** State changes on the click. The animation shows state; it never decides
   it. Reversal starts from the current value, never from zero.
7. **GPU-only properties.** `transform` and `opacity`. Nothing that triggers layout.
8. **Accessible.** A reduced-motion path, and hover styling behind `@media (hover: hover)`.
9. **Asymmetric.** Enters and exits are allowed to differ; exits are usually faster and
   simpler.
10. **Cohesive.** Motion matches the product's personality, and sub-animations of one
    component share one timing family.

---

## 3. The never table

| Never | Because | Do instead |
|---|---|---|
| `transition: all` | Animates properties you did not consider | Name every property |
| Entry from `scale(0)` | Nothing appears from nothing | `scale(0.9–0.97)` + `opacity: 0` |
| `scale(0.95)` press | Reads as a mistake, not a press | `0.96–0.97` over 150ms |
| `ease-in` on UI | Delays the moment being watched | `--ease-out` |
| Built-in `ease-out` on deliberate motion | Too weak to read as authored | A named cubic-bezier |
| Animation on a keyboard action | It costs time on the fastest path | None |
| 100+/day action animated | Compounds into friction | None |
| UI over 300ms with no reason | Feels slow, not considered | 150–250ms |
| `transform-origin: center` on an anchored popover | Breaks the spatial link | Origin from the trigger |
| Keyframes on toasts, toggles, drawers | Restart from zero mid-flight | Transition or spring |
| Animating width, height, margin, padding, top, left | Layout thrash, dropped frames | `scale`, `translate`, `clip-path` |
| A CSS variable on a parent driving a child transform | Degrades as content grows | Animate the child, or use a motion value |
| Missing `prefers-reduced-motion` | Excludes people by design | A reduced path, final state visible |
| Ungated `:hover` | Touch devices latch the hover | `@media (hover: hover)` |
| Everything entering at once | No hierarchy of attention | One entrance per container |
| `will-change` on everything | Memory, layer explosion | Last resort, one property, one element |

---

## 4. Delete first

Remedial order. Take the first line that fixes it; stop there.

1. **Delete** the animation. Keyboard action, 100+/day, functional data, or no nameable
   purpose.
2. **Reduce** to a colour or opacity change ≤150ms.
3. **Fix the easing.** Named ease-out, never `ease-in`.
4. **Fix the origin and the physics.** Trigger origin, direction-aware exit, press on
   pointer-down.
5. **Make it interruptible.** Transition or spring, retarget from the current value.
6. **Move it to the GPU.** `transform` and `opacity` only.
7. **Make the timing asymmetric.** Faster exit, slower enter.
8. **Polish.** Blur bridge, stagger, `@starting-style`, spring.
9. **Check access and cohesion.** Reduced motion, hover gating, one timing family.

Removal has hazards: an orphaned `opacity: 0` start state, code waiting on
`onAnimationEnd`/`transitionend`/`setTimeout`, an unmount delayed by `AnimatePresence`, a
`layout` prop hiding a layout jump, focus moved inside an animation callback, a test waiting
on an animation class. Remove the motion, keep the state change.

---

## 5. Workflow

| Step | Do | Gate |
|---|---|---|
| 0 | Ask: the one moment, what it proves, what to avoid | Answers or declared defaults |
| 1 | Run the gate on every candidate animation | A row per element, purpose or delete |
| 2 | Write the timeline contract (`references/choreography.md`) | Cast, beats, total duration |
| 3 | Pick tokens from `references/tokens.md` | Named curve and duration, no approximations |
| 4 | Implement: transitions for state, rAF for scroll, springs for gestures | Interruptible by construction |
| 5 | Build the reduced-motion path | Final state, controls still live |
| 6 | Test interruption and frame rate (`references/gate.md`, `references/performance.md`) | No restart, 60fps target |
| 7 | Report: what moves, what does not, what you could not check | Honest feel-check note |

---

## 6. The motion spec

Write this before code. Five lines, no more.

```
MOMENT    <the one transition the page is remembered by>
PROVES    <the relationship it shows, in one sentence>
DRIVER    scroll | pointer | time | state change
TOKENS    <ease-out 200ms> / <spring duration 0.5 bounce 0.2> / ...
QUIET     <what deliberately does not move>
```

If `PROVES` is empty, cut the motion. If `QUIET` is empty, you have animated too much.

For a single component, state the timeline instead: cast, order, and total duration. The
format and the rules are in `references/choreography.md`.

---

## 7. Common patterns

Recognise the pattern before inventing a recipe. Each row is a spec, not a suggestion.

| Pattern | Spec | Use for |
|---|---|---|
| **Pop in** | `scale(0.97)` + `opacity: 0` → 1, origin at the trigger, 200ms `--ease-out` | Popover, menu, tooltip |
| **Modal** | `scale(0.96)` centred, 250ms, backdrop fades with it | Dialogs, confirms |
| **Sheet** | `translateY(100%)` → 0, `--ease-drawer` 500ms, drag to dismiss | Mobile panels |
| **Reveal** | `clip-path: inset(0 0 100% 0)` → `inset(0)`, 600ms | One section, once |
| **Crossfade** | Opacity + `blur(2px)` bridge, 150–200ms | Two states of one element |
| **Shared element** | The same object moves between contexts; nothing else travels | List to detail |
| **Morph** | Size and position interpolate, `--ease-in-out` | Icon to panel, chip to field |
| **Number ticker** | Tabular numerals, 300ms, no bounce | Counters, prices, stats |
| **Hold to confirm** | 2s `linear` fill while pressed, 200ms snap-back on release | Destructive action |
| **Attention** | One loop: first run ~2.5s, repeat ~6s, stops on interaction | A single new affordance |
| **Scroll scrub** | Pose is a pure function of scroll progress, reversible | Assembly, process, story |
| **Magnetic** | One control, small range, pointer-driven | One CTA, never text |

If the work needs a pattern that is not here, name it and write its spec before building it.
Naming is part of the craft: it lets the user ask for the right thing next time.

---

## 8. Reference files

| File | Use for |
|---|---|
| `references/gate.md` | The seven-step gate, the decision procedure, review and interruption failure tables |
| `references/tokens.md` | Every number: easing, durations per component, springs, scales, distances, stagger, blur |
| `references/choreography.md` | Cast, one entrance per container, sequencing, carry, exits, total budget |
| `references/gestures.md` | Drag, swipe, sheets, velocity, momentum projection, rubber-band, hit areas |
| `references/performance.md` | Property tiers, diagnostic order, WAAPI vs CSS vs JS, layout-shift and data harnesses |

Companion skills: `isolatify-design` for the page and the craft floor, `isolatify-critique`
for the review pass, `isolatify-3d-stage` when a real object moves in the browser.

---

## 9. Output contract

Report in this order:

1. **The gate result.** One line per candidate: kept with its purpose, or deleted with the
   reason.
2. **The spec.** Curves, durations, springs, and the total sequence budget.
3. **Interruption.** What you tested, and what happened.
4. **Reduced motion.** What the static state is, and that controls stay live.
5. **Budget.** What you measured, and what you could not measure. Say plainly when a feel
   judgement needs a real device — never claim a frame rate you did not observe.
