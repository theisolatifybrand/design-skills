# Discovery and brief

Use discovery to reduce consequential uncertainty, not to run an interview by rote. The prompt, existing code, product copy, supplied assets, and project documentation are all evidence. Inspect them before asking the user to repeat information.

## 1. Read, then ask

Establish the artifact, audience, task, constraints, and desired outcome from what is already available. Ask only about unknowns that would materially change the design or implementation and cannot be inferred safely. Usually one to three focused questions are enough; a complete brief may need none.

| Request/evidence | Useful next step |
|---|---|
| Clear brief or detailed reference | Confirm interpretation briefly and proceed |
| Existing project or screenshot | Inspect it; ask what to preserve only if unclear and consequential |
| Vague request with no code or context | Ask about audience, goal, and any strong keep/avoid constraints; offer sensible assumptions |
| User says “you decide” / “just build it” | Make a useful pass; state only consequential assumptions |
| Design-only exploration requested | Present options at the requested fidelity; do not start implementation prematurely |
| High-impact or irreversible decision is unclear | Ask before committing to it |

Do not require a fixed number of rounds, force a response before reversible work, or ask a question whose answer is available in the files or prompt. Batch questions to reduce interruption. If the user wants a quick iteration, keep discovery especially light.

## 2. Useful brief fields

Collect what matters; fields are a checklist, not a form that must be filled in.

- **Audience and situation:** who is here, what they already know, and what they need.
- **Primary job:** what should become easier, clearer, safer, or more compelling?
- **Brand and product constraints:** what must remain recognizable or compatible?
- **Content and evidence:** supplied copy, actual proof, known facts, unknowns.
- **References:** what quality is valued—composition, tone, material, pace, information density—not merely “make it like this.”
- **Environment:** framework, supported devices, accessibility needs, browser, performance, timeline, CMS, or other real constraints.
- **Risk and consequence:** what can go wrong, and what needs familiar or conservative behavior?

For existing products, establish context from the code and design system first. Do not invent a business, customer, founding year, metric, testimonial, certification, or proof point to make a mockup feel complete. For a clearly fictional exercise, mark invented content as illustrative.

## 3. Choose the smallest useful clarification

A good question is specific, neutral, and tied to a decision. Explain a default when it helps the user answer quickly.

| Uncertainty | Better question |
|---|---|
| Action is unclear | “What should someone be able to do first on this screen?” |
| Brand must be preserved | “Which existing elements are non-negotiable—logo, type, colors, copy, or layout?” |
| Reference is supplied | “Which qualities should carry over, and what should remain distinct?” |
| Trade-off affects scope | “Should I prioritize a quick implementation in the current system or explore a larger redesign?” |
| Technical constraint matters | “Are there devices, browsers, or platform requirements this has to support?” |

Avoid leading the user toward a preferred style, asking abstract questions that are hard to answer, or turning every yes/no into a forced follow-up. Offer two or three distinct options only when options clarify a real choice; recommend one and give the reason.

## 4. Capture assumptions without ceremony

When proceeding with uncertainty, state assumptions that could materially alter the result. Keep them short and distinguish assumptions from facts. Avoid listing obvious implementation defaults.

```text
Assumption: this screen should follow the existing account-area visual system.
Unknown: the final customer proof has not been supplied, so I left the proof slot out.
```

Never wait for confirmation just because an assumption exists if the change is reversible and the user asked you to proceed. Ask when the unresolved choice is costly, risky, or hard to undo.

## 5. Asset and reference handling

- Inspect supplied assets and current product surfaces before replacing them.
- Preserve official marks, product UI, copy, and licensed assets unless the user requests otherwise.
- Do not counterfeit a real product, logo, screenshot, person, or endorsement with generated or hand-drawn substitutes.
- If imagery is missing, choose a truthful alternative: typography, neutral placeholder clearly labelled for a prototype, user-approved sourcing/generation, or omit the image.
- References are not permission to reproduce another brand's distinctive composition, copy, assets, or identity. Extract general qualities and create an original solution.
- Do not transmit private assets or history to external services without authorization; follow the host's service/tool workflow before choosing an external provider.

## 6. Turn evidence into a plan

A one-paragraph read or a compact plan is useful for broad work. Keep it proportional to scope:

```text
Goal: <user need>
Preserve: <brand/project invariants>
Direction: <chosen approach and why>
Trade-off or assumption: <only if consequential>
```

For a small fix, skip this and implement. For a large redesign, align the plan with the user's requested process before making expensive or irreversible changes.

## Check

1. Did I inspect the prompt, repository, and supplied assets before asking?
2. Are any questions necessary to decide scope, preserve the brand, or avoid meaningful risk?
3. Did I avoid inventing facts, proof, or a customer profile?
4. Are assumptions plainly labelled and proportionate?
5. Does the amount of discovery match the size and reversibility of the work?
