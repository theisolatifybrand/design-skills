---
name: isolatify-copy
description: "Write, rewrite and lint the words on a page or product surface so they do not read as AI-generated. Use when asked to write the copy, fix headlines, write microcopy, name things, write error and empty states, set a tone of voice, cut jargon, or when the user says 'the words feel generic', 'this sounds like AI', 'give it a voice', 'rewrite this in plain English', or names the Isolatify Copy Skill. Inventories the real strings first, names each object and action once, writes the headline from a fact in the brief, then lints the page against a catalogue of ban words, stock lines, residue and second-generation tells, with a fix for each."
license: MIT
compatibility: "Any agent that reads SKILL.md (Claude Code, Codex, Cursor, Windsurf, Antigravity, Copilot, Gemini CLI, Muse and more). No runtime dependency."
metadata:
  version: "2.0.1"
  author: "Isolatify"
  homepage: "https://github.com/theisolatifybrand/design-skills"
---

# Isolatify Copy

Words are the one material every page has. A page can survive a weak photo. It cannot
survive "Elevate your workflow with our innovative solution."

Generated copy fails in a specific way. It reaches for the phrasing that fits the most
pages, then smooths it toward safe positive density. The result is grammatical, positive,
and empty. Every adjective stands where a fact should be.

This skill replaces that with facts, one name per thing, and sentences that survive deletion.

**Read the brief before you write a word.** If you have no brief, ask for one. Copy invented
from nothing is the slop this skill exists to stop.

---

## 0. Ask first (hard gate)

**Your first message is the questions.** Not a draft. Not three options. Not "here is some
copy, tell me what you think".

Ask these five. Every one has a default, so the user can answer only what they care about.

| Question | Why it decides everything | Default if unanswered |
|---|---|---|
| Who reads this, and what do they already believe? | Sets register and how much you must explain | A stranger who is interested but unconvinced |
| What is the one action? | Every sentence either moves toward it or is cut | The single most valuable action on the surface |
| What does the product actually do? | The source of every fact you are allowed to state | Declare assumptions, one line each |
| Which words are the client's own? | Their words beat your words, always | Use the brief's nouns and verbs verbatim |
| What must never be said? | Legal, competitive, cultural limits | No claims you cannot source |

Then write a one-paragraph read-back: who it is for, what it does, what it wants the reader
to do, in whose voice. Ask one question: "anything wrong with that?" Build after the answer.

If the user says "just write it", write it and declare your assumptions in one line each.
Never invent a fact, a figure, a customer or a quote to fill a gap. Use a marked placeholder
or a plainer sentence.

---

## 1. The three laws

1. **A fact beats an adjective.** "Seamless" stands in for the setup steps. "Robust" stands
   in for the failure case. "Powerful" stands in for the figure. Delete the adjective, and
   write the thing it was hiding.
2. **One name per object, one verb per action.** The button says "Publish", the toast says
   "Published", the menu says "Publish". Synonyms for one thing are a defect, not variety.
   "My account" beside "Your settings" is two voices on one screen.
3. **The sentence must survive deletion.** Delete it: does the reader lose a fact, a promise,
   an objection or an instruction? Nothing lost means it was decoration. The page gets better
   without it means it was working against the layout.

---

## 2. Severity: how to report a copy problem

A copy review without severity becomes a style argument. Use these three levels, and say
which one you are using.

| Level | Meaning | Action |
|---|---|---|
| **ban** | One instance is a tell. It cannot be defended as a choice. | Must go before delivery |
| **cap** | Once is fine, twice is a pattern, three times is the voice. | Count them; cut to one |
| **context** | Correct in some voices, wrong in others. Judge by mode and audience. | Name the context, then decide |

Never give a page a numeric "slop score". Never guess who wrote it. Cite the string, say
what it costs the reader, and give the replacement.

---

## 3. The order of work

Follow the order. Each step feeds the next; skipping step 1 is how copy ends up generic.

| Step | Do | Output |
|---|---|---|
| 1 | **Inventory the strings.** | Every string on the surface, in one list |
| 2 | **Name the objects and actions.** | A noun and a verb per thing, fixed |
| 3 | **Write the headline.** | One line, from a fact in the brief |
| 4 | **Write the body.** | Sections shaped by the reader's questions |
| 5 | **Write the states.** | Empty, loading, error, success, partial, destructive |
| 6 | **Lint the tells.** | Findings, each with a severity and a fix |

### Step 1 — Inventory the strings

List every string before you write a new one: headings, labels, buttons, links, helper text,
placeholders, errors, empty states, toasts, emails, legal, metadata. Read the existing
locale files if the project has them, so you do not invent a second word for a thing that
already has one.

The inventory does two jobs. It finds the strings nobody wrote (a hand-tuned hero over a
stock form error), and it finds the duplicates ("Submit", "Save", "Save changes" for one
action).

### Step 2 — Name the objects and actions

Write a short table: object, its one noun, its one verb. Then use only those.

| Object | Noun | Verb |
|---|---|---|
| A draft report | report | save, publish, delete |
| A person on the account | member | invite, remove |
| A payment attempt | charge | retry, refund |

Names describe purpose, not appearance. No private abbreviations. No two words for one
thing. If the product already ships a word, that word wins over a better one, unless the
user asks for a rename.

### Step 3 — The headline

The headline is the concept in a few words. It does one of these jobs:

- Names the category and the buyer: "Raw honey, straight from our own hives."
- States one hard fact from the brief: "Sixty hives on Valley Lane."
- Two beats, one idea: "One hive. One jar."
- Takes a position: "No shortcuts."

Break lines at meaning, never at width. Keep the last line longer than the first. Never leave
one word alone on the last line. On mobile, rewrite the line instead of letting it wrap
badly.

Never open with "Welcome to [Brand]", "The future of [category]", "Everything you need to
[verb]", a question the reader did not ask, or a headline that repeats the navigation.

### Step 4 — The body

Shape sections from the reader's questions, not from a template. A section exists because
the reader has a question there: what is it, is it for me, does it work, what does it cost,
what if it goes wrong, what do I do now.

One idea per section. Proof next to the claim it supports. The objection gets a section, not
a footnote. The full structure for a landing page is in `references/landing-copy.md`.

### Step 5 — The states

Write the strings nobody photographs: empty, loading, error, success, partial, offline,
permission denied, destructive confirm. A page with a hand-written hero and a stock form
error is half-written. Recipes in `references/microcopy.md`.

### Step 6 — Lint the tells

Run `references/tells.md` against the rendered page, not against the draft. The strongest
tell is residue: a token, a marker, Markdown syntax or lorem ipsum that survived to the
page. Search for each one.

---

## 4. Voice

Voice comes from the trade, the audience and the mode, not from the model's favourite
register. A warm wry voice on a bank and on a bakery is the same voice twice, which is the
meta-tell.

Pick three adjectives, write them down, and check every section against them. Full method,
register by mode, and the before/after table: `references/voice.md`.

---

## 5. Where copy sits in a build

- Before design: the inventory and the object names. They decide labels, so they decide
  layout.
- With design: the headline and the one hard fact. If the fact cannot be written, the
  concept is not ready.
- After design: the states, the errors, the legal line, the metadata.
- Before delivery: the lint.

If the design is already built, do not rewrite the layout to fit new copy. Rewrite the copy
to fit the space, unless the space is wrong — then say so and change both.

---

## 6. Hard fails

- A banned word or a stock line still on the page.
- Residue: `[Company Name]`, `{{price}}`, lorem ipsum, `##`, `**bold**`, a filename caption.
- Invented specifics: "Batch No. 047", "38% fewer re-runs", a time of day nobody reported.
- Three polished testimonials with a number and a punchline each, invented.
- A brand name from the default set: Nova, Lumen, Nimbus, Apex, Vertex, Acme, Northwind.
- Two names for one object in one flow.
- An error that blames the user, apologises, or names no fix.
- "Oops", "successfully", an exclamation mark in body copy, an arrow after every link.
- A placeholder used as a label.
- A number formatted by hand where `Intl` exists.

---

## 7. Reference files

| File | Use for |
|---|---|
| `references/voice.md` | Voice, register by mode, one vocabulary, reading level, before/after |
| `references/microcopy.md` | Buttons, links, toggles, errors, empty states, confirms, placeholders |
| `references/landing-copy.md` | Above-fold checklist, headline formulas, proof, objections, CTAs |
| `references/tells.md` | The full catalogue with severities and the fix for each |

Companion skills: `isolatify-design` for the page, `isolatify-critique` for the review,
`isolatify-system` when the strings live in a design system.

The short version of this skill ships inside the design skill's references folder, in
`copy.md`. Use that file during a build; use this skill when the words are the job.

---

## 8. Output contract

When you deliver copy, report:

1. The voice in three adjectives, and the mode you wrote for.
2. The object/action names you fixed.
3. The headline, and the fact behind it.
4. The strings you wrote for the states.
5. What you cut, and why.
6. What you could not source, marked as assumed.

Do not describe the copy as "engaging", "punchy" or "conversion-focused". Name the fact it
carries, or delete it.

---

## Check

1. Can you name the voice in three adjectives, and does every section agree?
2. Is every claim traceable to the brief, and is every gap marked as assumed?
3. Does the headline name the category and the buyer, or state one fact?
4. One name per object, one verb per action, through the whole flow?
5. Is any banned word, stock line or residue still present?
6. Are the empty, loading, error and destructive states written?
7. Does every error state the problem and the fix, with no blame?
8. Do numbers, dates, plurals and lists come from `Intl`?
9. Did you count the cap-level tells instead of eyeballing them?
10. Does every sentence survive the deletion test?
