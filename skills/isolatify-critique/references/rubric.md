# The rubric

Three instruments, used for different questions. Pick one, say which, and never mix their
scores into one number.

| Instrument | Answers | Use when |
|---|---|---|
| **Nielsen 0–40** | Does this interface work for people? | An app screen, a flow, a dashboard, a final pass |
| **Taste ladder** | How far did this climb, against its ceiling? | Any designed surface, especially marketing and portfolio |
| **Five dimensions** | How good is this artefact, all round? | A page, deck, prototype or editorial piece that needs one score |

## 1. Nielsen heuristics, 0–4 each, 40 total

Score each heuristic 0–4. Most real interfaces land **20–32**. A high score with a blocking
finding is not a high score — the findings win.

| # | Heuristic | 4 looks like |
|---|---|---|
| 1 | Visibility of system status | The system says what it is doing, in time, without noise |
| 2 | Match to the real world | The product's own words, in the user's order |
| 3 | User control and freedom | Undo, Escape, back, exit from every state |
| 4 | Consistency and standards | One system, one vocabulary, conventions kept |
| 5 | Error prevention | Constraints, confirmations only where they protect, no traps |
| 6 | Recognition over recall | Options visible; nothing to memorise between screens |
| 7 | Flexibility and efficiency | Shortcuts for the expert, defaults for the beginner |
| 8 | Aesthetic and minimalist design | Every element earns its place; nothing competes |
| 9 | Error recovery | The problem named, the fix stated, the work kept |
| 10 | Help and documentation | Answer where the question appears, in the product's voice |

Bands:

| Total | Band | Meaning |
|---|---|---|
| **36–40** | Excellent | Ship. Findings, if any, are polish |
| **28–35** | Good | Ship after the P1s |
| **20–27** | Acceptable | The core works; the craft is the problem |
| **12–19** | Poor | Real users will struggle |
| **0–11** | Critical | Rework the flow, not the styling |

For each heuristic under 4, name the finding whose fix earns its next point. A score with
no finding behind it is a guess.

## 2. Severity: P0 to P3

| Level | Means | Consequence |
|---|---|---|
| **P0 — blocking** | Prevents task completion | Fix before anything else |
| **P1 — major** | Confusion or real difficulty; a user would contact support | Fix in this pass |
| **P2 — minor** | A workaround exists | Next pass |
| **P3 — polish** | Noticeable only next to better work | Optional |

Mapping to the review's three levels: HIGH = P0 or P1, MEDIUM = P2, LOW = P3. The
cap-exempt escalation list in `SKILL.md` is always HIGH, whatever the surface.

## 3. The taste ladder

Each rung assumes the rung below it. Judge the rung reached against the **ceiling** the
context sets.

| Rung | Question | What it catches |
|---|---|---|
| **1 Correct** | Is it usable and clear? | Contrast, keyboard, tap targets, broken layout, placeholder copy |
| **2 Coherent** | Do the parts agree, and is it finished? | One system, rhythm, density, edge cases, one voice |
| **3 Characterful** | Does it express a specific identity? | Type as voice, material, a recognisable point of view |
| **4 Convicted** | Does it commit and feel inevitable? | A real opinion, a risk taken, nothing hedged |

Two tests make the rungs concrete:

- **The inevitability test.** Could this be something else? A dozen equally good answers
  means no commitment; one answer means a point of view.
- **The cropped screenshot test.** Hide the logo and crop to one screen. Can you name the
  product, or at least the world it lives in? If not, it has not reached Characterful.

Ceilings:

| Surface | Ceiling | Over-reaching is |
|---|---|---|
| Checkout, security prompt, tax form, high-stakes settings | Coherent | A lapse |
| Landing hero, launch page, onboarding, core loop, portfolio | Convicted | Stalling at Coherent is the failure |

Grades:

| Grade | Means |
|---|---|
| **Tasteful** | Craft tight, and the surface reached its ceiling |
| **Competent** | Craft mostly holds but the surface sits below its ceiling, or a real point of view undercut by unfinished craft |
| **Unrealized** | Shaky craft, and/or far below the ceiling with no point of view |

The climb is craft first. A page with no point of view cannot reach Convicted by adding
effects, and a page with a point of view does not excuse a 14px body.

## 4. The five dimensions

Score each 0–10, then weight by artifact. This is the instrument for "how good is this
thing", not "does it work".

| Dimension | Question |
|---|---|
| **Philosophy alignment** | Does every decision serve one stated idea? |
| **Visual hierarchy** | Squint: does the eye land where it should? Title ≥ 2.5× body |
| **Craft** | One scale, ≤ 4 colours, ≤ 2 families, shared edges, consistent rhythm |
| **Functionality** | The deletion test: remove it — does the design get worse? If not, delete it |
| **Originality** | One "unexpected but right" decision, not five unexpected ones |

Weighting:

| Artifact | Weighted first | Relaxed |
|---|---|---|
| Landing page | Functionality, hierarchy | Originality |
| Dashboard / app | Functionality, craft | Originality |
| Deck | Hierarchy, functionality | Craft |
| Prototype | Functionality, craft | Originality |
| Brand film | Originality, hierarchy | Functionality |
| Editorial | Originality, philosophy | Functionality |
| Docs | Functionality, hierarchy | Originality |

Bands: **8+ excellent**, **6–7.9 good**, **4–5.9 needs work**, **under 4 failing**.

Write one line per dimension, then **Keep** (what to protect) and **Fix**, sorted critical →
important → polish. Each fix states current value, why, and the new value ("increase the
title from 32px to 56px"). Maximum seven fixes, then three quick wins. Never critique the
designer; critique the artefact. Never use a vague taste word where a measurement exists.

## 5. Findings limit, the climb, what to protect

- **The findings table takes up to 15**, ranked by reach (the cap in `SKILL.md`). A scored
  read names the **3–5 that carry the grade** — up to 7 on a targeted pass — and the rest
  stay in the table without a score behind them. Craft findings first, because they are the
  floor and the cheapest wins.
- **The climb** — one or two moves that lift the rung, named as moves, not as wishes.
- **What to protect** — the strongest decision already present, with why it is
  load-bearing. A review that finds nothing to protect has not looked.
- **The masking caveat** — every verdict carries it: craft and taste judgements do not
  prove the thing works, that anyone wants it, or that it was worth building.

## 6. Conflicts and defended breaks

When two principles pull opposite ways, do not cite both and split the difference. Emit one
conflict and decide it.

| Conflict | Resolution |
|---|---|
| Distinctiveness vs convention | Split by mode: persuade and experience commit; operate, read and high-stakes tasks keep the known pattern |
| Density vs editing | Editing first: remove what does not matter. Then earned density governs how tight the remainder may be |
| One system vs variation | Repeat the system, vary composition and density. Never vary the tokens |
| Restraint vs conviction | Both: restraint in count, commitment in magnitude. One loud move, everything else quiet |
| Expressive display type vs readable body | Display may carry voice; body never pays for it (16px floor, 45–75ch) |
| Depth on the core interaction vs breadth of features | Core interaction first; the craft floor is the cheapest lift and comes first |
| The brief vs the house rules | The brief wins over a saturated-pattern warning. A ban (eyebrow kickers, emoji icons, ornament symbols) is never earnable back |

A principle that looks broken but sits under a stated ranking or intent, consistently, and
delivers that ranking's benefit is a **defended break**. Protect it and say so. Decide the
same collision the same way every time, or the review stops being a standard.

## Check

1. One instrument named, and its score tied to findings.
2. All ten heuristics scored, none skipped for feeling generous.
3. Every score under 4 has a finding whose fix earns the next point.
4. Severity mapped to HIGH/MEDIUM/LOW and ranked by reach inside a level.
5. Ceiling named before the rung, never after.
6. Ladder rung justified by the inevitability test and the cropped screenshot test.
7. Grade chosen from the three, with the masking caveat.
8. Five dimensions weighted for this artifact, not the default.
9. Up to 15 findings ranked by reach; the three to five that carry the grade are named, with
   the climb and what to protect.
10. Any conflict decided by a ranking, and any defended break named as protected.
