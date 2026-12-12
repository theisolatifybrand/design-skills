# Avoiding generic defaults

This reference helps identify choices that may have been made by habit rather than by the brief. It is a diagnostic aid, not a blacklist. Any pattern below can be deliberate and effective; judge the combination, execution, audience, and product context.

A design feels generic when its major decisions could be swapped into many unrelated products without changing their meaning. The remedy is not novelty for its own sake. Ground the work in the user's actual content, audience, assets, product behavior, and existing identity.

## 1. Questions to ask

| If you notice… | Ask… | Possible response |
|---|---|---|
| A familiar palette, typeface, gradient, glass effect, or card style | Does it fit the brand, content, and medium, or is it standing in for a decision? | Keep it if it supports the direction; otherwise derive a more specific choice from the project. |
| A centered hero, split layout, bento grid, or three-card row | Does this structure clarify the content and task? | Keep or change the structure based on hierarchy and evidence—not a ban on a layout pattern. |
| Repeated labels, section numbers, icons, badges, or metadata | Do these carry useful information or help people navigate? | Remove decoration that duplicates meaning; retain real categories, sequence, or status. |
| Similar sections or identical cards | Is consistency helping comparison, or making unlike content feel equally important? | Preserve consistency where it helps; vary composition where content calls for it. |
| A stock slogan, abstract adjective, tidy metric strip, or testimonial | Is it specific, truthful, and in the product's voice? | Support it with real evidence, rewrite it, label it as sample, or remove it. |
| Animation, parallax, 3D, or hover effects | What does it communicate, and does it improve the task or experience? | Keep useful motion with appropriate controls and fallbacks; simplify decorative or disruptive effects. |
| A familiar framework style or default component | Is it an accepted product convention or an unexamined visual default? | Reuse when it serves consistency and usability; tailor only what needs distinction. |

## 2. Common clusters worth checking

These combinations often look interchangeable when chosen without regard to context:

- A warm off-white background, high-contrast serif, and earthy accent used as a pre-made “editorial” identity.
- Near-black surfaces, neon accent, mono labels, and grids used as generic “developer-tool” styling.
- Identical rounded cards, soft shadows, a gradient wash, and a three-column feature grid regardless of content.
- Eyebrow labels, middle-dot metadata, fragment headlines, and arrows repeated as decoration.
- Generic placeholder brands, invented figures, fabricated endorsements, or polished demo content that looks real.
- The same voice, page structure, CTA, motion, or visual motif reused across unrelated audiences.

None is a defect by itself. Look for interchangeable stacking, unsupported claims, poor hierarchy, or a mismatch with the product. A recognizable design convention may be the best choice.

## 3. Copy review prompts

Check for unsupported specifics, empty claims, repeated stock phrases, default character or company names, invented testimonials, and unfinished interface states. Treat words such as “seamless,” “innovative,” “powerful,” or “world-class” as prompts to inspect meaning—not as banned vocabulary. A phrase may be precise, established, or intentionally part of the brand voice.

Never invent product facts, people, metrics, customer quotes, awards, or capabilities. Mark fictional data as illustrative. Preserve the client's deliberate phrasing and identity. For detailed copy methods, use `isolatify-copy`.

## 4. Functional and craft checks

- Search rendered pages for visible placeholder tokens, TODOs, accidental Markdown, or lorem ipsum.
- Check whether meaningful actions, status, hierarchy, and content survive at supported widths, zoom, and input methods.
- Check the actual contrast pairs and keyboard/focus behavior when accessibility is in scope; cite the applicable criterion rather than treating a style preference as a requirement.
- Keep motion understandable and non-disruptive, including a suitable reduced-motion path where relevant.
- Use project tokens and components when they fit. A deviation can be justified; unexplained drift can make a product feel less coherent.
- Avoid fixing a problem by layering on more effects before testing whether removing or simplifying something would work.

## 5. Report findings fairly

For each finding, identify the location, what is observable, why it matters to this product or reader, and a proportionate fix or option. Separate factual/functional/accessibility issues from visual preferences. Do not guess who authored the work, infer intent from appearance, or give a numeric “AI slop” score. On an audit-only request, report rather than redesign.

## Check

1. Which choices are grounded in this product, audience, task, or supplied evidence?
2. Do any repeated patterns obscure the content or make distinct things feel interchangeable?
3. Are claims and sample details truthful and clearly framed?
4. Does every visual or motion treatment have a useful role, or could a simpler treatment do better?
5. Are findings tied to observable impact, with standards and preferences distinguished?
