---
name: isolatify-motion
description: "Decide whether and how motion improves an interface, then specify, implement, review, or remove it. Use for transitions, feedback, scroll-linked scenes, sheets, drawers, hover, drag and gestures, reduced-motion support, or motion that feels wrong or performs poorly. Adapts timing and implementation to context, makes interaction resilient to interruption, and treats reduced-motion support as an important accessibility and user-preference consideration. Works with CSS, WAAPI, Motion, GSAP, or requestAnimationFrame."
license: MIT
compatibility: "Any agent that reads SKILL.md. No runtime dependency; works with CSS, WAAPI, Motion, GSAP or plain rAF."
metadata:
  version: "3.0.0"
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

## 0. Understand the interaction

Inspect the request, component, and project motion conventions first. Ask only when an unknown preference or constraint materially changes the result. A useful motion decision identifies the purpose (feedback, continuity, state, explanation, or delight), how often it occurs, what happens when interrupted, and whether the person prefers reduced motion. If the user delegates the decision, choose a restrained, context-appropriate option and proceed. Do not infer that a frequent interaction must be motionless; weigh latency, frequency, task urgency, and clarity.

---

## 1. The gate: seven steps before code

Use the seven questions to choose and verify motion. They are a reasoning aid, not a required approval ceremony; some changes need only a quick transition check.

| Step | Question | Fails when |
|---|---|---|
| 1. **Frequency** | How often, and how costly is waiting here? | Motion adds repeated friction without useful feedback |
| 2. **Purpose** | What relationship or state does it communicate? | No user-facing purpose can be explained |
| 3. **Tool** | CSS, WAAPI, a motion library, or a frame loop? | The tool is unnecessarily complex or mismatched |
| 4. **Properties** | What will trigger layout or paint? | The cost is unmeasured or exceeds the performance budget |
| 5. **Curve and duration** | Does the timing feel appropriate to the task? | The motion delays an urgent action or obscures state |
| 6. **Interruption and exit** | What if the user acts again mid-motion? | Input is blocked, state becomes stale, or motion restarts jarringly |
| 7. **Reduced motion** | What remains understandable when movement is limited? | Essential meaning or control is only available through motion |

### Step 1 — consider frequency and urgency

| Frequency | Examples | Motion consideration |
|---|---|---|
| **Frequent** | Repeated throughout a workday | Prioritize speed and predictability; brief feedback may still help |
| **Occasional** | Menus, dialogs, navigation, state changes | Use duration and distance that clarify the transition |
| **Rare** | First run, completion, story moments | More expressive motion may be justified if it remains usable |
| **Continuous** | Ambient loops, idle scenes | Avoid unnecessary distraction and resource use; provide pause/reduced-motion behavior where appropriate |

Frequency matters because small delays accumulate. Test whether a frequent interaction's motion improves feedback enough to justify its cost.

### Step 2 — name the purpose

Useful purposes include feedback, spatial continuity, state indication, explanation, and delight.

If no user-facing purpose can be explained, reconsider or remove the animation. Full decision guidance is in `references/gate.md`.

---

## 2. Motion quality principles

1. **Purposeful.** Motion communicates feedback, continuity, state, explanation, or a considered moment; decorative motion earns its cost.
2. **Contextual.** Frequency, urgency, input method, audience, and platform shape timing and distance.
3. **Responsive.** Motion should not make a task feel slower. Defaults are starting points, not limits.
4. **Interruptible.** Repeated input, reversal, and dismissal leave the interface in a valid state.
5. **Accessible.** Respect reduced-motion preferences and keep essential meaning and controls available without animation.
6. **Performant.** Prefer efficient properties and APIs; measure effects that may trigger layout, paint, or expensive GPU work.
7. **Coherent.** Related controls share a motion language while retaining appropriate differences.

---

## 3. Failure modes to check

These are questions for review, not banned techniques:

- Does `transition: all` animate unintended properties or make state changes hard to control?
- Does an entrance or press scale communicate the intended action without looking accidental?
- Does timing delay an urgent action or add friction to a repeated task?
- Does an anchored popover appear connected to its trigger?
- Can an animation be retargeted, reversed, or dismissed without a stale state or jarring restart?
- Does layout-affecting motion cause measurable jank in this interface?
- Is a frequently changing value causing unnecessary framework or DOM work?
- Is hover the only way to discover or operate an affordance on a touch device?
- Does nonessential movement have a suitable reduced-motion path?
- Is `will-change` solving a measured issue, or adding unnecessary layers?

Choose the smallest change that addresses an observed problem. Defaults and familiar techniques remain valid when they work for the intended interaction.

---

## 4. Simplify or refine

When motion causes a problem, identify the cause first. Removing it may be right if it adds no value, creates friction, obscures information, or serves no purpose. Otherwise, consider adjusting distance, duration, easing, origin, property, sequencing, or interruption behavior. Asymmetric timing can help but is not a rule. Profile if performance is the concern; do not add visual polish before the interaction works.

When removing motion, preserve the underlying state change and check for code that depends on animation or transition events, delayed unmounts, focus callbacks, or animation classes. Keep behavior correct when animations are disabled.

---

## 5. Workflow

| Step | Do | Check |
|---|---|---|
| 0 | Inspect the interaction and identify purpose and constraints | Consequential unknowns are noted |
| 1 | Evaluate motion at a depth appropriate to the change | Purpose and trade-off are clear |
| 2 | For significant choreography, specify elements, sequence, and duration | The spec matches the interaction's complexity |
| 3 | Reuse or define tokens where they help consistency | Values are tested in context |
| 4 | Choose an implementation suited to state changes, input, and control needs | It remains responsive and interruptible where needed |
| 5 | Provide a reduced-motion path for relevant movement | Essential meaning and controls remain available |
| 6 | Test relevant interruption, rendering, and device behavior | State what was or was not verified |
| 7 | Report what moves, what does not, and important limitations | No unobserved performance claims |

---

## 6. A motion spec

For significant motion work, a short spec can align intent and implementation. A small state transition may need only a sentence.

```
MOMENT    <the one transition the page is remembered by>
PROVES    <the relationship it shows, in one sentence>
DRIVER    scroll | pointer | time | state change
TOKENS    <ease-out 200ms> / <spring duration 0.5 bounce 0.2> / ...
QUIET     <what deliberately does not move>
```

If the purpose is unclear or everything moves, reconsider the motion and simplify if needed.

For a single component, state the timeline instead: cast, order, and total duration. The
format and the rules are in `references/choreography.md`.

---

## 7. Common patterns

Common patterns can shorten exploration, but their implementation depends on the context. These are examples, not fixed specifications:

| Pattern | Possible treatment | Considerations |
|---|---|---|
| **Popover or menu** | A small entrance connected to the trigger | Keep focus, dismissal, and spatial origin clear |
| **Modal** | A modest entrance and coordinated backdrop | Do not delay urgent use or trap focus incorrectly |
| **Sheet** | A directional transition, with drag only if useful | Preserve a non-drag close path and native scrolling |
| **Reveal** | A mask, clip, or simple opacity change | Use only when it helps pacing or comprehension |
| **Crossfade** | Opacity between related states | Avoid blank flashes and unnecessary blur |
| **Shared element** | A shared object appears to move between contexts | Use when the relationship helps orientation |
| **Morph** | Size and position interpolate between related forms | Keep intermediate states legible and interruptible |
| **Number change** | A brief transition or no animation | Preserve accuracy and avoid distracting data movement |
| **Destructive action** | A deliberate hold or a clear confirmation pattern | Match the protection to risk; do not use a hold as decoration |
| **Attention cue** | A limited, stoppable movement | Avoid continuous distraction and provide a reduced-motion path |
| **Scroll-linked story** | A reversible mapping from scroll to visual state | Preserve native scroll and test fast movement and reversal |
| **Pointer response** | A subtle movement or no response | Do not interfere with text, touch, keyboard, or motor access |

Use these patterns as starting points. For an unfamiliar or complex interaction, name and specify the approach before implementing it.

---

## 8. React and Next.js implementation

Use Motion for React when the project or user selects it; do not add a motion library by
habit. The current package is `motion`, with React APIs imported from `motion/react`:

```bash
npm install motion
```

```jsx
"use client";

import { motion, useReducedMotion } from "motion/react";

export function ActiveMarker({ active }) {
  const reduceMotion = useReducedMotion();
  return active ? (
    <motion.span
      layoutId="active-marker"
      transition={reduceMotion
        ? { duration: 0 }
        : { type: "spring", stiffness: 420, damping: 34 }}
      aria-hidden="true"
    />
  ) : null;
}
```

In the Next.js App Router, route files are Server Components by default. Keep the page and
static content on the server; put hooks, browser APIs, interactive state, and client-side
animation in the smallest component that needs them, marked with `"use client"`. A shared
layout can render that client navigation beside server-rendered route content. Use
`motion/react-client` only when the effect needs no client-only hooks or event state and the
installed Motion version documents that server component API. Check the official
[Motion installation guide](https://motion.dev/docs/react-installation) for version-specific
setup rather than relying on older `framer-motion` import examples.

Motion is optional. First define the state transition and its accessible end state, then
choose CSS, the Web Animations API, Motion, or another project-supported mechanism. Tabs must
keep their selected state, focus, and panel relationship valid if animation is interrupted or
reduced. Do not use animation completion as the source of truth for route or application
state.

## 9. Reference files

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

## 10. Output contract

For substantial work, report the motion's purpose and key implementation decisions, relevant interruption and reduced-motion checks, and performance evidence or limitations. Keep the handoff proportional; never claim an unobserved frame rate.
