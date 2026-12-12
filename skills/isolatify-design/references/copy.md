# Copy

Interface copy is part of the design. It should help the intended reader understand, decide, and act while sounding like this product—not like a generic style guide. For substantial voice, landing-page, or microcopy work, use the companion `isolatify-copy` skill and its references. The checks here are prompts, not banned-word or fixed-format rules.

## 1. Start with context

Use the brief, existing product language, audience, locale, and the actual interface. Preserve established terminology unless it is confusing, inaccurate, or the user asked for a change. Ask about missing facts only when they materially affect the copy; otherwise state an assumption, omit unsupported claims, or label sample data clearly.

## 2. Improve the message

- Make the headline quickly communicate the useful idea, offer, or next step. A category, concrete fact, question, position, or invitation can all work when it fits.
- Organize longer copy around the reader's likely questions. A landing page may need evidence, cost, limitations, or objections; a focused interface change may need one label.
- Put evidence near the claim it supports. Never invent metrics, customers, quotes, awards, or product capabilities.
- Prefer clear terms and purposeful details over vague filler. Keep adjectives, repetition, humor, fragments, or a deliberate refrain when they serve the voice.
- Keep sections, sentence lengths, and page structures varied only where variation helps comprehension or expression; uniformity and asymmetry are both valid choices.

## 3. Make actions understandable

Use labels that make sense in their context. “Save draft” may be clearer than “Submit,” but established platform language, constrained space, and surrounding context matter. Link text should communicate its destination when it may otherwise be ambiguous. Use a real accessible label for form controls; placeholders are supplemental examples or hints, not a substitute for labeling.

Write useful loading, empty, error, success, and confirmation messages for states the product can reach. Explain what happened and what the person can do next when that is helpful. Choose apology, reassurance, punctuation, and confirmation based on the moment and product voice—not a blanket rule.

For irreversible or consequential actions, use the recovery or confirmation pattern appropriate to the risk. A reversible action may be better served by undo. Do not add confirmation friction without a reason.

## 4. Review without flattening the voice

Stock phrases, abstract adjectives, repeated slogans, contrast templates, polished testimonials, and over-neat sets of numbers can be useful clues during review, not automatic defects. Flag them only when the actual wording is vague, unsupported, repetitive, misleading, or mismatched to the brand. Preserve client wording and intentional voice; correct errors without silently rewriting identity.

Remove visible residue such as unresolved template tokens, lorem ipsum, TODO markers, or accidental Markdown. Do not call copy “AI-written” based on style alone, and do not assign a numeric “slop score.” Show the specific string, its reader impact, and a proportionate alternative.

## 5. Implementation details

Use locale-aware formatting APIs for dates, numbers, currencies, lists, and pluralization when building localized UI. Avoid assembling translated sentences from fragments unless the localization system explicitly supports it. Test actual wrapping at relevant widths and languages; do not rewrite expressive copy merely to satisfy an arbitrary line shape.

## Check

1. Is the main idea understandable to the intended reader?
2. Are claims and examples supported, or clearly identified as illustrative?
3. Is the terminology consistent where it names the same thing, without erasing real distinctions?
4. Do controls and messages help people understand the action or recover from a problem?
5. Does any wording actually weaken clarity, trust, or the product's voice—or is it merely a stylistic preference?
6. Are relevant locale formatting, labels, and rendered wrapping checked or marked unverified?
