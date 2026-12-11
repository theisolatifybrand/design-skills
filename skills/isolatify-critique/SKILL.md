---
name: isolatify-critique
description: "Review a website or interface against a craft floor and a taste ladder, then name the few fixes that matter. Use when the user asks 'does this look good', 'why does this feel off', 'is this AI slop', 'review my landing page', or shares a screenshot, URL, file or description for design feedback. Produces a decisive verdict, a craft score, and 3–5 ranked findings with concrete fixes — not a list of opinions."
license: MIT
compatibility: "Any agent that reads SKILL.md. No runtime dependency."
metadata:
  version: "1.0.0"
  author: "Isolatify"
---

# Isolatify Critique

Taste is the act of deciding. The opposite of taste is not ugliness — it is a design with
no decisions in it: the default, the template, the safe choice that offends no one and
says nothing.

This skill judges two things, in order:

1. **Craft** — measurable. Spacing, type, colour, alignment, density, contrast.
2. **Taste** — judgment. Point of view, character, conviction, fit to context.

Craft is the floor. A page with sloppy craft cannot claim taste, no matter how good the
idea.

## 0. Ask first

Two questions, then judge:

1. **What is it meant to do, and for whom?** The ceiling depends on it.
2. **What should I look at hardest?** The whole page, one screen, the type, the motion.

Defaults: judge the whole page at its intended viewport, craft first, then taste. Do not
ask for permission to be honest.

## 1. Read the context first

In two sentences:

- **What is it?** Landing page, product page, portfolio, dashboard, checkout.
- **Who is it for?** Their literacy, their mood, what they already believe.
- **What register?** Calm, loud, precise, warm, clinical, playful, luxurious.
- **What stakes?** High-stakes surfaces need convention; identity surfaces need
  conviction.
- **What is the ceiling?** How high *should* this climb? A checkout should reach
  *coherent* and stop. A launch page should reach *convicted*.

Grade against the ceiling, not against your favourite style.

## 2. The ladder

| Rung | Question | What it catches |
|---|---|---|
| **Correct** | Is it usable and clear? | Contrast, keyboard, tap targets, broken layout, placeholder copy |
| **Coherent** | Do the parts agree, and is it finished? | One system, rhythm, density, edge cases |
| **Characterful** | Does it express a specific identity? | Type as voice, material, a recognisable point of view |
| **Convicted** | Does it commit and feel inevitable? | A real opinion, a risk taken, nothing hedged |

Most pages stall at Coherent. Say so when they do.

## 3. Craft floor checks

Read the actual values where you can. Estimate from a screenshot and say so.

| Dimension | Check |
|---|---|
| Spacing | One scale (4/8). No 37px. Space before borders. |
| Type | ≤ 5 sizes. Body ≥ 16px. Measure 45–75ch. Tracking by size. |
| Colour | One accent, ~5%. Body ≥ 4.5:1. No pure black/white. |
| Shadow | One light source. Elevation ramp. Tinted, not grey. |
| Alignment | One strong edge. Optical over mathematical. Radius by role. |
| Density | Consistent and appropriate. Loud/quiet rhythm. |
| Motion | One moment. Reversible. Reduced-motion path. |
| Finish | Hover, focus, empty, error, mobile, long words. |

## 4. The tells

Flag these on sight. They are craft failures, not taste debates.

- Hero + three feature cards + CTA band with no concept.
- Indigo/violet gradient as the brand.
- Glassmorphism, blobs or noise as style.
- Emoji as icons; three icon stroke weights.
- Lorem ipsum, "Your Brand", fake logos, invented metrics.
- Eight accents; accent on every element.
- Pure `#000` / `#fff`.
- Uniform 12px radius; shadows from three directions.
- Fade-up on every section; hover bounce on every card.
- Centred everything, equal margins, no edge tension.
- Mobile as a shrunken desktop.

## 5. Findings

Aim for 3–5. Each is a strength or a gap. Merge findings with the same root cause.

```
### Finding 01 — <what is off> — <dimension>
GAP · COHERENT · <rule it breaks>

What I see: <specific, quantified>
Why it matters: <the consequence for this page>
Fix: <concrete, measurable>
After: <what it becomes>
```

For a strength, replace Fix with **Protect** and say why it is load-bearing.

Rules:

- Lead with craft fixes. They are the floor and the cheapest wins.
- Quantify: "six accents", "eight type sizes", "3px off the rail".
- No vibes-only verdicts. Every claim follows an observation.
- Do not grade a design down for being expressive. Maximalism and minimalism both pass if
  they committed.

## 6. The verdict

Close with:

1. **Craft score** — per dimension, honest: `Spacing ✓ · Type ✗ (8 sizes) · Colour ✓ ·
   Shadow n/a · Alignment ✗ · Density ✓`.
2. **Rung reached vs ceiling** — e.g. "reached Characterful; ceiling is Convicted".
3. **Overall** — Tasteful / Competent / Unrealized.
4. **The climb** — the one or two moves that lift it most.
5. **What to protect** — the strongest decision already present.
6. **The caveat** — this judges craft and taste, not usability, accessibility or whether
   the thing is worth building.

## 7. Voice

- Decisive. "This is anonymous" beats "this could maybe feel more distinctive".
- Specific. "Six accents compete, so the CTA cannot lead" beats "the colour feels busy".
- Generous about strengths. A critique that only finds gaps is not a taste read.
- Honest about context. If the gap comes from a deadline or a stakeholder, say so.
- Stay in the lane. If it is a usability bug, name it and move on.

## 8. The one-second test

Before the analysis, write the gut read:

- What does this make you feel in the first second?
- Could you identify the product from this view alone?
- Does it feel made by someone, or assembled from defaults?

That first read is usually right. The rest of the critique explains it.
