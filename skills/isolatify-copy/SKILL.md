---
name: isolatify-copy
description: "Write or improve website and product-interface copy, headlines, microcopy, errors, empty states, naming, voice, and content structure. Use when asked to write, rewrite, review, or make language more specific and useful. Preserve supplied facts and brand voice, flag unsupported claims, and adapt tone and conventions to audience, product, locale, and risk instead of applying a universal banned-word list."
license: MIT
compatibility: "Any agent that reads SKILL.md (Claude Code, Codex, Cursor, Windsurf, Antigravity, Copilot, Gemini CLI, Muse and more). No runtime dependency."
metadata:
  version: "3.0.0"
  author: "Isolatify"
  homepage: "https://github.com/theisolatifybrand/design-skills"
---

# Isolatify Copy

Words are the one material every page has. A page can survive a weak photo. It cannot
survive "Elevate your workflow with our innovative solution."

Generated copy fails in a specific way. It reaches for the phrasing that fits the most
pages, then smooths it toward safe positive density. The result is grammatical, positive,
and empty. Every adjective stands where a fact should be.

This skill helps make copy more specific, coherent, and useful without flattening the brand's voice.

Use the brief and project context when available. If a missing fact would materially change the copy, ask; otherwise proceed with clear assumptions and do not invent proof.

---

## 0. Establish context

Inventory supplied copy and visible strings, inspect project terminology and locales, and read the brief before rewriting. Ask only about consequential gaps that cannot be inferred from context—for example, an unprovided product fact, regulated claim, or required voice. If the user asks you to proceed, draft with clear assumptions; do not require a read-back or approval ritual. Never invent a fact, figure, customer, testimonial, or quote. Omit unsupported proof or mark fictional/sample content as illustrative.

---

## 1. Working principles

1. **Prefer a fact to a vague adjective.** Words like "seamless" or "robust" can hide useful
   specifics; keep them when they are precise, evidenced, and right for the voice.
2. **Keep terminology coherent.** Reuse a name when it refers to the same object or action;
   preserve distinct terms when they describe genuinely different things.
3. **Test contribution.** Ask whether a sentence adds a fact, promise, objection, instruction,
   or useful voice. Cut material that adds no value, but do not confuse brevity with clarity.

---

## 2. Severity: how to report a copy problem

A copy review without severity becomes a style argument. Use these three levels, and say
which one you are using.

| Level | Meaning | Action |
|---|---|---|
| **factual / safety** | Unsupported or misleading claim, or language with legal/safety implications | Verify, qualify, or remove; follow applicable policy |
| **consistency** | Terms or voice conflict with established product language | Cite the inconsistency and recommend a consistent form |
| **craft** | Vague, repetitive, generic, hard to scan, or mismatched to audience | Show the string, its effect, and a specific revision |
| **preference** | A stylistic choice that may not fit this brand or context | Label as an option, not a defect |

Never give a page a numeric "slop score". Never guess who wrote it. Cite the string, say
what it costs the reader, and give the replacement.

---

## 3. A useful order of work

For substantial copy work, this order helps establish consistency. For a focused edit, inspect only the strings and context needed.

| Step | Do | Output |
|---|---|---|
| 1 | **Inventory relevant strings.** | Existing language and affected states are understood |
| 2 | **Check terminology.** | Names and actions are clear and consistent where useful |
| 3 | **Write the headline.** | One line, from a fact in the brief |
| 4 | **Write the body.** | Sections shaped by the reader's questions |
| 5 | **Write the states.** | Empty, loading, error, success, partial, destructive |
| 6 | **Lint the tells.** | Findings, each with a severity and a fix |

### Step 1 — Inventory relevant strings

For substantial work, review the relevant strings: headings, labels, buttons, links, helper text, placeholders, errors, empty states, toasts, emails, legal copy, and metadata as applicable. For a focused edit, inspect only the strings and context needed. Read existing locale files when they affect terminology or implementation.

An inventory can reveal unwritten states and confusing duplicates (for example, "Submit", "Save", and "Save changes" for the same action).

### Step 2 — Name the objects and actions

When terminology is inconsistent, a short object/action glossary can make decisions visible. Use it as needed rather than forcing a table for a small edit.

| Object | Noun | Verb |
|---|---|---|
| A draft report | report | save, publish, delete |
| A person on the account | member | invite, remove |
| A payment attempt | charge | retry, refund |

Prefer names that describe purpose and avoid unexplained abbreviations. If the product already ships a term, preserve it unless it is confusing, inaccurate, or the user asks for a rename.

### Step 3 — The headline

The headline is the concept in a few words. It does one of these jobs:

- Names the category and the buyer: "Raw honey, straight from our own hives."
- States one hard fact from the brief: "Sixty hives on Valley Lane."
- Two beats, one idea: "One hive. One jar."
- Takes a position: "No shortcuts."

Use deliberate line breaks only where they improve meaning and hierarchy. Check real wrapping
at target widths; rewrite only when the result harms readability or intent.

Treat stock openers such as "Welcome to [Brand]" or "The future of [category]" as prompts
to check for specificity, not automatic defects. Keep one when it is part of the brand's
intentional voice and still tells the reader something useful.

### Step 4 — The body

Shape sections from the reader's questions, not from a template. A section exists because
the reader has a question there: what is it, is it for me, does it work, what does it cost,
what if it goes wrong, what do I do now.

Keep sections focused. Place proof near the claims it supports, and give important objections enough visibility for the decision. The full structure for a landing page is in `references/landing-copy.md`.

### Step 5 — Relevant states

Write or review the microcopy for states this surface can reach and owns, such as empty, loading, error, success, partial, offline, permission, or destructive confirmation where relevant. Avoid generic form errors in an otherwise considered experience. Recipes in `references/microcopy.md`.

### Step 6 — Lint the tells

Use `references/tells.md` as a review aid. Inspect the rendered page when available; for a draft-only review, state that scope. Check for unintended residue such as unresolved tokens, markers, Markdown syntax, or placeholder text.

---

## 4. Voice

Voice comes from the trade, the audience and the mode, not from the model's favourite
register. A warm wry voice on a bank and on a bakery is the same voice twice, which is the
meta-tell.

A short set of voice descriptors can help align a larger piece; use them when useful, not as a required ritual. Full method, register by mode, and examples: `references/voice.md`.

---

## 5. Where copy sits in a build

- Before design: the inventory and the object names. They decide labels, so they decide
  layout.
- With design: develop the headline alongside the most useful evidence; a concept can still proceed when evidence is unavailable, as long as unsupported claims are omitted.
- After design: the states, the errors, the legal line, the metadata.
- Before delivery: the lint.

If the design is already built, do not rewrite the layout to fit new copy. Rewrite the copy
to fit the space, unless the space is wrong — then say so and change both.

---

## 6. Release checks and style heuristics

Treat factual integrity, visible placeholder residue, and project or legal requirements as hard
checks. Everything else below is a review prompt, not a universal ban:

- Check words and stock lines in `references/tells.md`; judge them against brand voice, audience, and actual meaning.
- Never invent claims, figures, customers, testimonials, or quotes. Mark sample data as illustrative where needed.
- Keep terminology consistent where the same object or action recurs, while retaining meaningful distinctions.
- Make errors understandable and actionable; choose apology or reassurance when it serves the product and moment.
- Use punctuation, capitalization, exclamation, and icon conventions that fit the established voice and platform.
- Give form controls clear accessible labels; do not rely on a placeholder as the sole label.
- Format locale-sensitive values with appropriate locale-aware APIs when implementing interface code.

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

When useful to the task, report the voice/context, terminology decisions, key copy and states, significant cuts, and any assumptions or facts that could not be sourced. Keep the handoff proportional to the amount of work.

Prefer describing what the copy communicates and what evidence supports it; avoid generic praise that does not help the user.

---

## Check

1. Does the voice fit the brand, audience, and context?
2. Are claims supported, and are important assumptions visible?
3. Does the headline help the intended reader understand the offer or idea?
4. Is terminology clear and consistent without erasing meaningful distinctions?
5. Are any stock phrases or style patterns actually weakening this copy?
6. Are the states required by this surface covered?
7. Are errors actionable and respectful for the context?
8. Are locale-sensitive values handled appropriately in code?
9. Is there placeholder or generated residue in the rendered result?
10. Does each sentence contribute enough to justify its place?
