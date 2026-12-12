# Governance

This file decides who may change the system, how a change is proposed and reviewed, how it is
versioned, and how something is retired. Without it, a system drifts back into hardcoded hex
within two quarters.

## 1. Ownership

| Model | Shape | Fits |
|---|---|---|
| **Centralised** | One team owns every token and component | One product, or a strict brand |
| **Federated** | Each product team owns its own components | Many products, loose brand |
| **Hybrid** | A core team owns foundations and primitives; product teams own domain components | The common answer |

Name the roles in writing:

- **Owner** — decides what enters the system and what leaves it.
- **Maintainer** — reviews and merges changes, triages bugs.
- **Contributor** — proposes and builds changes.
- **Consumer** — uses the system and reports friction.

A system with no named owner has no system. The owner can be one person.

## 2. How a change is proposed

Two paths, with a stated threshold:

| Change | Path |
|---|---|
| Bug, typo, documentation, a missing state on an existing component | Pull request, one maintainer review |
| New token, new variant, visual change to a shipped component | Pull request plus a maintainer and one consumer review |
| New component, renamed or removed token, breaking API change, theme change | RFC first: problem, proposal, migration path, before and after, cost, alternatives |

The RFC is short: one page, five headings. It exists so the decision is written down, not to
add ceremony.

Every accepted change gets a changelog line in the same pull request. A visual change carries
a before and after image.

## 3. Review before merge

Run this gate on every change. It is the same floor as the design skill.

- [ ] Tokens only: no raw hex, `rgb()`, `hsl()` or off-scale `px` in a component.
- [ ] Every state the component can reach is rendered and specified.
- [ ] Contrast measured on the rendered pairs, not the declared ones.
- [ ] Focus visible at 3:1; keyboard path complete; names present.
- [ ] Light and dark both checked; both themes render the component.
- [ ] Longest string, pseudo-locale and RTL checked.
- [ ] Reduced motion path present.
- [ ] Documentation page updated, with the state matrix.
- [ ] Changelog entry, and a deprecation note where something is replaced.
- [ ] No unrelated refactor in the same change.

A review that could not run a check says "Not verified". It never counts a missing check as a
pass.

## 4. Versioning

Version the system like a library.

| Change | Version |
|---|---|
| Bug fix, documentation, internal refactor | Patch |
| New component, new token, additive prop, new variant | Minor |
| Renamed or removed token, removed prop, changed default, visual change that alters layout | Major |

Rules:

- A breaking change is announced before it ships, with the migration path.
- One breaking change per release, where possible, so a consumer can absorb it.
- Pin consumers to a version range and let them upgrade deliberately.
- The changelog names the token or component, the reason, and the replacement.

## 5. Deprecation

Never delete in silence.

1. **Mark.** Add the deprecation in code and in the docs, with the replacement named.
2. **Announce.** Changelog line plus a note to consumers, with the removal version.
3. **Offer the path.** A codemod where the change is mechanical, a recipe where it is not.
4. **Wait.** Keep the old path for the window the team agreed — a release train, not a date
   nobody controls.
5. **Remove.** In its own release, with the count of remaining consumers stated.

A deprecated thing without a forward pointer is a trap, not a deprecation.

## 6. Themeable and fixed

Publish which tokens a theme may change and which it must not.

- **Themeable:** surface, text, border, accent and status roles; radius scale; density.
- **Fixed:** spacing scale, type scale, motion durations, the focus ring's contrast
  requirement, the touch target floor.

Every component is tested in every theme before merge. Dark mode is a role swap with
re-measured contrast, never an inversion. Themed images are provided, not filtered.

One switching mechanism only: `prefers-color-scheme`, or a `.dark` class with `color-scheme`,
or `light-dark()`. Never a mix.

## 7. Documentation as the source of truth

- One index, one page per token family, one page per component, one page per pattern.
- The token file generates the docs; hand-editing the generated file is a defect.
- Every rule has an example. Every exception is written next to the rule it breaks.
- A component with no page is not in the system, whatever the folder says.
- Decisions go in a short decision log: date, decision, reason, alternatives. Future readers
  need the reason more than the decision.

## 8. Keeping it honest

- Count adoption each release: screens using semantic tokens, components still holding raw
  values, components used by nobody.
- Delete unused tokens and components. An unused ramp is a decision nobody made.
- Re-audit contrast, focus, states and both themes on a fixed cadence — each major release is
  enough.
- Treat a consumer's workaround as a finding about the system, not about the consumer.
- The system serves the product. When it blocks a real need, extend it in one deliberate
  change, rather than letting a local fork appear.

## Check

1. An owner, a maintainer and a contribution path are named in writing.
2. The RFC threshold is written down and used for breaking changes.
3. Every merge runs the review gate, including both themes and the longest string.
4. Versioning follows the patch / minor / major table, with one breaking change per release.
5. Every deprecation names a replacement and a removal version.
6. Themeable and fixed tokens are published; every component is tested in every theme.
7. One theme-switching mechanism, and dark mode re-measures every pair.
8. The docs are generated from one source, and every component has a page.
9. A decision log holds the reason, not only the decision.
10. Adoption is counted each release, and unused tokens are deleted.
