# Microcopy

This file decides the small strings: buttons, links, toggles, errors, empty states, loading,
confirms, placeholders and system messages. These strings carry more trust per word than the
hero does, and they are the ones most often left stock.

## 1. Buttons

Verb + object. The button says what happens, in the reader's words.

| Instead of | Write |
|---|---|
| Submit | Send application |
| OK · Yes · No | Keep draft · Delete draft |
| Get started | Start your free trial |
| Learn more | Read the pricing |
| Save changes | Save draft |
| Let's go | Create account |

Rules:

- One verb per action, used everywhere for that action.
- Never two buttons with the same verb for different outcomes.
- A destructive button names the object: "Delete project", not "Delete".
- A disabled submit button is not a validation strategy. Validate on submit and keep the
  button live, except for a type-the-name confirmation.

## 2. Links

A link names its destination. "Read the billing docs", not "here". Two bare "Learn more" links
on one page are a defect, because the reader cannot tell them apart.

- The link text must make sense read alone, out of context.
- Never use a URL as link text.
- No dead `#` links. No link that opens a page the label did not promise.
- Links navigate; buttons act. A control that acts is a button, styled and marked as one.

## 3. Toggles and settings

A toggle describes the state it turns on, not the state it turns off.

- "Send read receipts", not "Don't send read receipts".
- "Show my profile in search", not "Hide my profile from search".
- A setting that needs a paragraph of explanation is the wrong setting, or the wrong label.
- Group settings by the decision the user is making, not by the system that stores them.

## 4. Errors

An error is an instruction, next to the failure, with a stated fix and no blame.

| Rule | Example |
|---|---|
| Say what happened | "Unable to save. Check your connection and try again." |
| Say what to do | "Choose a password with at least 8 characters." |
| Show the format | "Enter a date as DD/MM/YYYY." |
| No blame, no apology, no "oops" | Never "You entered an invalid value" |
| No "successfully", no exclamation marks | "Report saved", not "Successfully saved!" |
| Name the object | "Delete 'Q3 report'?" not "Are you sure?" |

Placement and mechanics:

- Inline error below the field, linked with `aria-describedby`, field marked invalid.
- On a multi-error submit, move focus to the first invalid field and keep every entered value.
- Never validate before the user has had a chance to finish: validate on blur, and on submit.
- A failure that the user cannot fix says who can, and how to reach them.
- An error that names no recovery is incomplete, whatever its tone.

## 5. Empty states

An empty state orients and points forward. It answers: what will appear here, why it is empty,
and what to do next.

- One action, verb + object.
- A filtered empty state names the query and offers the exit: "No results for 'harvest'. Clear
  the filter."
- A first-run empty state teaches the first real action, not the feature list.
- Never park persistent information in an empty state. It disappears the moment the surface
  has content.
- An empty state is not an error. Do not style it like one.

## 6. Loading and progress

- Say what is loading, in the shape of the thing that is coming. A skeleton the size of the
  real row beats a spinner above nothing.
- "Loading…" alone is a placeholder, not microcopy. "Fetching this year's harvest" tells the
  reader what the wait is for.
- Long waits need a stage, not a percentage that lies. Never animate a progress bar to 90% and
  wait there.

## 7. Confirmation, undo and destructive actions

- **Undo beats a confirmation** for a frequent, reversible action. Confirm, then offer undo.
- **Confirm the irreversible.** The title names the action and the object: "Delete 'Q3
  report'?" The body states what is lost. The buttons are verb + object: "Delete report" /
  "Keep report". Never "OK" / "Cancel".
- For accounts, workspaces and repositories, ask the user to type the name.
- A destructive action gets a distinct treatment, not just a red tint on a normal button.
- A toast that carries an action, or reports an error, never auto-dismisses.

## 8. Names, roles and people

- Name the role, not a fake person: "the account owner", not "John".
- Never use a real-looking person's name, photo or quote that the brief did not supply.
- Sample data in a demo must be plausible and clearly sample: product-shaped, in real
  quantities, never "Test item 1".
- Address realism: street or district only. No house number, postcode, coordinates, VAT number
  or phone number in a real format. Contacts use `.example`.

## 9. Feedback and success

- Confirm the thing that happened, in the same verb: "Published", "Invite sent".
- Say where the thing went if the screen changed: "Saved to Drafts".
- No confetti for a routine save. Celebration is for a moment the user will remember.
- Never confirm something that did not happen. A failed request that shows "Saved" is a data
  trust failure, not a copy problem.

## 10. Permissions, limits and paywalls

- State the limit and the way past it, without scolding: "You have used all 3 free exports.
  Upgrade to export more."
- Name the plan, the price and what changes, or do not show the paywall yet.
- A locked feature explains what it does before it asks for money.

## 11. Strings that are never microcopy

- Legal text disguised as a helper line.
- A marketing claim in an error.
- An instruction inside a placeholder. The placeholder shows a realistic example:
  `name@example.com`, `DD/MM/YYYY`.
- An apology for a bug. Fix the bug, then say what happened.
- A joke in a destructive path.

## 12. Mechanics

- Build strings whole. Never concatenate fragments, because word order differs by language.
- Plurals through `Intl.PluralRules`. Numbers through `Intl.NumberFormat`. Dates through
  `Intl.DateTimeFormat`. Lists through `Intl.ListFormat`.
- No `n === 1 ? "" : "s"`. No `"+" n +" items"`.
- Keep the string catalogue next to the components, in the project's own i18n system.
- Relative time for minutes; an absolute date after about a week.
- One term per object, including in the empty states and the emails.

## Check

1. Does every button use verb + object, and name the object when destructive?
2. Does every link name its destination, with no bare "Learn more" pairs?
3. Does every toggle describe the ON state?
4. Does every error say what happened and what to do, with no blame and no "oops"?
5. Is every error placed next to the failure and linked to its field?
6. Do empty states say what will appear, why it is empty, and one next action?
7. Do loading states say what is loading, in the shape of the content?
8. Is undo offered where the action is reversible, and a named confirm where it is not?
9. Are placeholders realistic examples rather than instructions?
10. Are plurals, numbers, dates and lists formatted with `Intl`?
11. Is every sample name, address and contact clearly sample?
12. Is one term used per object across buttons, states, emails and errors?
