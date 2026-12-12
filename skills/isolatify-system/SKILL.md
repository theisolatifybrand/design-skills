---
name: isolatify-system
description: "Build, audit and extend a design system: tokens, components, icons, themes, localisation and governance. Use when the user asks for design tokens, a component library, theming, dark mode, 'make it consistent', 'our buttons are all different', 'set up our design system', 'document this component', an icon set, RTL or localisation, Figma variables, Storybook, a handoff, or a migration away from hardcoded values. Inventories what exists, recommends an appropriately scoped token model, specifies relevant behavior and states, and reports what changed, what was migrated and what was not verified."
license: MIT
compatibility: "Any agent that reads SKILL.md (Claude Code, Codex, Cursor, Windsurf, Antigravity, Copilot, Gemini CLI, Muse and more). No runtime dependency."
metadata:
  version: "3.0.0"
  author: "Isolatify"
  homepage: "https://github.com/theisolatifybrand/design-skills"
---

# Isolatify System

A design system is more than a component library: it helps a team make recurring decisions consistently, without freezing choices that should stay specific to a product or context.

This skill helps build and repair that set: tokens with coherent names, components whose
relevant behavior is documented, icons that belong together, themes that avoid unnecessary
component edits, text that survives translation, and governance proportionate to the system.

**The system serves the product.** A system that is beautiful and unused has failed. Start
from what the product already ships, not from a blank folder.

Consult the design skill's `craft-floor.md` when a visual token decision needs that guidance;
use existing product and platform conventions where they are more appropriate.

---

## 0. Inventory before changing

Inspect the existing code, tokens, components, and docs before proposing system changes. Ask only for ownership, migration, or platform information that cannot be learned from the repository and would affect the plan. Do not block a focused, reversible fix on a formal interview.

| Ask | Why it changes the answer |
|---|---|
| What exists today? Tokens, a Figma file, a component folder, a brand doc? | A system is extended, not replaced, unless the user says replace |
| Who owns it and who consumes it? | One product, five products, an agency handoff |
| What breaks most often? | The complaint names the first fix |
| Which platform? Web, React Native, both, email? | Token names stay, implementation does not |
| Is there a brand document or only screenshots? | Screenshots give values, not rules |
| What is the migration budget? | A piecemeal migration needs a different plan from a greenfield build |

Use the inventory to scope the work. Ask only about unknowns that materially change the recommendation; bundle related questions when useful. If the repository is available, inspect it before asking what the code can answer and summarize relevant findings. If the user asks you to proceed, state consequential assumptions briefly and build. For a migration, assess consumers, compatibility, and rollback before renaming or removing existing tokens; aliases or staged changes can help, but the sequence should fit the project's release process.

---

## 1. System principles

These are maintainability heuristics, not universal constraints. Adapt them to the product's scale, platform, brand, and delivery needs; distinguish project conventions from accessibility or technical requirements.

1. **A clear seam.** A primitive → semantic → component model is a useful default when it
   makes change safer. Smaller systems may need fewer tiers; document any deliberate exception.
2. **Names describe purpose, not appearance.** `color-text-secondary`, not `grey-500`.
   A name that says how it looks breaks the moment the look changes.
3. **Consistent vocabulary.** Prefer one name per concept within a product. Treat apparent
   synonyms as findings to investigate; preserve distinctions that carry real meaning.
4. **Use tokens where they pay off.** Repeated or theme-sensitive values usually belong in
   tokens. A one-off value can be appropriate; do not create tokens without a reusable role.
5. **Specify relevant states.** Document the states users can reach and the exceptional
   states that matter. Avoid boilerplate states a component does not have.
6. **Specify behaviour, not appearance.** Anatomy, variants, props, states, interaction,
   edge cases, accessibility. A screenshot is not a spec.
7. **Prune carefully.** Remove unused tokens when they add maintenance cost and have no planned consumer; document deprecations before removal.
8. **Theme at the right layer.** Semantic aliases often make theming easier; choose a theme model that matches the implementation and re-check relevant contrast.
9. **Accessibility is part of the system.** Apply the criteria relevant to the product and stated conformance target. Token choices and implementation values are not themselves universal WCAG requirements.
10. **Migrate in small changes.** One component, one screen or one token family per change,
    with a before and after you can look at.

---

## 2. A three-tier model (when useful)

| Tier | Holds | Example | Who may use it |
|---|---|---|---|
| **1 Primitive** | Raw values, often by hue or scale | `--blue-600`, `--space-4` | Usually tier 2 |
| **2 Semantic** | Roles, by purpose | `--color-text-secondary`, `--space-inline-md`, `--radius-card` | Components, themes, as appropriate |
| **3 Component** | Component-specific values when useful | `--button-bg`, `--button-radius` | That component |

A naming grammar such as `{category}-{property}-{concept}-{variant}-{state}` can help; adapt it to existing platform and product conventions. Example semantic names:

```
color-text-primary
color-surface-raised
color-border-focus
space-stack-lg
radius-control-sm
duration-normal
ease-standard
```

Use the codebase's conventions for component names, props, CSS, and assets. See `references/tokens.md` for a flexible model and examples.

---

## 3. A useful order of work

A common sequence is to inventory first, then name and organize roles, specify shared components, document decisions, and migrate in bounded scopes. Adapt the order to dependencies, risk, and the user's request.

| Step | Do | Gate |
|---|---|---|
| 1 | **Inventory** the relevant tokens, components and conventions in the code and design files | A scoped, useful baseline |
| 2 | **Name** the roles the product actually needs, in its own vocabulary | Names are understandable and duplicates investigated |
| 3 | **Organize** reusable values into a model appropriate to the project | Reuse and theming needs are served without needless abstraction |
| 4 | **Specify** components where a shared contract is useful | Relevant states and behavior are clear |
| 5 | **Document** tokens, components and patterns in one place | A page a new hire can follow |
| 6 | **Migrate** a bounded scope at a time | Before/after evidence proportionate to risk; compatibility noted |

A focused change need not adopt a system-wide sequence.

Avoid combining unrelated migration and redesign work when it would make review or rollback harder. A coordinated change can be reasonable when the scope and validation plan are clear.

---

## 4. Tokens

Tokenise the values that recur, need theme support, or should change coherently. Common
families include colour, spacing, typography, radius, elevation, motion and layering; a small
product may need only a subset. Keep scales legible, but derive their size and values from the
product rather than adopting a fixed count.

Example scales and token names are in `references/tokens.md`. Treat them as starting points,
not requirements: choose values that fit the existing product, platform, typography and
measured contrast. A token system should reduce meaningful drift, not force a prescribed look.

Prefer semantic tokens for repeated or theme-sensitive values. A semantic tier is a common
place for theme overrides, but implementation may warrant exceptions. For supported themes,
check relevant contrast; export in DTCG format when a portable file is requested.

Method and tables: `references/tokens.md`.

---

## 5. Components

Use a consistent spec structure when it helps implementation and review. The following eight
sections are a useful full template; lightweight components can use a shorter spec:

1. **Overview** — what it is for, and what it is not for.
2. **Anatomy** — required and optional parts, named.
3. **Variants** — size, emphasis, layout. Variants are not states.
4. **Props API** — name, type, default, description, required.
5. **States** — relevant reachable states, with their visual and behavioral changes.
6. **Behaviour** — interaction, animation, responsive rules, edge cases.
7. **Accessibility** — role, keyboard, screen reader, focus management.
8. **Usage** — do and don't, content rules, related components.

Do not invent states with no user or system trigger. If a relevant state is missing from the implementation, identify it as a gap. Resolve overlapping states according to the component's expected behavior and platform conventions; there is no universal priority order.

Spec examples and optional state matrix: `references/components.md`.

When adapting a component from a public catalog, inspect its source or demo, license, dependencies,
responsive behavior, keyboard and assistive-technology behavior, and fit with the current system.
Prefer adapting its useful interaction over copying its styling. Do not claim a catalog MCP,
installation, or integration was used unless it was actually available and run; document any
required key or account access without placing credentials in source.

---

## 6. Icons

Use a coherent icon family and sizing logic suited to the product; 24×24 and `currentColor`
are common web defaults, not requirements. Provide an accessible name for meaningful actions,
hide decorative icons from assistive technology, and test directionality for RTL locales.

Selection, rendering, semantics, and accessibility considerations: `references/icons.md`.

---

## 7. Localisation

Plan for text expansion and writing-direction changes early. Expansion varies by content and
locale, so test with representative translated strings rather than relying on a universal
percentage. Use logical properties where appropriate and verify RTL, font coverage, and legibility in the target locales.

Directionality, script coverage, formatting, and localization checks: `references/localisation.md`.

---

## 8. Governance

Write down who owns the system, who may contribute, how a change is proposed, how it is
versioned, what is deprecated and when. Publish which tokens are themeable and which are
fixed. Test components in supported themes to a depth proportionate to the change and risk.

Ownership models, the RFC path, the deprecation policy and the review gate:
`references/governance.md`.

---

## 9. Workflow

| Concern | Check |
|---|---|
| Existing system | Inventory the relevant surfaces and conventions; state consequential assumptions |
| Structure | Choose names, token layers, scales, and component specs that fit the scope |
| Themes | Check supported theme pairs and behavior when themes are in scope |
| Implementation | Build or migrate in reviewable increments proportionate to risk |
| Accessibility | Check relevant keyboard, naming, focus, target, and contrast requirements |
| Localization | Test supported locales and directionality when in scope |
| Maintenance | Document decisions and compatibility changes where the team needs them |
| Report | State what changed, what was migrated, and what was not verified |

---

## 10. Reference files

| File | Use for |
|---|---|
| `references/tokens.md` | Token roles, layering options, theme mapping, and examples |
| `references/components.md` | Proportional component specifications, state coverage, and evolution |
| `references/icons.md` | Grid, stroke, sizes, naming, accessibility, RTL mirroring |
| `references/localisation.md` | Expansion, logical properties, RTL, CJK, formatting |
| `references/governance.md` | Ownership, RFC, versioning, deprecation, review |

Companion skills: `isolatify-design` for the craft floor and the visual decisions,
`isolatify-critique` to review a system or a surface against it, `isolatify-motion` for the
motion tokens.

---

## 11. Output contract

Report:

1. **What exists.** The inventory count: colours, radii, shadows, durations, components,
   and the drift you found (duplicates, near-duplicates, hardcoded values).
2. **What you changed.** Tokens added, renamed, aliased or deprecated. One line each.
3. **What you specified.** Components with a full eight-section spec, and the states that
   remain missing.
4. **What you migrated.** Which files or screens now use the semantic tier, and what still
   holds a raw value.
5. **What you could not verify.** Unrendered states, untested themes, untranslated locales,
   unmeasured pairs. Say "Not verified" — never convert a missing check into a pass.

Lead with the useful result and evidence; avoid claiming checks that were not performed.
