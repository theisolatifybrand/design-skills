---
name: isolatify-design
description: "Art-direct and build distinctive, high-craft websites that do not look AI-generated. Use when asked to design or build a landing page, marketing site, portfolio, product page, brand site or single-page experience — especially when the user says 'make it beautiful', 'not AI slop', 'awwwards-level', 'with a strong concept', or names the Isolatify Design Skill. Interviews the user first with a short question script (business, assets, references, colour, type, scope), blends the other design skills installed on the machine, then forces one concept, one device, a real type system, a disciplined palette, choreographed motion and a QA gate before delivery. Design-first and stack-agnostic."
license: MIT
compatibility: "Any agent that reads SKILL.md (Claude Code, Claude, OpenCode, Google Antigravity). No runtime dependency."
metadata:
  version: "1.0.0"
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
through type, colour, composition, motion and copy until the page feels inevitable.

**Read this file fully before you write any code. Then read the reference files the
workflow points to. Do not skip the brief.**

---

## 0. Ask first (hard gate)

**Your first message is the questions.** Not a plan. Not a brief. Not code.

Do not choose fonts, colours or a layout until you have asked the user about the
business, the assets, the references and the action — or they have said "just build it".

- Three rounds, four questions each, one message per round, a default on every question.
- Full script, question menu and branching: `references/discovery.md`.
- Then blend: find the other design skills installed on this machine, take one to three
  principles from each, and name them. Full method: `references/blend.md`.
- Only then write the Design Brief Card and build.

A page built without asking is a guess. A guess is AI slop.

---

## 1. The law

Ten rules. They are not suggestions. If a rule must break, say which one and why.

1. **One idea per page.** One concept, one hero device, one accent. If you cannot say
   the idea in one sentence, you do not have one yet.
2. **Decide, then defend.** Every visible choice traces back to the concept. A choice
   with no reason is a default, and defaults are the enemy.
3. **One strong edge.** Pick a single alignment line (left rail, right rail, optical
   centre) and let the page hang from it. Do not centre everything.
4. **Type is the first material.** Choose the display face before the layout. Set it by
   cap height, not by font-size guesswork. Give it room to be huge.
5. **One accent, used sparingly.** One accent colour, on roughly 5% of the surface.
   If everything is highlighted, nothing is.
6. **Contrast is composition.** Big next to small, dense next to empty, dark next to
   light. A page with one scale has no rhythm.
7. **Motion means something.** One choreographed moment beats ten scroll reveals.
   Motion must show a relationship, not decorate a div.
8. **Real material only.** Real type, real photography or a real 3D object, real copy.
   No placeholder text, no invented statistics, no emoji as icons.
9. **The floor is not optional.** Contrast, keyboard access, reduced motion, 15px+
   body text, 44px tap targets. Craft that ignores access is not craft.
10. **Finish the edges.** Hover, focus, empty, loading, error, 404, mobile, long words,
    slow network. The last 5% is the difference between a demo and a site.

---

## 2. Workflow

Follow the steps in order. Each step has a gate. Do not build before step 4.

| Step | Do | Gate |
|---|---|---|
| 0 | Talk to them: business, assets, references, action | Answers, or declared defaults |
| 0.5 | Blend the local design skills | 1–3 principles per skill, named |
| 1 | Read the room: audience, job, register, stakes | One paragraph, no questions left |
| 2 | Write the concept sentence | One sentence, specific, falsifiable |
| 3 | Pick one direction from the table | Named direction + why it fits |
| 4 | Build the system: type, colour, space, radius, motion | Tokens written down |
| 5 | Compose the page: sections, anchors, rhythm | Wireframe in words, 4–7 sections |
| 6 | Choreograph motion: one moment, then restraint | Motion spec, reduced-motion path |
| 7 | Build, then run the QA gate | Every check passes or is named |

Output the **Design Brief Card** (below) after step 3, before any code. It is short,
it costs one message, and it lets the user redirect you before you spend the build.

### Design Brief Card

```
CONCEPT     <one sentence: what this is and what it feels like>
AUDIENCE    <who, and what they already believe>
ASSETS      <logo, photos, product shots, copy — or "none, I'll art-direct">
INSPIRATION <what they love, and the three qualities you take from it>
BLENDED     <skill> — <what you took> (or "none")
DIRECTION   <named direction> because <one reason>
DEVICE    <the one structural idea the page is built around>
TYPE        <display face> + <text face> — <why this pairing>
PALETTE     <stage> / <ink> / <accent> / <muted> — <why>
MOTION      <the one moment> — <what it proves>
CUT         <what you are deliberately leaving out>
```

If the user gives no brand, invent one. A specific invented brand beats a generic
placeholder every time: a name, a product, an audience, one concrete detail that could
only be true of this brand. Never "Acme", "Nova", "Your Brand", "Lorem", "Company Inc".

**Talk first.** Run the discovery conversation in `references/discovery.md`: two rounds
of at most four questions, then build. Ask about the business, the assets they already
have, what they love and hate, and the one action. Every question carries a default, so
the user answers only what they care about. Never block on a perfect answer.

---

## 3. Steps 0–1 — Talk, then read the room

### First, talk to them

Ask before you design. The answers are the material.

- **Round one:** business or invented? what action? what assets? who is it for?
- **Round two:** what do you love? what do you hate? three words for the feel? any colour?
- **Round three:** any typeface? what must stay? one page or a site? any constraint?
- **Then:** a five-line summary and one "anything wrong with that?" before you build.

Your first message looks like this:

> Before I design this, four quick things.
> 1. Do you already have a business, or are we inventing one?
> 2. What should the page make someone do?
> 3. What do you have to show me — logo, photos, a current site?
> 4. Who is it for?
> If you're not sure, I'll invent a brand and show you the name first.

Full script, question menu, branching and an example: `references/discovery.md`.

Rules: three rounds maximum, four questions each, one message per round, a default on
every question, no jargon. If the user says "just build it", build and declare your
assumptions. If they send a reference, take three qualities from it — never the layout.

### Then read the room

Write one paragraph before anything else:

- **What is it?** Landing page, product page, portfolio, editorial, docs, store.
- **Who arrives?** Their design literacy, their mood, what they already know.
- **What is the one job?** Buy, book, believe, understand, apply. One job.
- **What register?** Calm, loud, precise, warm, clinical, playful, luxurious.
- **What stakes?** A checkout or a medical claim needs convention. A launch page
  needs conviction. Match the risk to the expression.
- **What is the ceiling?** Identity surfaces (hero, launch, portfolio) should reach
  *convicted*. Transactional surfaces should reach *coherent* and stop.

The register decides everything downstream. A private bank and a hot-sauce brand can
both be beautiful, and they must not look alike.

---

## 4. Step 2 — The concept sentence

Format:

> **A [kind of site] for [audience] that feels like [physical thing or place], built
> around [one device].**

Examples of the *shape*, not the content:

- "A launch page for a small-batch hot sauce that feels like a sunlit kitchen at noon,
  built around one bottle pinned in the centre of the screen."
- "A product page for a precision instrument that feels like a lab bench, built around
  a single exploded diagram that assembles as you scroll."
- "A portfolio for a film editor that feels like a cutting room, built around a
  timeline that scrubs the page."

Test the sentence:

- **Specific?** Could it describe a different brand? Then it is too generic.
- **Physical?** A place, object or material gives the eye something to hold.
- **One device?** If it needs three devices, you have three pages.
- **Falsifiable?** Someone could disagree with it. Good. Agreement is not a concept.

Write the sentence down. Every later decision is measured against it.

---

## 5. Step 3 — Pick a direction

Choose **one** direction. Do not blend two. Do not default to the same one every time —
vary by brief, and say why you chose it.

| Direction | Feels like | Type logic | Colour logic | Motion logic | Never |
|---|---|---|---|---|---|
| **Editorial** | A printed magazine spread | One high-contrast serif display + neutral sans text | Paper stage, ink text, one saturated accent | Slow reveals, baseline shifts | Fake columns of lorem |
| **Industrial** | A machine shop, a spec sheet | Condensed grotesque + mono details | Concrete grey, safety accent | Mechanical, stepped, precise | Rusted textures as costume |
| **Botanical** | A greenhouse at dawn | Humanist serif + airy sans | Deep green stage, cream ink, clay accent | Growth, unfurl, breathe | Leaf clip-art |
| **Brutalist** | A photocopied poster | One heavy grotesque, huge, tight | Two colours, hard edges | Almost none; hard cuts | Chaos without a grid |
| **Cinematic** | A title sequence | Wide display + small caps text | Near-black stage, warm light, one hot accent | Long eases, parallax, focus pulls | Lens flares as filler |
| **Technical** | A blueprint | Grotesque + mono, tabular numerals | Blueprint blue, chalk ink, signal accent | Draw-on lines, counters | Fake dashboards |
| **Luxury** | A hotel lobby at night | Thin serif or wide sans, generous tracking | Deep neutral, warm metal, one jewel tone | Very slow, few, expensive | Gold gradients everywhere |
| **Playful** | A toy box | Rounded display + friendly sans | Bright stage, clashing-but-controlled pair | Springy, physical, short | Bounce on every element |

If the brief is genuinely ambiguous, choose the direction that makes the *product*
legible fastest, not the one that looks best in isolation.

---

## 6. Step 4 — Build the system

Write these down before composing. They are the contract the page must keep.

### Type

- **Two families, maximum.** One display with a point of view, one text face that
  disappears. A third face is allowed only for numerals or code.
- **Set display type by cap height.** Measure the cap ratio once
  (`measureText('H').actualBoundingBoxAscent / fontSize`), then
  `font-size = capHeight / capRatio`. This is how you get a 34px cap or a 480px cap
  exactly, instead of guessing 40px and 520px.
- **Five sizes, maximum.** Display, headline, subhead, body, caption. If you need a
  sixth, you need a different hierarchy, not another size.
- **Body 16–19px, measure 45–75 characters, line-height 1.45–1.65.** Long-form 1.6–1.75.
- **Tracking by size.** Display: −0.02 to −0.04em. Body: 0. Caption/uppercase: +0.06 to
  +0.14em. Never track body text out.
- **Optical alignment beats mathematical.** Pull quotes, bullets and round glyphs hang
  slightly outside the text box so the *ink* lines up.
- **Numerals:** tabular for tables and counters, proportional for prose.

### Colour

- **Four tokens:** stage (background), ink (primary text), accent (one), muted
  (secondary text, dividers). Add a fifth only for a semantic state.
- **No pure black, no pure white.** `#14120b` reads richer than `#000000`; `#eeede8`
  reads warmer than `#ffffff`.
- **One accent, ~5% of surface.** Accent is for the thing you want clicked or seen
  first. If two things compete, one of them is wrong.
- **Contrast:** body ≥ 4.5:1, large display ≥ 3:1, UI borders ≥ 3:1. Check the actual
  hex pairs, not the vibe.
- **Dark stages need light type with lower weight**, not bolder type. Light text on
  dark optically gains weight.
- **Material colour is not brand colour.** A 3D object, photo or product can carry its
  own colour; the interface stays disciplined around it.

### Space

- **One spacing scale**, 4 or 8 based: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128, 192.
  Every gap is a step on it. No 37px.
- **Space before borders.** Separate with air first, a line second, a box last.
- **Section rhythm:** alternate dense and open. A page of equal sections is a list.
- **Radius system:** pick two radii (e.g. 2px and 999px) and use them by role. Uniform
  12px on everything is a tell.

### Depth

- **One light source.** All shadows fall the same way. Tinted shadows, not grey.
- **Elevation is a ramp**, not a random value per card.
- **Overlap is depth.** Type over image, object over type, card over rule. Overlap
  creates the sense that the page has layers, which is most of "expensive".

---

## 7. Step 5 — Compose

Plan 4–7 sections in words before building. For each: purpose, anchor, scale, density.

- **The first screen must answer three questions in one second:** what is this, who is
  it for, why should I care. Do it with type and one image, not a paragraph.
- **One anchor per section.** A giant word, a pinned object, a full-bleed image, a
  number. The eye needs one place to land.
- **Break the grid once, deliberately.** A headline that crosses the column, an image
  that bleeds off the edge, a caption in the margin. One break, not five.
- **Edge tension.** Let type run close to the viewport edge, then give the next section
  air. Safe margins everywhere read as a template.
- **Full-bleed beats contained** for emotional sections; contained beats full-bleed for
  reading sections.
- **Density curve:** loud → quiet → loud. Never loud → loud → loud.
- **Responsive is a re-composition, not a shrink.** Decide what the mobile page keeps:
  the anchor, the headline, the one action. Drop the rest without apology.

### The device catalogue

Pick one. It is the spine of the page.

1. **Pinned object** — a real 3D or photographic object stays fixed while sections
   scroll behind it. Best for a single hero product.
2. **Type as image** — one word at 40–60% of viewport height, cropped by the edge.
   Best for a launch or a manifesto.
3. **Scale jump** — tiny caption next to a monumental number or letter. Best for
   proof, stats, editorial.
4. **Split scroll** — two columns move at different speeds and recombine. Best for
   before/after, product + detail.
5. **Mask reveal** — the image is revealed through type or a shape. Best for a single
   strong photograph.
6. **Horizontal drift** — a row of cards or frames travels sideways as you scroll.
   Best for a collection.
7. **Colour flood** — one section flips the whole palette. Best for a state change,
   a second product, a chapter break.
8. **Live material** — a real texture, grain, refraction or light that responds to the
   pointer or scroll. Best for craft and material brands.
9. **Exploded diagram** — parts separate and reassemble on scroll. Best for technical
   products.
10. **Timeline scrub** — scroll drives a sequence like a film scrubber. Best for
    process, history, story.

A device is not decoration. It must carry the argument: the pinned bottle proves the
product is the hero; the exploded diagram proves the engineering.

---

## 8. Step 6 — Choreograph motion

- **One moment.** Choose the single transition the page is remembered by. Everything
  else is quiet.
- **Scroll-linked beats time-based.** Motion tied to scroll position is reversible and
  feels physical. Timed autoplay is for a single hero loop, not the whole page.
- **Easing tokens:** enter `cubic-bezier(.16,1,.3,1)`, exit `cubic-bezier(.7,0,.84,0)`,
  in-out `cubic-bezier(.65,0,.35,1)`. Durations: 120ms micro, 240ms UI, 480ms section,
  900ms+ cinematic.
- **Never animate everything.** If every section fades up, the page has no hierarchy of
  attention. Reveal the anchor, not the wrapper.
- **Motion must survive interruption.** Reversing scroll must reverse the state, not
  snap it.
- **Reduced motion is a first-class path:** no autoplay, no idle float, no parallax;
  keep the content and the pose that carries meaning.
- **Performance is part of the craft.** Transform and opacity only. No layout thrash.
  Target 60fps on a laptop and a mid-range phone.

---

## 9. Step 7 — Build, then QA

Build in this order: tokens → type → layout → imagery → motion → states → responsive.

Then run the gate in `references/qa.md`. At minimum:

- [ ] 1440×900, 768×1024 and 390×844 all show every element, no overlap, no clipping.
- [ ] Body text ≥ 15px on mobile, tap targets ≥ 44px.
- [ ] Contrast checked on real pairs.
- [ ] Keyboard focus visible on every interactive element.
- [ ] Reduced motion path works.
- [ ] No console errors, no failed requests, no layout shift after fonts load.
- [ ] Copy has no placeholder text, no invented metrics, no emoji icons.
- [ ] One accent, one anchor per section, one device.
- [ ] The page still makes sense with images off.

If a check fails, fix the cause. Do not hide it.

---

## 10. Hard fails

Any of these means the page is not finished. Fix before delivery.

- Hero headline + three feature cards + CTA band, assembled with no concept.
- Glassmorphism, gradient blobs or noise used as *style* with no material reason.
- Purple-to-blue gradient as the brand.
- Emoji as icons. Icon sets with three different stroke weights.
- Lorem ipsum, "Your Brand", "999%", "$0.00", fake testimonials, fake logos.
- Eight accent colours, or an accent used on every element.
- Pure `#000` and pure `#fff` with no relationship to the palette.
- Uniform 12px radius on everything, shadows from three light sources.
- Scroll reveal on every section, hover bounce on every card.
- Centred everything, equal margins everywhere, no edge tension.
- A 3D object or animation that does not carry meaning.
- Mobile as a shrunken desktop.

---

## 11. Reference files

Read the ones the work needs. They are short and specific.

| File | Use for |
|---|---|
| `references/discovery.md` | The question script, question menu, branching, reading assets |
| `references/blend.md` | Finding and blending the other design skills on the machine |
| `references/typography.md` | Cap-height maths, pairing, scale, tracking, loading |
| `references/colour.md` | Palette construction, contrast, dark stages, material colour |
| `references/composition.md` | Grids, anchors, rhythm, overlap, responsive re-composition |
| `references/motion.md` | Choreography, easing, scroll linkage, reduced motion |
| `references/three-d.md` | Pinned 3D product staging, camera maths, glass, performance |
| `references/copy.md` | Headlines, voice, microcopy, line-break craft |
| `references/anti-slop.md` | The full tell list, with the fix for each |
| `references/qa.md` | The delivery gate, viewports, accessibility, performance |
| `references/case-helio.md` | A worked example: what made one page work, with numbers |

Companion skills in this pack:

- `isolatify-motion` — when motion is the main event.
- `isolatify-3d-stage` — when a real object must be staged in the browser.
- `isolatify-critique` — to review a page against this standard before shipping.

---

## 12. Output contract

When you deliver, report:

1. The concept sentence and the direction you chose.
2. The system: type pairing, palette tokens, spacing scale, motion tokens.
3. The device, and what it proves.
4. What you cut, and why.
5. What you checked, and what you could not check.

Do not open with "Done" or "It works". Say what you built, then what you verified.
