# States

This file decides which states the interface must have, how to prove they work, and how to
break them on purpose before a user does. A page is not its happy path. The happy path is
the shortest branch in the code and the least common one in the product.

Canonical values (sizes, contrast, touch targets, motion) live in `craft-floor.md`. This
file is about coverage, not numbers.

## The first rule

**A state the code cannot reach is not a state.**

Enumerate the branches that already exist in the code. Never invent a branch to show a
design you imagined. A state you cannot trigger is a picture, not a state, and a picture
does not survive a real user.

So: **list missing states, do not build them.** Write them under "Not designed yet" in the
report. The user decides whether to add the branch.

## The state axes

Name them in the product's words. Do not build cross-products unless the code branches on
the combination.

### Data

| State | What it means | What the person sees |
|---|---|---|
| **Loading, first** | Nothing has arrived yet | A skeleton shaped like the real layout, not a spinner in the middle |
| **Loading, slow** | Past about 1s | The same skeleton, plus a statement of what is happening |
| **Empty, first run** | No data exists yet, and that is normal | An orientation and one action that creates the first item |
| **Empty, filtered** | No match for the current query or filter | The query repeated back, the count of the full set, a way to clear it |
| **Error, total** | The request failed and nothing can show | What failed, whether the data is safe, one retry |
| **Error, partial** | Some requests resolved, others failed | What loaded, what did not, retry for the failed part only |
| **Partial** | Some requests are still pending | The resolved content, with a quiet pending marker on the rest |
| **One item** | The smallest real set | No carousel logic, no "1 of 1", no empty grid cells |
| **Typical set** | The normal quantity | The designed layout |
| **Long set** | Thousands of rows, deep pagination | Virtualised or paged, with the current position visible |
| **Stale** | Data is cached and being refetched | The old data, marked, not replaced by a skeleton |
| **Offline** | The network is gone | A persistent, quiet statement, and what still works |

### Account

| State | What the person sees |
|---|---|
| Role: owner, admin, member, viewer | Only the actions their role allows; the rest absent, not disabled |
| Plan tier | The real limit, the real price, and the upgrade path next to the limit |
| Permission check pending | Disabled with a reason, never a control that fails on click |
| Permissions refused | What is missing and who can grant it |

### Feature

| State | What the person sees |
|---|---|
| Flag off | Nothing, or a named coming-soon surface. Never a broken control |
| Trial | Days left, what happens at the end, one path to keep it |
| Limit reached | The limit, the reason, one way forward |
| Locked | The value it would unlock, not a padlock with no explanation |

### Interaction, for every control

`default` · `hover` (inside `@media (hover: hover)` only) · `focus-visible` · `active` ·
`selected` or `checked` · `expanded` · `disabled` (real `disabled`, or `aria-disabled` with
the behaviour blocked) · `loading` or `busy` · `error` · `success` · `partial` ·
`read-only` · `stale` or `offline`.

Priority when states overlap: **disabled > loading > active > focus > hover > default.**

## The state matrix

Fill one row per control and one row per data view. Empty cells are decisions you skipped.

| Control | Default | Hover | Focus | Active | Disabled | Loading | Error |
|---|---|---|---|---|---|---|---|
| Primary button | filled accent | one step darker | 2px ring, 2px offset | scale 0.96 | muted fill, no shadow | label swapped, width held | inline message below |
| Text input | 1px border | border strong | ring + border | caret | muted fill | — | `aria-invalid` + message |
| Row action menu | ghost | surface raised | ring | pressed | hidden or disabled | — | toast with recovery |
| Toggle | track + knob | track darkens | ring on track | knob scale | track muted | knob waits for the write | reverts + message |

| Data view | Loading | Empty | Error | One item | Long | Partial |
|---|---|---|---|---|---|---|
| Table | header + 5 skeleton rows | column headers + one action | inline banner + retry | one row, no pagination | sticky header, counts | banner naming the failed column set |
| List | 3–6 skeleton rows | illustration-free statement + action | inline banner + retry | one card at full width | virtualised | pending rows at the end |
| Chart | axis + skeleton plot | axis with a one-line statement | banner + retry | a single point is still a chart | downsampled | loaded series only |
| Detail | title bar + skeleton | statement + back path | banner + retry | the detail | scroll container | per-section markers |

## The review method

1. **One component per run.** Not the whole app.
2. **A throwaway route inside the app** that imports the real component untouched. It must
   inherit the real fonts, tokens, providers and CSS.
3. **Fixtures at the data boundary.** Props first, then the app's own mock seam. Never fork
   the component to inject fake data.
4. **Product-shaped data in real quantities.** Never "Test item 1", "foo", "asdf". Use the
   worst-case catalogue below.
5. **A grouped switcher beside the component** that flips `?__state=` in the URL. Keep the
   switcher visibly outside the design system so nobody ships it.
6. **Loading states stay pending until switched.** Never resolve on a timeout; that tests the
   timer, not the state.
7. **One folder** so removal is one delete. Delete it when the work is done, unless the user
   asks to keep it.
8. **Re-flip every state after any visual change.** A fix for one state routinely breaks
   another, and the break is invisible until you flip.

## Variant exploration

When the question is "which of these", not "is this right":

- Three candidates, **one axis only**: structure, density, emphasis, type or voice.
- Each candidate takes a different position on that axis. Three shades of the same answer is
  not a choice.
- Name them for the direction, not for the order: `Quiet`, `Editorial`, `Dense`.
- Host them in the real page with real data, reachable by `?__variant=`.
- Present the trade-offs. Do not mark a favourite; the user decides.
- Promote one, delete the other two. Keep the losers out of the main tree.

## Stress testing

Take one component and push every axis that can reach it. One harness page, one look.

| Axis | Push it with |
|---|---|
| Content length | The longest plausible name, a 64-character email, a URL, one word, no words |
| Quantity | 0, 1, 1,284, 1,000 rows |
| Container width | 320px, a 240px sidebar, 1920px, 200% zoom |
| Environment | Emoji, RTL, German at +35% length, dark mode, forced colours, no webfont, slow network |
| Data shape | Missing optional fields, null, zero, negative, a very large number |

### Worst-case catalogue

Use these exact strings. They are chosen to break real layouts.

- `Aleksandra Wiśniewska-Kowalczyk` — long name, diacritics, a hyphen that must not break.
- `bartholomew.fitzgerald@northwind-industries-holdings.example.com` — 64 characters.
- A team with `1,284 members`; a filter with `1 item`; a state with `0 items`; a table with
  `1,000 rows`.
- `👩‍👩‍👧‍👦 Family plan` — emoji with zero-width joiners.
- `مرحبا بالعالم` and `שלום עולם` — RTL text inside an LTR row.
- A price of `-€1,234.56`, a date of `31/12/2026 23:59`, a count of `9 → 10`.

### The fixes

| Symptom | Fix |
|---|---|
| Text pushes a row wider | `min-width: 0` on the shrinking child |
| Icon or avatar squashes | `flex-shrink: 0` on the icon, avatar, checkbox |
| Grid track refuses to shrink | `minmax(0, 1fr)` instead of `1fr` |
| A long word escapes its box | `overflow-wrap: anywhere` |
| A badge wraps in half | `white-space: nowrap` on the badge, truncate the sibling |
| The row centres awkwardly when tall | `align-items: flex-start` |
| Initials become three glyphs | `Intl.Segmenter` for grapheme-safe initials |
| Both ends matter and the middle does not | Middle truncation, or truncate the tail only |
| Two lines fit but three do not | `-webkit-line-clamp: 2` with `display: -webkit-box` and `-webkit-box-orient: vertical` |
| A clipped value has no way back | Expand, a detail view, or a focus-openable tooltip |

Report the result as **Broken**, **Ugly** or **Fragile**, with one fix each. "Everything
survived" is a valid and useful result.

## Empty, loading, error, done

- **Empty** orients and points forward with one action. A filtered empty state names the
  query and offers the exit. Never park permanent information inside an empty state.
- **Loading** uses a skeleton shaped like the finished layout, at the finished size. Not a
  spinner, not a shimmer on the whole page, not a jump when content lands.
- **Error** is an instruction next to the failure, with a stated fix and no blame. It says
  what happened, whether anything was lost, and the one thing to do next. No "oops".
- **Partial** shows what arrived and marks what did not. Silence about the missing half is
  the failure.
- **Success** is a static cue that stays. A toast alone is not a state: after it disappears,
  the interface must still show the result.
- **Nothing may depend on `animationend` for correctness.** The state is already true when the
  animation starts.

## Check

1. Every control in the build has a row in the state matrix, and no cell is empty by accident.
2. Every data view has loading, empty, error, one-item and long-set states, or is listed as
   not designed.
3. The empty state says what to do next, and the filtered empty state names the query.
4. The loading skeleton matches the final layout's size and shape, and nothing shifts when
   data lands.
5. Every error names what failed and the recovery, and keeps the user's input.
6. Today's worst-case strings — long name, 64-character email, emoji, RTL — are rendered and
   looked at, not reasoned about.
7. 320px and 200% zoom show no horizontal scroll and no clipped control.
8. The state switcher is outside the design system, in one folder, and deleted or reported.
9. Variants were compared on one named axis, and the losers are gone.
10. After the last visual change, every state was flipped again.
11. No state relies on a timeout, an `animationend` handler, or a fade to be correct.
12. The report lists the states that exist, the states that are missing, and what was not
    triggered.
