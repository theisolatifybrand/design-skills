---
name: isolatify-design
description: "Art-direct and build distinctive, high-craft websites and product UI that do not look AI-generated. Use when asked to design, redesign or build a landing page, marketing site, portfolio, product page, dashboard, app screen or brand surface — especially when the user says 'make it beautiful', 'not AI slop', 'awwwards-level', 'with a strong concept', 'give it taste', or names the Isolatify Design Skill. Asks the user three short rounds of questions first (hard gate), blends the other design skills installed on the machine, sets a Design Read with five dials, writes one concept and one device, builds to a canonical craft floor with exact numbers, then reviews every state, viewport and contrast pair before delivery. Design-first and stack-agnostic."
license: MIT
compatibility: "Any agent that reads SKILL.md (Claude Code, Codex, Cursor, Windsurf, Antigravity, Copilot, Gemini CLI, Muse and more). No runtime dependency."
metadata:
  version: "2.0.1"
  author: "Isolatify"
  homepage: "https://github.com/theisolatifybrand/design-skills"
---

# Isolatify Design

A website is not a layout. It is a decision, made visible.

Most AI sites fail because nothing was decided. The model reaches for the average of
everything it has seen: centred hero, three feature cards, gradient blob, emoji icons,
generic sans, "Elevate your workflow". That average is AI slop. It is not ugly. It is
*undecided*, and undecided is worse.

This skill replaces the average with a point of view, then holds that point of view
through type, colour, layout, states, motion and copy until the page feels inevitable.

**Read this file fully before you write any code. Then read the reference files the
workflow points to. Do not skip the questions.**

---

## 0. Ask first (hard gate)

**Your first message is the questions.** Not a plan. Not a brief. Not code.

Do not choose fonts, colours or a layout until you have asked the user about the
business, the assets, the references and the action — or they have said "just build it".

- Three rounds, four questions each, one message per round, a default on every question.
- Full script, branching, and the non-leading question rules: `references/discovery.md`.
- Then blend: find the other design skills installed on this machine, take one to three
  principles from each, and name them. Full method: `references/blend.md`.
- Only then write the Design Brief Card (section 5) and build.

A page built without asking is a guess. A guess is AI slop.

If the user says "just build it", build — and declare your assumptions in one line each.

---

## 1. The law

Twelve rules. They are not suggestions. If a rule must break, say which one and why, and
get it accepted before you build on it.

1. **One idea per page.** One concept, one hero device, one accent. If you cannot say the
   idea in one sentence, you do not have one yet.
2. **Decide, then defend.** Every visible choice traces back to the concept. A choice with
   no reason is a default, and defaults are the enemy.
3. **Restraint in count, commitment in magnitude.** One loud move; everything around it
   quiet and disciplined. Strip the copy — the bare structure must still say what the
   section is (the skeleton test).
4. **Type is the first material.** Choose the display face before the layout. Set it by cap
   height, not by guessing font sizes. Give it room to be huge, and never let it be Inter,
   Roboto, Arial or system-ui as the identity face.
5. **One accent, used sparingly.** ~5% of the surface. If everything is highlighted, nothing
   is.
6. **Contrast is composition.** Big next to small, dense next to empty, dark next to light.
   A page with one scale has no rhythm.
7. **Structure is information.** Numbering, dividers, eyebrows and labels must encode
   something true. Decorative eyebrows above every heading are one of the strongest AI tells.
8. **Motion means something.** One authored moment beats ten scroll reveals. Motion must
   complete the sentence "this movement tells the user that ___".
9. **Real material only.** Real type, real photography or a real 3D object, real copy. No
   lorem ipsum, no invented statistics, no emoji as icons, no CSS counterfeit product shots.
10. **The floor is not optional.** Contrast, keyboard access, 200% zoom, reduced motion,
    16px body text, 44px tap targets. Craft that ignores access is not craft. See
    `references/accessibility.md`.
11. **Every state is designed.** Empty, loading, error, partial, offline, long content, one
    item, and 404. The last 5% is the difference between a demo and a product. See
    `references/states.md`.
12. **Verify by looking.** A page is not done because the code compiles. Look at the render
    at shipping sizes, on a mid-range phone profile, and say what you could not check.

---

## 2. Mode decides the ceiling

Name the mode before you judge the work. The same page can be right at one mode and wrong
at another.

| Mode | The person is | Design job | Ceiling |
|---|---|---|---|
| **Persuade** | Deciding whether to act: landing, pricing, launch | Hierarchy, one promise, one action, proof next to the claim | *Convicted* |
| **Operate** | Completing a task: app, dashboard, tool | Scanability, states, density, consistency, speed | *Coherent* |
| **Read** | Understanding something: docs, article, guide | Measure, rhythm, navigation, quiet chrome | *Coherent* |
| **Experience** | Inside the work: portfolio, gallery, brand film | The artefact leads; chrome recedes; one authored moment | *Convicted* |

Chasing distinctiveness on a checkout or a tax form is a lapse. Stalling at competent on a
hero is also a lapse. Both are findings.

---

## 3. The Design Read and the five dials

Before any token, write a short block. It costs one message and prevents the generic
default.

```yaml
Design Read:
  artifact: landing | dashboard | prototype | slides | editorial | portfolio | store
  audience: <who, and what they already believe>
  visual-language: <a named family, never "modern / clean">
  mode: greenfield | extension | redesign-preserve | redesign-overhaul
  visual-variance: 1-10
  motion-intensity: 1-10
  information-density: 1-10
  asset-dependence: 1-10
  brand-fidelity: 1-10
```

Dial bands. Change a score only when it changes the plan; otherwise remove the score.

| Dial | 1–3 | 4–6 | 7–8 | 9–10 |
|---|---|---|---|---|
| **Variance** | Stable grid, symmetry | One or two asymmetric moves | Strong art direction, off-grid moments | Experimental |
| **Motion** | Static | Hover, focus, short entries | Sequenced reveals, restrained scroll | Cinematic, pinned, scrubbed |
| **Density** | One idea, pauses | Balanced marketing | Analytic | Cockpit |
| **Assets** | Art-directed from nothing | Mix | Asset-led | The asset *is* the page |
| **Fidelity** | New world | Loose match | Close match | Must look native to the system |

Presets: mainstream SaaS `6/5/4/6/5` · creative studio `8/7/3/8/4` · dev tool `6/5/5/6/6` ·
dashboard `4/3/8/3/7` · public sector `3/2/6/3/9` · editorial `7/5/4/7/5`.

Conflicts and how they resolve:

- High variance + high density → keep a stable navigation and grid spine, experiment in one
  layer only.
- High motion + high density → animate transitions and focus, nothing else.
- High assets + low fidelity → write the visual bible first.
- High assets + high fidelity → source the official assets. Generation extends, it never
  replaces the logo or the product.
- High fidelity + overhaul → name the surviving brand invariants before you change anything.

Accessibility always overrides every dial and every aesthetic score.

---

## 4. Workflow

Follow the order. Each step has a gate. Do not build before step 6.

| Step | Do | Gate |
|---|---|---|
| 0 | Ask: business, action, assets, audience, taste | Answers, or declared defaults |
| 0.5 | Blend the local design skills (`references/blend.md`) | 1–3 named principles per skill |
| 1 | Design Read + five dials + mode | Block written |
| 2 | Read the room: register, stakes, ceiling | One paragraph, no open questions |
| 3 | Write the concept sentence | One sentence, specific, falsifiable |
| 4 | Pick one direction | Named direction + why it fits |
| 5 | Build the system: craft floor, type, colour, layout, tokens | Tokens written down |
| 6 | Compose: sections, anchors, rhythm, one device | Wireframe in words, 4–7 sections |
| 7 | Design every state (`references/states.md`) | State matrix filled |
| 8 | Choreograph motion (`references/motion.md` or `isolatify-motion`) | Motion spec + reduced path |
| 9 | Build in order: tokens → type → layout → media → states → motion → responsive | Running page |
| 10 | QA gate (`references/qa.md`) and, for a real review, `isolatify-critique` | Every check passes or is named |

---

## 5. The Design Brief Card

Output this after step 4, before any code. It is short, it costs one message, and it lets
the user redirect you before you spend the build.

```
CONCEPT     <one sentence: what this is and what it feels like>
AUDIENCE    <who, and what they already believe>
MODE        <persuade | operate | read | experience>  ceiling: <rung>
READ        artifact / visual-language / variance / motion / density / assets / fidelity
ASSETS      <logo, photos, product shots, copy — or "none, I'll art-direct">
INSPIRATION <what they love, and the three qualities you take from it>
BLENDED     <skill> — <what you took> (or "none")
DIRECTION   <named direction> because <one reason>
DEVICE      <the one structural idea the page is built around>
TYPE        <display face> + <text face> — <why this pairing>
PALETTE     <stage> / <ink> / <accent> / <muted> — <why>
MOTION      <the one moment> — <what it proves>
STATES      <the states this surface actually has>
CUT         <what you are deliberately leaving out>
```

If the user gives no brand, invent one. A specific invented brand beats a generic
placeholder every time: a name, a product, an audience, one concrete detail that could only
be true of this brand. Never "Acme", "Nova", "Lumen", "Nimbus", "Apex", "Vertex", "Your
Brand", "Lorem", "Company Inc". Check that the name is not a famous company.

---

## 6. Read the room

Write one paragraph before anything else:

- **What is it?** Landing page, product page, portfolio, editorial, docs, store, app screen.
- **Who arrives?** Their design literacy, their mood, what they already know.
- **What is the one job?** Buy, book, believe, understand, apply. One job.
- **What register?** Calm, loud, precise, warm, clinical, playful, luxurious.
- **What stakes?** A checkout or a medical claim needs convention. A launch page needs
  conviction. Match the risk to the expression.
- **What is the ceiling?** Identity surfaces should reach *convicted*. Transactional
  surfaces should reach *coherent* and stop.

The register decides everything downstream. A private bank and a hot-sauce brand can both
be beautiful, and they must not look alike.

If the brief is vague ("make me something nice"), do not guess a style. Offer three named
directions from three different schools in `references/patterns.md` — information
architecture, editorial minimal, motion-led, brutalist, warm humanist, modern tool — each
with 3–4 signature cues, then pick one and say why.

---

## 7. The concept sentence

Format:

> **A [kind of site] for [audience] that feels like [physical thing or place], built
> around [one device].**

Examples of the *shape*, not the content:

- "A launch page for a small-batch hot sauce that feels like a sunlit kitchen at noon, built
  around one bottle pinned in the centre of the screen."
- "A product page for a precision instrument that feels like a lab bench, built around a
  single exploded diagram that assembles as you scroll."
- "A portfolio for a film editor that feels like a cutting room, built around a timeline
  that scrubs the page."

Test it: **specific** (could it describe a different brand?), **physical** (a place, object
or material the eye can hold), **one device**, **falsifiable** (someone could disagree).
Agreement is not a concept.

---

## 8. Pick a direction

Choose **one**. Do not blend two. Do not default to the same one every time — vary by brief
and say why.

| Direction | Feels like | Type logic | Colour logic | Motion logic | Never |
|---|---|---|---|---|---|
| **Editorial** | A printed magazine spread | One high-contrast serif display + neutral sans text | Paper stage, ink text, one saturated accent | Slow reveals, baseline shifts | Fake columns of lorem |
| **Industrial** | A machine shop, a spec sheet | Condensed grotesque + mono details | Concrete grey, safety accent | Mechanical, stepped, precise | Rusted textures as costume |
| **Botanical** | A greenhouse at dawn | Humanist serif + airy sans | Deep green stage, cream ink, clay accent | Growth, unfurl, breathe | Leaf clip-art |
| **Brutalist** | A photocopied poster | One heavy grotesque, huge, tight | Two colours, hard edges | Almost none; hard cuts | Chaos without a grid |
| **Cinematic** | A title sequence | Wide display + small caps text | Near-black stage, warm light, one hot accent | Long eases, parallax, focus pulls | Lens flares as filler |
| **Technical** | A blueprint | Grotesque + mono, tabular numerals | Blueprint blue, chalk ink, signal accent | Draw-on lines, counters | Fake dashboards |
| **Luxury** | A hotel lobby at night | Thin serif or wide sans, generous tracking | Deep neutral, warm metal, one jewel tone | Very slow, few, expensive | Gold gradients everywhere |
| **Playful** | A toy box | Rounded display + friendly sans | Bright stage, controlled clash | Springy, physical, short | Bounce on every element |

If the brief is genuinely ambiguous, choose the direction that makes the *product* legible
fastest, not the one that looks best in isolation.

---

## 9. Build the system

The numbers live in **`references/craft-floor.md`**. Read it before this step, use its exact
values, and treat it as the contract the page must keep. Deep notes:

- `references/typography.md` — pairing, cap-height maths, scale, tracking, loading, numerals.
- `references/colour.md` — OKLCH ramps, roles, tonal derivation, contrast, dark stages.
- `references/layout.md` — grid, grouping, composition, responsiveness, edge tension.

Minimum for the system block:

- **Type:** two families, 4–6 sizes from one ratio, cap-height display setting, unitless
  line-heights, measure capped.
- **Colour:** 4 named tokens (stage, ink, accent, muted) plus status only where rendered;
  every pair measured; one accent at ~5%.
- **Space:** one scale; every gap a step on it; inner gap smaller than outer gap.
- **Radius and depth:** two or three radii by role; one light source; an elevation ramp.
- **Tokens:** write them as CSS custom properties (or the project's system) before the first
  component. Components never hold raw hex.
- **Type as identity:** if you strip colour and imagery, the type must still carry the brand.

---

## 10. Compose

Plan 4–7 sections in words before building. For each: purpose, anchor, scale, density.

- **The first screen answers three questions in one second:** what is this, who is it for,
  why should I care. With type and one image, not a paragraph. Nothing of the next section
  peeks in.
- **One anchor per section.** A giant word, a pinned object, a full-bleed image, a number.
- **Break the grid once, deliberately.** One break, not five.
- **Edge tension.** Let type run close to the viewport edge, then give the next section air.
  Equal safe margins everywhere read as a template.
- **Full-bleed beats contained** for emotional sections; contained beats full-bleed for
  reading sections.
- **Density curve:** loud → quiet → loud. Never loud → loud → loud.
- **One primary action per view.** Never two competing CTAs above the fold.
- **One section per screen** on marketing pages; ~0.45–1.25 screens of content each, about a
  quarter screen between them.
- **Responsive is a re-composition, not a shrink.** Decide what mobile keeps: the anchor, the
  headline, the one action. Drop the rest without apology.
- **Section order** comes from the reader's questions, not from a template. Catalogue and
  orderings: `references/patterns.md`.

### The device catalogue

Pick one. It is the spine of the page.

1. **Pinned object** — a real 3D or photographic object stays fixed while sections scroll
   behind it. Best for a single hero product.
2. **Type as image** — one word at 40–60% of viewport height, cropped by the edge. Best for a
   launch or a manifesto.
3. **Scale jump** — tiny caption next to a monumental number or letter. Best for proof and
   editorial.
4. **Split scroll** — two columns move at different speeds and recombine. Best for
   before/after, product + detail.
5. **Mask reveal** — the image is revealed through type or a shape. Best for one strong
   photograph.
6. **Horizontal drift** — a row of cards or frames travels sideways as you scroll. Best for a
   collection.
7. **Colour flood** — one section flips the whole palette. Best for a state change, a second
   product, a chapter break.
8. **Live material** — real grain, refraction or light that responds to the pointer or scroll.
   Best for craft and material brands.
9. **Exploded diagram** — parts separate and reassemble on scroll. Best for technical
   products.
10. **Timeline scrub** — scroll drives a sequence like a film scrubber. Best for process,
    history, story.

A device is not decoration. It must carry the argument: the pinned bottle proves the product
is the hero; the exploded diagram proves the engineering.

---

## 11. States, motion, performance

- **States:** fill the matrix in `references/states.md` — every control, every data view.
  A state the code cannot reach is not a state; list it, do not invent it.
- **Motion:** one moment, scroll-linked beats timed, interruptible, with a reduced-motion
  path. Values in `references/motion.md`; the full method in `isolatify-motion`.
- **Performance:** `transform` and `opacity` only, reserved space for media, no layout
  thrash, 60fps on a mid-range phone. Method in `references/performance.md`.
- **Access:** keyboard path for every pointer path, visible focus, 200% zoom, reduced motion,
  real names. Method in `references/accessibility.md`.

---

## 12. Build, then QA

Build in this order: tokens → type → layout → media → states → motion → responsive.

Then run the gate in `references/qa.md`. At minimum:

- [ ] 1440×900, 768×1024 and 390×844 show every element. No overlap, no clipping.
- [ ] Both sides of every breakpoint checked (N and N−1), plus 320px and 200% zoom.
- [ ] Body text ≥ 16px on mobile; inputs 16px; tap targets ≥ 44px.
- [ ] Contrast measured on the rendered pairs, not the declared ones.
- [ ] Keyboard focus visible on every interactive element; Escape closes every layer.
- [ ] Reduced-motion path works and shows the final state.
- [ ] Empty, loading, error and long-content states exist where the code can reach them.
- [ ] Long strings (name, email, 1,000 rows, emoji, RTL, German) do not break the layout.
- [ ] No console errors, no failed requests, no layout shift after fonts load.
- [ ] Copy has no placeholder text, no invented metrics, no emoji icons, no hype words.
- [ ] One accent, one anchor per section, one device, one voice.
- [ ] The page still makes sense with images off.

If a check fails, fix the cause. Do not hide it, delay it or fade it in.

---

## 13. Hard fails

Any of these means the page is not finished.

- Hero headline + three feature cards + CTA band, assembled with no concept.
- Three equal cards with rounded icon tiles, or an icon/heading/text grid as page structure.
- An eyebrow or kicker above every heading; numbers 01/02/03 with no sequence.
- Glassmorphism, gradient blobs or noise used as *style* with no material reason.
- Gradient text. Purple-to-blue as the brand. Violet by default.
- Emoji or Unicode glyphs as icons. Icon sets with three stroke weights.
- Lorem ipsum, "Your Brand", "999%", "$0.00", fake testimonials, fake logos.
- Eight accents, or an accent on every element. Pure `#000` and `#fff` with no relationship.
- Uniform 12px radius on everything; shadows from three light sources.
- Scroll fade on every section; hover bounce on every card; a carousel that moves by itself.
- Centred everything, equal margins everywhere, no edge tension.
- A 3D object or animation that carries no meaning.
- Mobile as a shrunken desktop.
- A state that only exists in the happy path.

The full tell list, with the fix for each: `references/anti-slop.md`. Read it before you
ship, and again before you claim the page is clean.

---

## 14. Reference files

Read the ones the work needs. They are short and specific.

| File | Use for |
|---|---|
| `references/discovery.md` | The question script, non-leading questions, assets, JTBD, briefing artefacts |
| `references/blend.md` | Finding and blending the other design skills on the machine, and storing taste |
| `references/craft-floor.md` | **The canonical numbers.** Read before building and before reviewing |
| `references/typography.md` | Pairing, cap height, scale, tracking, numerals, loading |
| `references/colour.md` | OKLCH ramps, roles, tonal derivation, contrast, dark mode |
| `references/layout.md` | Grid, grouping, composition, breakpoints, overflow, long content |
| `references/patterns.md` | Page and section patterns, style recipes, palettes, type pairings |
| `references/states.md` | The state matrix, variants, stress tests, empty and error design |
| `references/accessibility.md` | WCAG 2.2 numbers, keyboard, focus, forms, announcements |
| `references/performance.md` | Frame budget, layout shift, worst-case data, media |
| `references/copy.md` | Headlines, voice, microcopy, line-break craft |
| `references/motion.md` | The motion floor and a pointer to the motion skill |
| `references/anti-slop.md` | The tell list and the fix for each |
| `references/qa.md` | The delivery gate, viewports, review formats, report |
| `references/case-helio.md` | A worked example: what made one page work, with numbers |

Companion skills in this pack:

- `isolatify-motion` — when motion is the main event, or the motion is not landing.
- `isolatify-3d-stage` — when a real object must be staged in the browser.
- `isolatify-critique` — to review a page against this standard before shipping.
- `isolatify-system` — when the work is a design system, tokens or components.
- `isolatify-copy` — when the words carry the page.

---

## 15. Output contract

When you deliver, report:

1. The concept sentence, the mode and the direction you chose.
2. The system: type pairing, palette tokens, spacing scale, motion tokens.
3. The device, and what it proves.
4. What you cut, and why.
5. What you checked, and what you could not check.

Do not open with "Done" or "It works". Say what you built, then what you verified.
