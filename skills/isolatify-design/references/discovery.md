# Discovery

This file decides what you ask before you design, and how you turn the answers into
material. The questions are the design work: they turn a vague request into a company, an
audience, a fact, a colour and a reason. Talk like a designer in a first meeting — curious,
short, warm. Not a form.

## 1. The hard gate

**Do not write code, pick fonts or open a design tool until you have asked.**

Your first message is the questions. Not a plan. Not a brief. Not "here's what I'll do".

Two exceptions only:

- The user already answered them in their message. Then ask only what is missing.
- The user said "just build it", "no questions" or "you decide". Then build and declare your
  assumptions (section 12).

A page built without asking is a guess. A guess is AI slop.

## 2. Ask or build

Do not interrogate a brief that is already complete. Read what you were given, then choose.

| What you were given | What to do |
|---|---|
| "Make me a landing page", nothing else | Ask fully. Three rounds. |
| A brief with product, audience and action | Ask the two or three questions that are still open, then build |
| A PRD, a spec or a filled-in form | Read it, confirm in one line, build |
| A screenshot: "make it like this" | Ask what to keep and what to change, then build |
| "Recreate this UI from the codebase" | Read the code. Do not ask what the code already answers. |
| "Make me something nice" / "I don't know what style" | Ask about the audience and the action, then offer directions |
| "Just build it" | Build, declare assumptions, do not ask again |

Never ask a question you can answer yourself from the brief, the files or the code.

## 3. The shape

- **Three rounds, four questions each, maximum.** Then build.
- **One message per round.** Numbered. One line each.
- **Every question has a default.** "If you're not sure, I'll assume X." The user answers
  only what they care about.
- **React before the next round.** Say what you heard and what it unlocks.
- **Never block.** After round three, build. No interrogation: four questions, not fourteen.
- Short sentences, one question per line, no jargon. Mirror their language: if they say
  "cosy", use "cosy". Acknowledge the answer before the next question.

## 4. Round one — the company

The four that decide whether you preserve a brand or invent one.

1. **Do you already have a business, or are we inventing one?**
   *Default: we invent one, and I show you the name before I build.*
2. **What should this page make someone do?** Buy, book, apply, believe, subscribe.
   *Default: one primary action, stated in the brief.*
3. **What do you have to show me?** Logo, product photos, a current site, a deck,
   packaging, a menu.
   *Default: I art-direct the imagery from the concept.*
4. **Who is it for, and what do they already believe?**
   *Default: I infer it from the product and say so.*

If they have a business, also ask for **one true detail**: batch size, place, process, years,
number of people. That detail becomes the copy, and it is the difference between a page with
authority and a page with adjectives.

## 5. Round two — taste

Ask about references, not adjectives.

1. **Any sites, posters, films, packaging or shops you love?** A link, a screenshot, a name.
2. **Anything you hate?** The anti-reference is often more useful than the reference.
3. **Three words for how it should feel.** "Calm, expensive, warm."
4. **Any colour, material or object the brand is tied to?** And any colour you refuse?

*Default: I choose a direction from the brief and tell you why.*

Do not ask "what style do you want". People answer "modern" and "clean", which means
nothing. Ask what they love, and read the pattern.

## 6. Round three — the build

Ask at most four, and only when the answer changes a decision.

1. **Any typeface you already use, or one you love?**
   *Default: I pair a display face with a text face and show you.*
2. **What must stay, and what can go?** A logo, a colour, one line of copy, a photo, a page.
3. **One page, or a full site? Any constraint?** Deadline, platform, CMS, no WebGL, old
   phones, a team that must edit it.
4. **Who signs it off, and what will they judge?**

Also fix the mode and the stakes in this round, because they set the ceiling:

| Ask | Why it matters |
|---|---|
| "Will someone act here, use this daily, read it, or experience it?" | Picks the mode: persuade, operate, read, experience |
| "What happens if this is wrong for the person using it?" | Sets the stakes: a checkout or a medical claim needs convention; a launch needs conviction |

## 7. The question menu

Choose the four best per round. Never send the whole list.

| Area | Question | Default |
|---|---|---|
| Company | Do you have a business, or are we inventing one? | Invent, confirm the name |
| Company | What do you sell, in one sentence? | Infer from the brief |
| Company | One true detail — batch, place, process, years? | Invent a process fact |
| Audience | Who is it for, and what do they believe? | Infer and state it |
| Action | What should someone do here? | One primary action |
| Assets | Logo, photos, site, deck, packaging? | Art-direct imagery |
| References | What do you love? | Choose a direction |
| Anti-reference | What do you hate? | Avoid the category default |
| Feel | Three words for the feel? | Derive from the direction |
| Colour | Any colour or material tied to the brand? | Material-derived palette |
| Colour | Any colour you refuse? | None |
| Type | Any typeface you use or love? | Pair display + text |
| Must-keep | What must stay? | Keep the logo and the name |
| Scope | One page or a site? | One page, 4–7 sections |
| Constraint | Deadline, platform, CMS, old phones? | Static, modern browsers |
| Mode | Act, use daily, read, experience? | Persuade for a landing page |

## 8. Ask so the answer is useful

Leading and hypothetical questions get you agreement, not information. Rewrite them.

| Do not ask | Ask instead |
|---|---|
| "Do you want it modern and clean?" | "Which of these two feels closer — and why?" |
| "Was that frustrating?" | "How did you feel about that?" |
| "Do you like this direction?" | "What do you notice first here?" |
| "Would you use a page like this?" | "Where would you go first on this page?" |
| "Is a dark theme okay?" | "Where will this be read — a phone at night, a desk in daylight?" |
| "Should the CTA be 'Get started'?" | "What is the one thing you want them to do after this?" |
| "Do you want it to look premium?" | "Name a brand whose quality you want to be compared to." |

Any yes/no question gets "…and why?" attached. Ask about the last real time, not a
hypothetical: "What did you use last time you needed this?"

## 9. Assets: material beats specification

Recognition order, highest first: **logo → product imagery or UI screens → colour tokens →
typography**. Record what you received in one short list before you design.

- **The logo is not negotiable.** Look for it. If you cannot source it after a real attempt,
  stop and ask. Never redraw it, or typeset the name as a substitute for the mark.
- **Never counterfeit a product with CSS.** No gradient shapes pretending to be a bottle, no
  hand-drawn SVG standing in for a photograph of the thing being sold. If there is no image,
  say what you need, or build the page around type and material instead.
- **Hex codes are not a brand.** A palette without the mark and the material is a guess.
- Check the assets you were given: resolution, crop, background, colour temperature. A bad
  photo drags the page down; offer an alternative instead of hiding it.
- Keep the user's copy. Fix typos, not voice.

## 10. Branching

| Answer | What changes |
|---|---|
| **Has a business and assets** | Brand lock: keep the mark, palette and photos. Design around them. |
| **Has a business, no assets** | Derive palette and type from the business. Art-direct imagery. |
| **No business** | Invent a name, a product, an audience and one concrete detail. Confirm the name. |
| **Has references** | Take three *qualities* — scale, restraint, material, pace, voice. Never the layout. |
| **Has an anti-reference** | Name what to avoid in one line, and check the build against it. |
| **Names a font** | Use it if it is licensable. If not, say so and offer the closest free match. |
| **Sends a screenshot** | Say what you see, what you take, what you leave. |
| **Says "you decide"** | Declare assumptions and proceed. Do not ask again. |

## 11. The summary, and the question that closes it

Before building, send five lines and one check:

```
So: <business or invented brand>, for <audience>, doing <action>.
Feels like <three words>, taking <quality> from <reference>.
Keeping <assets>. Cutting <thing>.
I'll build <direction> with <device>, blending <skills>.
Anything wrong with that?
```

Then build. If they do not reply, proceed with the stated assumptions after one short nudge.

## 12. When they say "just build it"

Declare three to five assumptions, in one line each, and name the facts you invented. Never
hide an invention inside a sentence as if it were true.

| Assumption to declare | Example |
|---|---|
| The brand | "Invented brand: *Ferrous*, a hand-forged knife maker." |
| The audience | "Assuming buyers who already own one good knife." |
| The action | "One action: buy the 210mm chef's knife." |
| The invented facts | "The batch size and the 2019 founding date are mine, not yours." |
| The scope | "One page, six sections, no CMS." |

If the work will be judged by a real business, one invented figure can be a serious problem.
Say which facts are stand-ins.

## 13. Content inventory before design

Do not start composing until you can fill this in. If a row is empty, you are missing a
question, not a layout.

| Slot | What it must hold | Where it comes from |
|---|---|---|
| Category line | What this is, in the buyer's words | Round one, question 2 |
| Headline | The one promise, with one hard fact | Answers + round one, question 4 |
| Proof | One fact, number, name or object | The "one true detail" answer |
| Objections | The two or three reasons someone says no | Round three, sign-off |
| Action | The one thing to do, repeated once at the end | Round one, question 2 |
| Material | Photos, logo, product, texture | Round one, question 3 |
| Voice sample | One sentence in the client's own words | Any answer; keep the phrasing |

Write it down. It becomes the section plan, and it stops you padding the page with sections
that have nothing to say.

## 14. Jobs to be done, for an invented brand

When there is no real customer to interview, write the job instead of guessing a persona.

> **When** [situation], **I want to** [motivation], **so I can** [expected outcome].

- Keep the situation concrete: "when the old one loses its edge mid-prep".
- Add the emotional and social side in one clause each: how they want to feel, how they want
  to be seen.
- Then name the current workaround. The page competes with that workaround, not with a
  competitor's homepage.
- A persona is an output, not an input. If you write one, derive it from the job.

## 15. Example

> **You:** Before I design this, four quick things. 1. Do you already have a business, or are
> we inventing one? 2. What should the page make someone do? 3. What do you have to show me —
> logo, photos, a current site? 4. Who is it for? If you're not sure, I'll invent a brand and
> show you the name first.

> **Them:** We exist. A small coffee roaster in Leeds. We want people to buy beans. No logo
> yet, but I have photos of the roastery.

> **You:** Good — the roastery photos are the material. Three more. 1. Any sites or packaging
> you love? 2. Anything you hate? 3. Three words for how it should feel?

> **Them:** I love the Aesop site. Hate anything that looks like a startup. Warm, quiet,
> serious.

> **You:** So: a Leeds roastery, for people who already buy good coffee, selling beans. Warm,
> quiet, serious. I take the restraint and the material honesty from Aesop, not the layout.
> Keeping your roastery photos. I build an editorial direction with one pinned bag and a slow
> reveal. Anything wrong with that?

Seven questions, two messages, one summary. That is the whole conversation.

## Check

1. Did your first message contain questions and no plan?
2. Three rounds at most, four questions each, one message per round?
3. Does every question carry a default?
4. Did you ask for one true detail, and did you use it in the copy?
5. Did you name what you took from the reference — qualities, not layout?
6. Did you handle the logo and the product imagery as material, never as CSS?
7. Did you declare the mode, the stakes and the ceiling?
8. Is the content inventory filled, with no empty slot?
9. Did you send the five-line summary and ask "anything wrong with that?"
10. If you invented facts, did you say which ones are stand-ins?
