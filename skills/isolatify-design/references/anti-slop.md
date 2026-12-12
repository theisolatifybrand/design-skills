# Anti-slop

This file decides what makes work read as generated, and what to do about it. It is a
diagnosis and a repair guide, not a score sheet. Use it twice: before the build, to avoid the
defaults, and before delivery, as a read-back over the finished page.

Slop is not ugliness. It is the average of everything, assembled with no decisions in it.
Every tell below is a decision someone did not make.

---

## 1. Palette and typography tells

| Tell | Why it reads as generated | Fix |
|---|---|---|
| Cream ground `#F4F1EA` + high-contrast serif + terracotta `#D97757` | The exact "tasteful AI" cluster. It is a default, not a choice, and the terracotta is a model's own accent | Derive the palette from the subject's material. If cream stays, change the accent's hue and the serif's temperament |
| Near-black ground + one acid-green or vermilion accent | The developer-tool default of the same period. Legitimate for some briefs, but picked by reflex | Keep only if the product is a developer tool. Otherwise ground the palette in the product's own material |
| Broadsheet: hairline rules, zero radius, dense columns | A style applied to a subject that has nothing to do with print | Use print logic only where the subject is editorial. Keep the columns, lose the costume |
| The SaaS card kit: identical rounded cards, one radius, one soft `rgba(0,0,0,.1)` shadow, gradient washes | Sets a hierarchy-free page: every item weighs the same | Put one item first. Vary the topology. One radius per role, shadows from one light source |
| ALL-CAPS eyebrow above every heading | Template chrome. It says nothing the heading does not | Delete the eyebrow. Let the heading carry the section. Keep a label only where it encodes a real fact (date, category, place) |
| Meta joined by middle dots ("A · B · C") | A generated signature that survives review because it looks tidy | One real fact, in prose, or nothing |
| "WORD — fragment" labels with a spaced em dash | The same signature in another costume | Write the sentence |
| Tinted near-black `#0B0B0B`/`#111` instead of black, with no reason | Picked to look designed | Choose the ground from the material. State it in the brief |
| Monospace for small data labels as a "technical" costume | Signals engineering without being engineering | Use mono where numbers align or code appears |
| "→" appended to every link and button | Decoration standing in for an affordance | Keep the arrow only where direction is the meaning |
| Inter (or system-ui, Arial, Roboto) as the identity face | The default of the default. It erases the brand | Source and self-host a display face. Inter may be the body, never the voice |
| Eight type sizes between 14 and 32px | No scale, no hierarchy | 4–6 sizes from one ratio; weight and colour carry the rest |
| Low-contrast grey "elegant" text | Reads as taste, fails the law | The lightest grey that still clears 4.5:1 |
| Gradient text; glass or blur as decoration | Picked because it was available | Weight or size for emphasis. Blur only for genuine layering |
| Pure `#000` and `#fff` with no relationship | Shouting, not design | Near-black and off-white, derived from one hue |
| Emoji or Unicode glyphs as icons | Faster to type than to design | One icon library, one stroke weight, or no icon |
| Over-radiused everything (`12px` on all sizes) | Uniform softness, no hierarchy | Radius by role; `inner = outer − padding` |

---

## 2. Layout tells

| Tell | Why it reads as generated | Fix |
|---|---|---|
| Centred hero, two pill buttons, stock gradient | The most-generated screen on the internet | Commit to one composition with one primary action and real material |
| Three equal cards with rounded icon tiles | The default feature section | One item leads; vary the topology (list, table, split, full-bleed) |
| Icon + heading + text grid as the page structure | A card grid standing in for an argument | The one-thing rule: cut to the decision that matters |
| Bento grid with filler cells | Shape without content | Only build a bento when the items genuinely differ in weight |
| The same section template repeated (eyebrow, claim, lede, 3 cards) | One shape for every question | Shape each section from the question it answers |
| Zigzag: three or more consecutive left/right splits | Alternation used as rhythm | Break the pattern; use one split, then a full-bleed, then a table |
| Cardification: every paragraph in a rounded card | Containers instead of hierarchy | Space and type first, boxes last |
| Equal margins everywhere, identical section widths | No edge tension, no rhythm | One strong edge; alternate full-bleed and contained |
| Hero-metric strip (big number, small label, three stats) | The default proof shape | Put each figure in the sentence it proves |
| Section numbers 01/02/03 with no sequence | Structure as decoration | Numbers only where order is information |
| A 24-link footer, a filler FAQ, a logo wall of fake brands | Template residue and invented proof | 4–8 real links; real questions; real names or nothing |
| Every section exactly one screen tall, or every card exactly as long as its neighbour | Perfect evenness is a machine signature | Let content set height; let one card be shorter |

---

## 3. Copy tells

The words are where a page is most obviously generated. Models pick the phrasing that fits
the most pages, so every specific must come from the brief.

**Ban words.** Each one stands in for a fact. Replace it with the fact: delve, tapestry,
testament, realm, embark, beacon, multifaceted, paradigm, myriad, plethora, meticulous,
intricate, interplay, garner, boasts, elevate, unlock, unleash, empower, harness,
supercharge, seamless, effortless, cutting-edge, revolutionary, transformative, holistic,
next-level, world-class, best-in-class, game-changer, state-of-the-art, robust, powerful,
bespoke, synergy, leverage, reimagine, nestled, unparalleled.

**Stock lines.** "In today's fast-paced world" · "Unlock the power of" · "The future of X is
here" · "Say goodbye to" · "Whether you're A or B" · "Join thousands of" · "Trusted by teams
worldwide" · "Imagine a world where" · "Ready to transform your X?" · "X made simple" · "at
your fingertips" · "in just a few clicks" · "It's not just a X, it's a Y" · "one-stop shop".

**Residue — the strongest single tell.** "Certainly!", "I hope this helps", `[Company Name]`,
lorem ipsum, `{{tokens}}` visible on the rendered page, markdown `##` or `**` rendered as
text, a `[NEED]` left in, a stale copyright year.

**Second-generation tells — these survive a normal review.**

| Tell | Example | Fix |
|---|---|---|
| Invented specifics | "Batch No. 047", "6:12 a.m., from the window of Room 9", "38% fewer re-runs" | The brief's facts only, or a plainer line |
| Virtue words about the page itself | "honest", "calm", "quiet", "genuinely", "thoughtfully", "carefully" | A page never calls itself honest. Show it |
| The default cast | Priya, Daniel, Amara Okafor, Marcus, Dana, Nina, Maya, Theo, Isla · Fieldnote, Kestrel, Halcyon, Brightloop, Acme, Northwind, Lumen, Nimbus, Apex, Zenith, Vertex | Coin a name that could only belong to this brand, then check it is not a real company |
| Polished testimonials | Three quotes, each a small story with a number and a punchline | Word-for-word quotes from the brief, or none |
| The origin template | "In [year], [two first names] found an old hardware store…" | The real story, or no story |
| A strip of three or four figures under the hero | "3× faster · 10,000+ teams · 98% satisfied" | One figure where it earns its place |
| Two-fragment headings, number-pair headings | "Harvest. Kept." / "Four projects, four very different problems" | Write one sentence with a subject and a verb |
| Contrast frames | "Freshness isn't a slogan here", "rather than", "instead of", "without the" | State what it is. Negation is not a claim |
| The dry closer, the moral closer | A neat ironic last line per section | End on the fact |
| Process talk | "This section shows…" | Delete. The reader does not need the tour |
| Response-time promises, "since [year]" twice | "We reply within two working days" on every page | Once, if true |
| Microcopy left unwritten | A hand-tuned hero above a stock form error | Write the errors, the empty states and the confirmations too |

**The over-correction table — rules breeding new habits.**

| Over-corrected rule | The new bad habit | Fix |
|---|---|---|
| No em dashes | Comma splices | Colons, brackets, semicolons |
| No "not X but Y" | "rather than / instead of / without the" everywhere | One construction per page at most |
| No hype | Calm vocabulary that still says nothing | A fact instead of any adjective |
| Be specific | Invented numbers | Use the brief, or a plainer claim |
| Vary sentence length | A drumbeat of fragments | Full sentences; let one line be short |
| End strong | A moral on every paragraph | Stop when the fact is delivered |
| Add personality | A joke in every section | One humour budget, spent in microcopy |
| Avoid threes | Everything in pairs, mechanically | Three things when there are three things |

Not tells: perfect grammar, plain "is" and "has", one transition word, the client's own
title case, one deliberate refrain, a superlative the brief can prove, a list of three when
there are three things, the client's own words.

---

## 4. Motion tells

| Tell | Why it reads as generated | Fix |
|---|---|---|
| Fade-up on every section | Motion as wallpaper; no hierarchy of attention | One authored moment; reveal the anchor, not the wrapper |
| Identical duration and easing everywhere | One token applied without thought | Duration by distance and role; one timing family per component |
| Parallax on text | Movement that harms reading | Parallax images only, and never on body copy |
| Autoplay carousel, timed tabs, tilt on hover | Movement the user did not ask for | Static grid, or manual control with a pause |
| Scroll-jacking | Steals the one gesture the user trusts | Never. Map scroll, do not intercept it |
| A splash intro that blocks content | The build showing off before the product does | No intro, or under 600ms and skippable |
| Hover bounce on every card | The AI hover | One hover behaviour, 120ms, transform and opacity only |
| Motion with no reduced-motion path | Ignores a stated preference | Final state, no autoplay, no parallax, no idle loop |
| Anything moving longer than 5s with no pause | Traps attention | A pause control, or stop it |

---

## 5. Code smells that become design smells

| Smell | What it does to the page |
|---|---|
| `rounded-2xl` on everything | Uniform softness, no hierarchy |
| `shadow-lg` on every card | Three light sources, no ramp |
| `bg-gradient-to-r from-indigo-500` | Brand by default |
| `text-gray-500` for all secondary text | Flat hierarchy |
| `max-w-7xl mx-auto` for every section | No edge tension |
| `grid grid-cols-3 gap-6` as the only layout | Template rhythm |
| `transition-all` | Motion on layout properties you did not intend |
| `hover:scale-105` on cards | The AI hover |
| Raw hex where a token exists | The system cannot be changed in one place |
| Placeholder images from a random service | Wrong material, wrong colour, wrong crop |

---

## 6. The refuse list

Short imperatives. These are not earnable back by a brief; they are the floor.

- Do not open with a centred hero and two pill buttons.
- Do not build the page out of three equal cards.
- Do not put an eyebrow above every heading.
- Do not number sections without a sequence.
- Do not use gradient text.
- Do not use emoji or Unicode glyphs as icons.
- Do not ship lorem ipsum, "Your Brand", `{{tokens}}` or a `[NEED]`.
- Do not invent a statistic, a quote, a customer, a logo or an award.
- Do not invent specifics to sound concrete.
- Do not make violet, indigo or purple the default palette.
- Do not use pure `#000`/`#fff` without a reason.
- Do not use two theme mechanisms in one project.
- Do not animate on a keyboard action, or on anything used 100+ times a day.
- Do not use `ease-in` on UI, `scale(0)` on entry, or `transition: all`.
- Do not let an animation decide state; state changes on the click.
- Do not hide a layout shift with a fade or a delay.
- Do not use `overflow-x: hidden` on the root to hide a layout bug.
- Do not remove focus outlines without a replacement that clears 3:1.
- Do not ship a happy path only.
- Do not let mobile be a shrunken desktop.
- Do not use a carousel that moves by itself.
- Do not use the same section template for every question.
- Do not write a page that calls itself honest, calm, or crafted.
- Do not polish a discarded direction. Replace it.

---

## 7. How to report a tell honestly

- **Never guess AI authorship.** You can name a pattern and its effect. You cannot know who
  or what made the file.
- **Never give a numeric slop score.** A number invites argument and hides the reason. Name
  the finding, the location and the fix.
- **Cite the location.** `path:line`, the component, the rendered state or the exact copy.
  "Somewhere on the page" is not a finding.
- **Judge a technique in context.** A gradient, a serif, one glass layer or a single typeface
  can all be deliberate and right. Flag the *stack* of decorations performing one job, not
  the technique alone.
- **Classify the finding.** Quality defect (craft, access, performance) or slop pattern
  (decision not made). The fix differs: one is corrected, the other is decided.
- **Apply the removal test.** Name the element, state its job, remove it mentally. If
  meaning, state and hierarchy survive and the page gets clearer, delete it. If not, make the
  smallest correction inside the existing system. Never answer a defect with a new effect.
- **Audit only.** Do not redesign during an audit. Report, then fix on request.

---

## 8. Check

1. Read back the first screen: is the idea visible in one second without the copy?
2. Scan for the five AI clusters: cream and serif and terracotta, acid on near-black,
   broadsheet, the SaaS card kit, template chrome.
3. Count accents, type sizes, radii and shadow styles. If a count is high, a decision is
   missing.
4. Read every heading and button aloud. Any hype word, any stock line, any dead metaphor?
5. Search the copy for invented specifics, virtue words, the default cast.
6. Check the motion list: one moment, one hover behaviour, one reduced-motion path.
7. Run the refuse list in section 6. Any hit is a block.
8. Confirm no decorative stack performs one decorative job.
9. Confirm every finding in your own review has a location and a fix.
10. Re-read the page after the fixes; a fix for one tell often creates another.
