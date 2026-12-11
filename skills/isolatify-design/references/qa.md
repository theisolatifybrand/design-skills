# QA gate

Run this before you say the page is done. A failed check is a fix, not a caveat.

## 1. Viewports

| Viewport | What to check |
|---|---|
| 1440×900 | The design frame. Every element in place, no overlap. |
| 768×1024 | Tablet portrait. Mobile layout scaled up, centred column. |
| 390×844 | Phone. Nothing leaves the viewport, body ≥ 15px, taps ≥ 44px. |
| 1920×1080 | Wide desktop. No stretched type, no lonely content. |
| 320×568 | Small phone. Long words, buttons, nav. |

For each: screenshot, then read the screenshot. Do not assume.

## 2. Layout

- [ ] No element overlaps another unless the overlap is intentional and legible.
- [ ] No horizontal scrollbar.
- [ ] No text clipped by a container, an image or the viewport edge.
- [ ] Long words and long headlines wrap or scale without breaking the layout.
- [ ] Sections are the intended height; no accidental gaps or double margins.
- [ ] Fixed elements do not cover content at any scroll position.
- [ ] The page still works with images blocked.

## 3. Type

- [ ] Body ≥ 16px desktop, ≥ 15px mobile.
- [ ] Measure 45–75 characters.
- [ ] Five sizes maximum.
- [ ] Display type set by cap height, not guessed.
- [ ] No orphan words on their own line.
- [ ] Fonts load without a visible layout shift.

## 4. Colour and contrast

- [ ] Body text ≥ 4.5:1 on its real background.
- [ ] Large display ≥ 3:1.
- [ ] Focus ring ≥ 3:1 against both the element and the page.
- [ ] One accent, ~5% of surface.
- [ ] Grayscale test: hierarchy survives.
- [ ] Dark stage is not pure black; light text is not pure white.

## 5. Interaction

- [ ] Every interactive element has hover, focus-visible and active states.
- [ ] Keyboard: tab order is logical, focus is always visible, no traps.
- [ ] Buttons are buttons, links are links.
- [ ] Forms: labels, errors, success, disabled.
- [ ] Empty, loading and error states exist where data is involved.
- [ ] No dead links, no `href="#"` on a real action.

## 6. Motion

- [ ] One choreographed moment; everything else is quiet.
- [ ] Motion reverses when scrolling up.
- [ ] `prefers-reduced-motion` removes autoplay, float and parallax.
- [ ] No animation blocks the first read.
- [ ] 60fps on a laptop; ≥ 50fps on a mid-range phone.
- [ ] Tab hidden pauses the loop.

## 7. Content

- [ ] No lorem ipsum, no "Your Brand", no placeholder names.
- [ ] No invented statistics or testimonials.
- [ ] Headline states the idea in ≤ 6 words.
- [ ] CTA is a verb + object.
- [ ] Microcopy explains what happens next.

## 8. Technical

- [ ] No console errors or warnings you caused.
- [ ] No failed network requests.
- [ ] Images have width/height or aspect-ratio (no layout shift).
- [ ] Images have alt text; decorative images are empty alt.
- [ ] Page has a title, a description and a lang attribute.
- [ ] Works with JavaScript disabled for the core content, if the page is content-led.
- [ ] Reduced data / slow 3G: the first screen still appears in under 3s.

## 9. The read-back

Open the page and read it as a stranger:

1. What is this?
2. Who is it for?
3. What should I do?
4. Why should I believe it?

If any answer is unclear in the first screen, fix the first screen.

## 10. Report

When you deliver, state:

- what you checked and saw,
- what you could not check (and why),
- what you deliberately cut,
- the one thing you would do next with more time.

Never write "looks great" about something you did not look at.
