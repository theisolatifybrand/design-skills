# Anti-slop

AI slop is not ugly. It is *undecided*. It is the average of a million pages, assembled
without a point of view. This file is the tell list. If you see one, fix it before you
ship.

## The tells

### Structure

| Tell | Why it reads as generated | Fix |
|---|---|---|
| Hero + 3 feature cards + CTA band | The default template of the internet | Replace with one device and 4–7 uneven sections |
| Every section the same width and height | No rhythm | Vary full-bleed, contained, split |
| Centred everything | No edge, no tension | Pick one strong edge |
| A "trusted by" logo row with fake logos | Invented proof | Use real names or cut it |
| A pricing table with three tiers by reflex | Category default | Only if the product is priced in tiers |
| A FAQ accordion at the bottom | Filler | Cut unless the questions are real |
| A footer with 24 links | Template residue | 4–8 real links |

### Type

| Tell | Fix |
|---|---|
| One neutral sans at 16/24 with a 48px hero | Display face, cap-height scale, 120px+ hero |
| Five sizes between 14 and 32px | Scale ratio with a real jump |
| Letter-spacing on body text | Remove |
| Centred paragraphs over two lines | Left-align, set a measure |
| Uppercase body copy | Sentence case |
| Fake small caps | Real small caps or none |
| Text over a busy photo with no scrim | Add a scrim, plate or blur |

### Colour

| Tell | Fix |
|---|---|
| Indigo-to-violet gradient | Material-derived palette |
| Pastel blobs behind a screenshot | Remove; use one real image |
| Eight accents, one per icon | One accent, 5% of surface |
| Pure `#000` and `#fff` | Warm/cool near-black and off-white |
| Grey-on-grey that fails 4.5:1 | Check the pair, raise contrast |
| Accent on every interactive element | Accent only on the primary action |
| Glassmorphism as style | Use it only for real layering, or remove |

### Motion

| Tell | Fix |
|---|---|
| Fade-up on every section | One moment, quiet elsewhere |
| Hover bounce on every card | One hover behaviour, 120ms |
| A 2s intro that blocks content | No intro, or ≤ 600ms and skippable |
| Parallax on text | Parallax images only |
| Autoplay carousel | Static grid or manual control |
| Motion with no reduced-motion path | Add the path |

### Content

| Tell | Fix |
|---|---|
| Lorem ipsum | Write real copy |
| "Your Brand", "Acme", "Nova" | Invent a specific brand |
| "Elevate your workflow" | Concrete claim or process fact |
| "99.9% uptime", "10× faster" with no source | Remove or attribute |
| Emoji as icons | One icon set, one stroke weight |
| Stock photos of people pointing at laptops | Product, place, material, or nothing |
| Fake testimonials | Real quotes or none |

### Code smells that become design smells

| Smell | What it does to the page |
|---|---|
| `rounded-2xl` on everything | Uniform softness, no hierarchy |
| `shadow-lg` on every card | No light source |
| `bg-gradient-to-r from-indigo-500` | Brand by default |
| `text-gray-500` for all secondary text | Flat hierarchy |
| `max-w-7xl mx-auto` for every section | No edge tension |
| `grid grid-cols-3 gap-6` as the only layout | Template rhythm |
| `transition-all` | Unintended motion on layout properties |
| `hover:scale-105` on cards | The AI hover |
| Placeholder images from a random service | Wrong material, wrong colour |

## The slop score

Score the page 0–10 on each. Anything below 7 is a fix.

1. **Concept** — can you state the idea in one sentence?
2. **Device** — is there one structural idea, used consistently?
3. **Type** — is there a display face with real scale contrast?
4. **Colour** — one accent, disciplined, material-derived?
5. **Composition** — one strong edge, varied rhythm, deliberate overlap?
6. **Motion** — one moment, reversible, reduced-motion path?
7. **Copy** — specific, no filler, no invented proof?
8. **Finish** — hover, focus, empty, error, mobile, long words?
9. **Access** — contrast, keyboard, tap targets, semantics?
10. **Restraint** — what did you cut?

A page that scores 7+ on all ten is not automatically great, but it is not slop.

## The one-question test

Show the page to someone for one second, then hide it. Ask: *what is it, and what is it
for?* If they cannot answer, the first screen failed. Fix the first screen before
anything else.
