# Governance

Governance helps a design system evolve without making change needlessly slow. Match process to the system's size, risk, number of consumers, and release model; a one-product team does not need the same ceremony as a multi-platform library.

## 1. Ownership and contribution

Clarify who makes decisions and where consumers can report friction. Ownership may be centralized, federated, or hybrid. A single maintainer can be sufficient for a small system; several products may need shared foundation ownership and domain-level contributions.

Document only roles and review steps that help people understand decisions. State who can propose a change, who reviews compatibility, and how exceptions are handled.

## 2. Proposing changes

A proposal is useful when a change has broad reach, changes a public API, alters an established pattern, or requires migration. A small fix, documentation update, or local addition may only need ordinary code review. Let the repository's contribution process define the exact path.

For significant changes, record:

- the problem and affected consumers;
- the proposed behavior and design rationale;
- alternatives and trade-offs;
- compatibility or migration needs;
- verification and rollout plan.

A changelog, before/after images, or a decision log can help when users and maintainers need that evidence. Do not require them for every edit if the project has a lighter process.

## 3. Review and verification

Choose checks based on the changed surface and risk. They may include design-token use, relevant states, rendered contrast, keyboard and focus behavior, supported themes, localization, reduced motion, tests, documentation, or visual comparison. Verify only applicable requirements; state what could not be checked rather than treating absence of evidence as a pass.

An implementation-specific review checklist is useful when it prevents real regressions. Avoid requiring all themes, locales, states, or screenshots for a change that cannot affect them.

## 4. Versioning and compatibility

Use the repository's versioning model. Semantic Versioning can help for a published package with a defined public API: compatibility-impacting changes, additive features, and fixes have different version implications. A design-only change may not map neatly to package semantics; document its impact on consumers instead of forcing a version table.

For a breaking or migration-heavy change, identify affected consumers and offer an alias, migration note, codemod, or staged rollout when useful. Deprecation should communicate the replacement and expected timeline when one is known. Removal timing depends on the team's release policy and actual usage.

## 5. Theming and documentation

Document which roles can vary across themes and which are intentionally shared. Test relevant surfaces, states, contrast, and assets in supported themes where the change affects them. Dark mode may remap semantic roles; do not assume simple inversion. Theme switching should have a clear source of truth consistent with the application, whether system preference, user choice, or both.

Documentation can be code-generated, hand-maintained, or split between sources. Define which is authoritative and keep the rendered docs aligned with implementation. Prioritize pages for components, patterns, and tokens that people actually use or need to discover.

## 6. Keep the system useful

Monitor real workarounds, duplicate patterns, unused tokens, and contribution friction. Remove or consolidate unused pieces when consumers and migration impact are understood. A local exception can reveal a gap in the system; it is not automatically misuse.

## Check

1. Does ownership match the number of teams and consumers?
2. Is review effort proportional to risk and change reach?
3. Are compatibility and migration considered for public changes?
4. Are accessibility, theme, and localization checks tied to the changed behavior and applicable requirements?
5. Is the source of truth for tokens and documentation clear?
6. Do governance rules make the system more useful rather than adding ceremony?
