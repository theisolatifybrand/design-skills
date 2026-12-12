---
name: isolatify-critique
description: "Review a page, screen or interface against the pack's craft floor and taste ladder, then name the few fixes that matter. Use when the user says 'review this', 'critique this page', 'does this look good', 'art-direct this', 'audit my UI', 'why does this feel cheap', 'is this AI slop', or asks for a final pass on a landing page, dashboard, app screen or design system. Runs four review modes: a screen review over seven ordered domains, a change review scoped to a diff or branch, a viewport sweep that finds broken layouts, and an accessibility audit against WCAG 2.2 numbers. Outputs a stated scope and coverage table, one findings table with severity, location, before, after and why, a verification list that marks what was not checked, and a Block or Approve verdict. Read-only unless fixes are also asked for."
license: MIT
compatibility: "Any agent that reads SKILL.md. No runtime dependency. Screenshots, a URL, a repo or code are all reviewable input."
metadata:
  version: "2.0.1"
  author: "Isolatify"
  homepage: "https://github.com/theisolatifybrand/design-skills"
---

# Isolatify Critique

Taste is the act of deciding. The opposite of taste is not ugliness — it is a design with
no decisions in it: the default, the template, the safe choice that offends no one and
says nothing.

This skill judges two things, in this order:

1. **Craft** — measurable. Spacing, type, colour, layout, states, accessibility, motion.
2. **Taste** — judgement. Point of view, character, conviction, fit to context.

Craft is the floor. A page with sloppy craft cannot claim taste, no matter how good the
idea. A page with tight craft and no idea is competent and forgettable, and that is a
finding too.

The pack's canonical numbers live in `isolatify-design`. Quote them; never approximate
them. If a number is not in the pack's craft floor, it is a preference, and preferences are
not findings.

---

## 0. The stance

Five rules. They decide what gets reported at all.

1. **A finding needs a failure you can show.** Not a value you would have chosen. A
   deliberate, consistent convention — no shadows anywhere, press scale 0.95 everywhere —
   is a preference. The same detail done two ways inside one project *is* a finding.
2. **Not verified is not a finding.** A source-only claim never becomes a rendering claim.
   If you did not open it, run it or look at it, write `Not verified` and stop.
3. **Reviews are read-only.** Do not edit, refactor or "quickly fix" while reviewing. Fixes
   need a second ask. When they come, apply the cheaper fix first (section 4).
4. **Prefer the cheaper fix.** Delete → platform → reuse tokens → correct the value → add a
   token, wrapper or ARIA attribute. An "After" that adds a wrapper where a deletion would
   do is itself a finding.
5. **A clean review is a valid result.** "No findings" and "everything survived" are real
   answers. Never invent a finding to look useful, and never pad a review to a round number.

One more habit: **the one-second test** before any analysis. What does this make you feel
in the first second? Could you name the product from this view alone? Does it feel made by
someone, or assembled from defaults? Write that read down. The rest of the review explains
it.

---

## 1. Ask first

Two questions, then judge:

1. **What is it meant to do, and for whom?** The ceiling depends on it.
2. **What should I look at hardest?** The whole page, one screen, the type, the motion, the
   accessibility, the diff.

Defaults when the user does not answer: whole surface at its intended viewport, craft
before taste, seven domains in order, no fixes. Do not ask for permission to be honest.

---

## 2. Scope and coverage

Never review "the site" if the surface is bigger than one sitting. Resolve the scope out
loud, and name what is excluded.

| Do | Why |
|---|---|
| Narrow to one complete flow when the surface is large | A flow has a beginning and an end, so completeness is testable |
| Name the artifact: route, file, PR, branch range, screenshot set | Every finding will cite a location inside it |
| Recon the stack first: tokens, components, libraries, `CONTRIBUTING`, `AGENTS`, `CLAUDE`, Storybook, ADRs | A project convention beats a generic rule |
| State which of those you found and which you did not | Missing convention docs change what counts as a finding |
| Include the narrow, empty, loading and error states | The happy path is the least interesting screen |
| Write the excluded list | A reviewer who hides coverage gaps cannot be trusted on the rest |

Output a coverage table before the findings. One row per domain, the evidence you
inspected, and either a result or `Not reviewed`.

```
| Domain | Evidence inspected | Result |
|---|---|---|
| Accessibility | src/**/*.tsx, keyboard walk, axe run | 3 findings |
| Layout | 1440, 768, 390, 320 | pass |
| Writing | all rendered strings | 1 finding |
| Typography | computed styles, 6 screens | pass |
| Colour | rendered pairs, contrast run | 1 finding |
| UI polish | 6 screens, 4 states | 2 findings |
| Motion | 3 interactions, reduced-motion run | Not reviewed |
```

A missing domain is `Not reviewed`, never recreated from memory. `Approve` can never cover
an uninspected domain.

---

## 3. Read the context, then the ladder

Two sentences on what this is, who arrives, the register, the stakes. Then name the
**mode** and the **ceiling**:

| Mode | The person is | Ceiling |
|---|---|---|
| **Persuade** | Deciding whether to act | Convicted |
| **Operate** | Completing a task | Coherent |
| **Read** | Understanding something | Coherent |
| **Experience** | Inside the work | Convicted |

Chasing distinctiveness on a checkout is a lapse. Stalling at competent on a hero is also a
lapse. Grade against the ceiling, never against your favourite style. The ladder, the
scores and the grades are in `references/rubric.md`.

---

## 4. The seven domains, in order

Foundations first, polish last. Otherwise a beautiful hero hides a broken keyboard path.

| # | Domain | The question | Owner detail |
|---|---|---|---|
| 1 | **Accessibility** | Can everyone reach and understand it? | `references/accessibility-audit.md` |
| 2 | **Layout** | Does it hold at every width, with real content? | `references/viewport-audit.md` |
| 3 | **Writing** | Does every string do a job in one voice? | `references/craft-review.md` |
| 4 | **Typography** | Is type the first material, or a default? | `references/craft-review.md` |
| 5 | **Colour** | Are the pairs measured and the roles honest? | `references/craft-review.md` |
| 6 | **UI polish** | Do radius, depth, icons and states agree? | `references/craft-review.md` |
| 7 | **Motion** | Is there one authored moment, and does it survive interruption? | `references/craft-review.md` |

Routing rule: one owner per symptom. Contrast is *measured* under colour and *required*
under accessibility — report it once, under the domain that owns the criterion, and say
which rule it breaks.

The cheaper-fix ladder, the evidence rule and the forbidden-finding list are in
`references/craft-review.md`. Read it before writing a findings table.

---

## 5. Severity and the cap

Three levels, mapped to the rubric's four when you score:

| Level | Means | Rubric |
|---|---|---|
| **HIGH** | Blocks a task, misleads, hides content, risks data loss, or fails a law | P0–P1 |
| **MEDIUM** | Harms comprehension, efficiency, adaptability or consistency | P2 |
| **LOW** | Polish. A person would notice only next to better work | P3 |

Rank inside a level by **reach**: a token or shared-component fix outranks the same symptom
in one leaf.

**Cap: 15 findings.** Merge one root cause into one finding with every location listed. If
the surface has more than 15, report the 15 with the widest reach and say what was left.

**Cap-exempt: these are HIGH on sight and always reported,** however small the surface:

1. No accessible name on an interactive element.
2. No visible focus indicator.
3. A pointer-only path with no keyboard equivalent.
4. Motion that ignores `prefers-reduced-motion`.
5. Content clipped, overlapping or unreachable at 320px or at 200% zoom.
6. A failing contrast pair on text or on UI boundaries.
7. Meaning carried by colour alone.
8. A destructive action with no confirm, undo or distinct treatment.
9. Truncation with no way back to the full value.
10. Content hidden past a scroll edge or behind an uncued disclosure.
11. An error message that names no recovery.
12. A semantic colour used against its meaning (red for success, green for delete).
13. A state change carried by motion alone.

A blocker on a minor screen is still a blocker. Never average it down.

---

## 6. The findings format

One table. One row per finding. No prose duplicates.

```
| Severity | Domain | Location | Before | After | Why |
|---|---|---|---|---|---|
| HIGH | Accessibility | src/header.tsx:44 | Icon-only menu button with no name | `aria-label="Open menu"` | Screen readers announce "button" |
| MEDIUM | Typography | index.css:12 | Body 14px, measure 96ch | 16px, max 65ch | Reading at that width loses the line |
| LOW | UI polish | card.tsx:8 | One 12px radius on every size | 8 control / 16 card / 24 panel | Flat radius reads as a template |
```

Rules:

- **Before** shows the current implementation, quoted or measured. **After** is the smallest
  correct change, in the project's own system. **Why** is the consequence, in one clause.
- Cite `path:line` for code, a route plus viewport for a screen, a timestamp for a
  recording. A runtime claim needs a rendered look or it becomes `Not verified`.
- Merge duplicates. Six instances of one hardcoded hex is one finding with six locations.
- No vibes-only rows. "Feels busy" is not a row; "six accents compete, so the CTA cannot
  lead" is.
- Do not grade a design down for being expressive. Maximalism and minimalism both pass if
  they committed.

---

## 7. Four modes

| Mode | When | Reference |
|---|---|---|
| **Screen review** | A page, screen or flow to judge on craft and taste | `references/craft-review.md` |
| **Change review** | A PR, branch, range or uncommitted work to judge against its intent | `references/craft-review.md` |
| **Viewport sweep** | Something works on one width and breaks on another | `references/viewport-audit.md` |
| **Accessibility audit** | A WCAG pass, a compliance question, an assistive-tech report | `references/accessibility-audit.md` |

A change review resolves its target explicitly — PR, branch, range, or branch range plus
uncommitted work. Never silently pick `HEAD~1..HEAD`. Expand the diff to its blast radius:
one hop of consumers, a second hop only for tokens, themes or primitives, five consumers
maximum, and state the cutoff. Read the removed side of the diff for signals the change
deleted. Classify every finding `Introduced`, `Regression` or `Pre-existing` by cause, not
by location. Look for the *incomplete* change: a new variant missing states, a new string
missing from the catalogue, a new component with no empty or error state, a control added
to one sibling only. Never mutate the working tree.

---

## 8. The output contract

Deliver in this order:

1. **Scope** — what was reviewed, at which routes and widths, with what excluded.
2. **Coverage table** — one row per domain, with evidence and result or `Not reviewed`.
3. **Findings table** — severity, domain, location, before, after, why. Capped at 15, with
   the cap-exempt blockers always included.
4. **What holds** — two or three strengths, each named as a decision, not as praise.
5. **Verification list** — every command, interaction or width you actually ran, with the
   observed result. Anything not run goes here as `Not verified`, in the same list.
6. **Verdict** — `Block` or `Approve`, plus one line of reasoning.

`Approve` is earned. It cannot cover a domain you did not inspect, a state you did not
reach, or a claim you did not verify. When the work is good and thin, say
`Approve — thin coverage, motion not reviewed`.

If the user asked for a score, add the rubric result from `references/rubric.md`: the
Nielsen total out of 40 with its band, the rung reached against the ceiling, and the grade
(Tasteful / Competent / Unrealized). A score without the findings that earn it is not a
score.

---

## 9. Voice

- **Decisive.** "This is anonymous" beats "this could maybe feel more distinctive".
- **Specific and quantified.** "Six accents compete, so the CTA cannot lead" beats "the
  colour feels busy".
- **Generous about strengths.** A critique that only finds gaps is not a taste read.
- **Honest about context.** If a gap comes from a deadline or a stakeholder, say so, and
  keep it out of the findings table.
- **Stay in the lane.** A usability bug gets named and handed off, not re-litigated.
- **No persona voice, no emoji, no exclamation marks.** The work is the subject.

Every positive verdict carries the caveat: this judges craft and taste. It does not prove
the thing works, that anyone wants it, or that it was worth building.

---

## 10. Reference files

| File | Use for |
|---|---|
| `references/craft-review.md` | The ordered procedure per domain, evidence, cheaper fixes, change reviews, non-findings |
| `references/rubric.md` | Nielsen 0–40 with bands, P0–P3, the taste ladder, the five-dimension critique, conflicts and defended breaks |
| `references/viewport-audit.md` | The width matrix, the 40px sweep, broken vs awkward, repair-never-redesign |
| `references/accessibility-audit.md` | The POUR walk, the criterion-to-number table, keyboard, forms, announcements, the severity ladder |

Companion skills: `isolatify-design` for the build standard, `isolatify-motion` for motion
values, `isolatify-system` for token and component findings, `isolatify-copy` for the words.

Do not open with "Done" or "Looks good". State the scope, then the findings, then the
verdict.
