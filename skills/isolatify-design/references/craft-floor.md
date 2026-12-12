# Craft floor: requirements, constraints, and heuristics

This file is a reference, not a universal visual recipe. Separate external requirements (such as a cited WCAG criterion), project/system constraints, and craft heuristics. Check the applicable standard and context; do not turn preference into law.

## How to classify a check

| Kind | Meaning | How to use it |
|---|---|---|
| **Requirement** | A stated product/platform contract, applicable law, or cited accessibility success criterion | Name its source and scope. Verify the relevant behavior; report failure accurately. |
| **Constraint** | An established project token, brand rule, component API, or explicit brief | Preserve unless the requested change requires revisiting it. Explain conflicts. |
| **Heuristic** | A useful default whose value depends on content, audience, medium, and intent | Apply when it helps. Depart freely with a reason grounded in the work. |

A checklist item with a number is not automatically a standard. WCAG conformance depends on the criterion, level, exceptions, and full page/process scope. This file is not a legal certification.

## Accessibility: apply the correct criterion

| Topic | Grounded guidance | Classification |
|---|---|---|
| Text contrast | WCAG 2.2 SC 1.4.3: 4.5:1 for normal text; 3:1 for large text (at least 24 CSS px regular or about 18.66px bold); listed exceptions apply. AAA SC 1.4.6 uses 7:1 / 4.5:1. | Requirement when claiming that conformance level |
| Non-text contrast | WCAG 2.2 SC 1.4.11 requires 3:1 for visual information necessary to identify UI components/states and meaningful graphical objects, against adjacent colors; exceptions apply. This does not make every decorative border/chart line subject to the same rule. | Requirement when applicable |
| Color meaning | Do not use color as the only visual means of conveying information, indicating an action, prompting a response, or distinguishing an element (SC 1.4.1). | Requirement |
| Target size | WCAG 2.2 SC 2.5.8 AA minimum is 24×24 CSS px or sufficient spacing, with exceptions. SC 2.5.5 AAA uses 44×44 CSS px with exceptions. Larger targets are often a strong usability choice, especially for touch. | Requirement at claimed level; larger size is heuristic |
| Keyboard | Ensure functionality is operable through keyboard interface where the applicable WCAG criteria require it; no keyboard trap (2.1.1, 2.1.2). | Requirement |
| Focus | Focus is visible (2.4.7 AA); focused components are not entirely obscured by author-created content (2.4.11 AA). A 2px ring and offset are implementation choices, not mandated values. | Requirement plus implementation heuristic |
| Reflow/zoom | WCAG 2.2 SC 1.4.4 requires text resize to 200% without loss; SC 1.4.10 reflow at 320 CSS px width (or equivalent) without two-dimensional scrolling except for content that requires it. Test the actual applicable conditions. | Requirement |
| Motion | Respect the operating-system reduced-motion preference and avoid nonessential motion when possible. WCAG has specific criteria for moving content and interaction-triggered animation (2.2.2 A, 2.3.3 AAA); “all motion must stop” is not a blanket WCAG rule. | Requirements where applicable; reduced-motion support is strong practice |
| Semantics/names | Use native controls and programmatic names/roles/states appropriate to the interaction. Check relevant WCAG criteria rather than relying on visual appearance. | Requirement when applicable |

For a conformance claim, identify the WCAG version/level, scope (page or process), and testing basis. Do not imply that automated checks alone establish conformance.

## Craft heuristics (adapt to the work)

| Concern | Useful starting point | How to judge |
|---|---|---|
| Type | Comfortable body text, clear hierarchy, suitable line-height and measure | Check actual font metrics, content, language, zoom, and viewport. 16px is common, not a universal minimum. |
| Typography system | A compact scale and a small set of families can improve consistency | Add typefaces/sizes when the product or language benefits; avoid arbitrary sameness. |
| Spacing | Reuse a coherent scale where one exists | Preserve project tokens; visual rhythm and grouping matter more than obeying one numeric scale. |
| Color | Use role-based tokens and a coherent palette | Number of colors/accent coverage is art direction, not a quality or accessibility metric by itself. |
| Layout | Align and group related content; manage reading length | Centering, asymmetry, whitespace, and grid breaks are choices, not defects by default. |
| Shape/depth | Use radii, borders, and shadows consistently | Multiple or single radii can both be right; shadows need not share a fictional physical light source in every style. |
| Motion | Give motion a purpose, keep it interruptible, and test preference/fallback paths | No universal count or duration; static can be best. Prefer compositor-friendly properties when suitable, not as an absolute ban on other animation. |
| Responsive behavior | Preserve task, content, and hierarchy across widths and input modes | Test real breakpoints and content; no fixed device list fits every product. |
| State coverage | Design states the code/product can actually reach | Avoid imaginary states, but do not omit likely empty, loading, failure, or success paths. |

## Verification notes

- Identify the applicable standard/criterion or project token before calling something a failure.
- Measure rendered color pairs when contrast is in scope; declared token pairs may be composited, translucent, or layered.
- Test behavior at real zoom and viewport conditions; do not infer it solely from CSS values.
- Name heuristic findings as heuristics and state the user impact or system inconsistency.
- A standards check is not a full audit unless the full applicable scope was reviewed.
