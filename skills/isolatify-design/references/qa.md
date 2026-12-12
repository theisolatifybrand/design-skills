# QA gate

This file decides when a page is finished. It is the last step of every build and the first
step of every review. Run it in order — foundations before polish — because a beautiful
layout cannot hide a missing state, and polish applied to a broken foundation is wasted work.

A failed check is a fix, not a caveat. A check you did not run is reported as **Not
verified**; it is never a pass.

---

## 1. The gate, in order

| Phase | Look at | Passes when |
|---|---|---|
| **1 Foundations** | Tokens as custom properties, one spacing scale, one type scale, two or three radii, one light source | No raw hex in a component, no off-scale gap, no fourth radius |
| **2 Layout** | Every section at every viewport, overlap, clipping, sticky chrome, long strings | Nothing overlaps, clips, or leaves the viewport; no horizontal scroll at 320px or 200% zoom |
| **3 Type** | Scale, measure, line-height, tracking, wrapping, numerals | 4–6 sizes, measure 45–75ch, unitless line-heights, no orphan words, no 17px next to 16px |
| **4 Colour** | Every text/background pair as rendered, focus ring, borders, charts | Body 4.5:1, large text 3:1, non-text 3:1, one accent at ~5% |
| **5 States** | Every control and every data view | default, hover, focus-visible, active, disabled, loading, error, success, empty, partial where reachable |
| **6 Motion** | The one moment, the hovers, the reduced-motion path | One authored moment; reversal works; reduced motion shows the final state; nothing blocks input |
| **7 Accessibility** | Keyboard walk, names, headings, forms, announcements | Every pointer path has a keyboard path; visible focus; correct roles; errors announced |
| **8 Performance** | First screen on a mid-range phone profile, console, requests, layout shift | Frame budget kept, no console errors, no failed requests, no shift after fonts load |
| **9 Copy** | Headlines, buttons, errors, empty states, metadata | Real content, one name per thing, verb + object actions, no invented facts |
| **10 Coverage** | The brief, line by line | Every requirement is present and findable within seconds; what you cut is named |

Do not move to phase 4 while phase 2 fails. Do not call phase 10 done while any earlier phase
has an open finding.

---

## 2. Viewport matrix

| Viewport | Why | What it catches |
|---|---|---|
| 320×568 | The constraint test | Overflow, unbreakable words, targets too close, tables that will not fold |
| 390×844 | The real phone | Body size, thumb reach, sticky chrome covering content |
| 768×1024 | Tablet portrait | Layouts that only work at two sizes |
| 1024×768 | Small laptop, and a common landscape tablet | The awkward middle |
| 1440×900 | The design frame | The intended composition, section heights, density |
| 1920×1080 | Wide desktop | Endless text lines, lonely content, stretched type |
| 844×390 | Phone landscape | Sticky headers eating the viewport, modals taller than the screen |
| 200% zoom | WCAG 1.4.4 | Reflow, clipped controls, horizontal scroll |
| Each breakpoint **N** and **N−1** | Both sides of every band | The squeeze before the break and the stretch after it |
| 320px with the longest real string | Content-driven breakage | Buttons, badges, nav items, table cells |

For a component rather than a page, cross its container boundaries the same way: both sides
of every container query, minimum and maximum content, empty and one item.

---

## 3. What to look at, in what order

1. **The first screen, as a stranger.** What is this, who is it for, what do I do, why
   believe it. One second each. If any answer is unclear, stop and fix the first screen.
2. **The whole page at 1440×900**, scrolled slowly top to bottom. Rhythm, density curve,
   section heights, the one device.
3. **The whole page at 390×844.** What survived the re-composition. What should have been cut
   and was not.
4. **The edges.** Left margin, right margin, viewport edge, the bottom of each section.
5. **Interactive states**, one control at a time: hover, focus-visible, active, disabled,
   loading, error.
6. **Data states**: empty, one item, long set, partial, stale.
7. **The failure paths**: a wrong form value, a failed request, a slow network, a long word,
   a missing image, an unknown route.
8. **The keyboard walk**: Tab from the top to the last control, then Shift+Tab back. Escape
   from every layer.
9. **Reduced motion and 200% zoom**, both switched on together.
10. **The brief**, read again line by line against the page.

---

## 4. The screenshot rule

- Minimum: **1440×900 and 390×844**, full page, real content, fonts loaded, images loaded.
- Add 320px and 1920px for any page with a grid, a table or a hero that uses viewport units.
- Screenshots use the real copy and the real data. A screenshot with placeholders proves
  nothing about the layout.
- Read the screenshot after you take it. A screenshot you did not look at is not evidence.
- For a component or state matrix, capture each state, not the default with a note.
- For motion, capture the start, the mid-point and the end, or a short recording. A still of
  a moving thing verifies nothing.
- If you cannot take a screenshot in this environment, say so and describe what you inspected
  in the source instead. Never imply a render you did not see.

---

## 5. Console and network

- No errors or warnings caused by this change. Third-party noise is named as third-party.
- No failed requests, no 404 on a font, an image, a favicon or a source map.
- Fonts load without a visible reflow. If a fallback face has different metrics, add
  `size-adjust`, `ascent-override` or a matched fallback.
- Images carry `width` and `height` or `aspect-ratio`, so the layout reserves space.
- No request for an asset that is not used, and no 2MB hero image where 300KB would do.
- The first screen appears under a slow-4G profile (562.5ms latency, 1.6Mbps down, 4× CPU
  throttle) in a time you can name.
- The page works with images blocked, and the core content works without JavaScript if the
  page is content-led.

---

## 6. Two output formats

### A. Findings table — for a review

Use one table, one row per issue, sorted by severity. Then a short verdict.

| Severity | Domain | Location | Before | After | Why |
|---|---|---|---|---|---|
| HIGH | Accessibility | `Hero.tsx:41` | `<div onClick>` opens the menu | `<button aria-expanded>` | Keyboard path and a real name |
| MEDIUM | Type | `globals.css:12` | body 15px on mobile | 16px | Safari zoom, body floor |
| LOW | Polish | `Footer.tsx:8` | copyright hardcoded 2024 | computed year | Stale year is a residue tell |

Severity: **HIGH** blocks a task, misleads, hides content, risks data loss, or fails a law.
**MEDIUM** harms comprehension, efficiency, adaptation or consistency. **LOW** is polish.
Inside a severity, rank by reach: a token or shared-component fix outranks the same symptom
in one leaf.

Escalate to HIGH on sight, regardless of how small the surface: no accessible name · no
visible focus · pointer-only path · reduced motion ignored · clipped or unreachable at 320px
or 200% zoom · failing contrast pair · meaning by colour alone · destructive action with no
confirm or undo · truncation with no way back · an error naming no recovery.

Cap the list at 15 findings. "No findings" is a real result. A review is read-only unless the
user also asked for fixes.

### B. Delivery report — after a build

Short prose, five lines, in this order:

1. What was built: concept, mode, direction, device.
2. The system: type pairing, palette tokens, spacing scale, motion tokens.
3. What was verified: the phases run and the viewports seen.
4. What was not verified, and why.
5. What was cut deliberately, and the one thing to do next.

Never open with "Done", "Fixed" or "It works". Say what you built, then what you saw.

---

## 7. Verdicts and the honest gap

Two verdicts only: **Block** and **Approve**.

- **Block** when any law fails, when a HIGH finding is open, or when a domain was not
  inspected.
- **Approve** only when every phase was inspected and every earlier finding is closed.
  Approval cannot cover an uninspected domain, an unrun check, or a state you did not open.

**Not verified** is a first-class result. Use it for: a render you could not look at, a
device you do not have, a screen reader you did not run, a network profile you did not
throttle, a motion feel you judged from code. Do not convert missing evidence into a pass.

Two more honest limits, stated with the verdict:

- A clean craft review says the page is well made. It does not say it will work, convert or be
  worth building.
- A finding needs a failure you can show. A consistent convention you would have done
  differently is a preference; the same detail done two ways inside one project is a finding.

---

## 8. Pre-delivery checklist

1. Both screenshots taken and read: 1440×900 and 390×844.
2. No overflow, no clipping, no overlap at 320px or at 200% zoom.
3. Every contrast pair measured on the rendered background.
4. Keyboard: full walk, visible focus, every layer dismissible.
5. Every control has the states the code can reach; every data view has empty, loading and
   error.
6. Reduced motion shows the final state; one authored moment only.
7. No console error, no failed request, no layout shift after fonts.
8. Real copy everywhere: no placeholder, no invented fact, one name per thing.
9. The brief is fully covered, and what was cut is named.
10. The report says what was checked, what was not, and does not claim a render you did not
    see.

---

## 9. Check

1. Phases run in order, 1 to 10, with the failing phase named if any.
2. Every viewport in the matrix opened, including both sides of each breakpoint.
3. Screenshots exist, are real, and were read.
4. Console and network clean.
5. Findings table or delivery report written, in the right format.
6. Every finding has severity, location, before, after and why.
7. Every unrun check marked **Not verified**.
8. Verdict is Block or Approve, and it matches the evidence.
9. No claim about a screen or state you did not open.
10. Canonical values were judged against `craft-floor.md`, not personal taste.
