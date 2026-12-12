# Voice

This file helps identify who is speaking and how tone should shift across a product. Treat the examples as prompts, not a mandatory voice formula; preserve the established brand voice and allow different registers for distinct tasks.

## 1. Inventory before voice

You cannot set a voice over strings you have not read. Collect every string first: headings,
labels, buttons, links, helper text, placeholders, errors, empty states, toasts, emails,
legal lines, metadata.

Then answer three questions:

- Which strings already carry a voice, and which are stock?
- Which two strings name the same thing with different words?
- Which strings were never written at all (a hand-tuned hero over a framework form error)?

A voice applied over an uninventoried surface produces mixed perspective: "My account" in the
header, "Your settings" in the menu, "Manage user preferences" in the footer. That is three
voices on one screen.

## 2. Coherent voice and vocabulary

- Keep a recognizable product voice while allowing tone to change with the task, channel, and reader state.
- Use consistent terms for the same objects and actions; preserve distinctions that carry meaning.
- Keep capitalization consistent within a product and follow established brand and platform conventions. Sentence case is a useful default; uppercase labels or other treatments can fit when readable and intentional.
- Choose perspective and pronouns that fit the brand and interaction. Keep references to the same person or account understandable and consistent.

## 3. Register by mode

The mode decides how much personality is allowed. A checkout and a manifesto should not sound
the same, even in the same product.

| Mode | Register | Voice rules |
|---|---|---|
| **Persuade** | Direct, specific, confident | Clarify the promise and next action; use evidence where available. |
| **Operate** | Clear and useful | Make instructions, status, and recovery easy to understand; personality may remain when it does not obscure the task. |
| **Read** | Suitable to the subject and audience | Longer sentences can work when they remain readable. |
| **Experience** | In service of the work | Use the amount of copy the subject and audience need. |

Register must match the reader's state on arrival. Charm where someone is anxious is a
mismatch. Flatness where someone is excited is also a mismatch.

## 4. Sentence craft

- Prefer clear sentences with a manageable number of ideas. Longer sentences can suit editorial or expressive writing when they remain easy to follow.
- Active voice. "We jar it the week it leaves the comb", not "It is jarred by us".
- Concrete nouns and strong verbs. Prefer the verb to the noun made from it: "decide", not
  "make a decision".
- Say "you" in instructions. "Unable to load…" over "We couldn't!".
- Delete every word that does no work: "in order to" becomes "to"; "the fact that" becomes
  nothing.
- Plain words over formal ones: use, help, buy, show, start, stop.
- Consider idioms, humor, gender, and cultural references in light of audience, locale, and voice; avoid wording that excludes or confuses the intended reader.
- Name interactions in terms readers understand; “tap,” “click,” or “select” may vary by context.
- Expand unfamiliar acronyms when that helps the audience; experts may prefer established terminology.
- Format dynamic numbers, dates, and pluralized values with locale-aware tools such as `Intl`; curated static copy may use its established editorial style.
- Follow typography and punctuation conventions for the product and locale.

Reading level, in plain terms: a busy stranger should understand each sentence once, without
re-reading. If a sentence needs a comma clause inside a comma clause, cut it in two. If a word
would need explaining to the reader, use the explanation instead.

## 5. The client's words win

The brief contains the best copy you will get: how they describe the product, what customers
say, what the founder keeps repeating. Use their nouns. Fix typos, not voice.

Change their words only when:

- the words are factually wrong;
- the words break a law (a banned claim, a legal limit);
- the words are a jargon term the audience does not use.

Say what you changed and why. Never silently smooth the client's voice into the model's.

## 6. Before and after

| Before | After | What changed |
|---|---|---|
| Elevate your workflow with our innovative solution | Example: “One board for each job.” | Replace broad claims with product detail where known |
| Seamless integration with your existing tools | Example: “Connects to Slack. No API key.” | State accurate setup details |
| We're passionate about quality | Example: “Each jar is filled by hand.” | Use a fact only if supplied or verified |
| Oops! Something went wrong. | Example: “Unable to save. Check your connection and try again.” | Make recovery clear where possible |
| Get started | Example: “Start your free trial.” | Name the next action when helpful |
| Learn more | Example: “Read the harvest report.” | Name the destination when context needs it |
| Don't send read receipts | Example: “Send read receipts.” | Clarify what the setting enables |
| Powerful, robust, world-class platform | State a verified capability or use a more modest description | Specific proof must be real; examples here are illustrative, not client claims |

## 7. Voice for an invented brand

When there is no client, coin the brand and then derive the voice from the trade:

- What is the product made of, and where?
- Who makes it, and how many of them?
- What does this trade refuse to do?

Those three answers give you nouns and a position. A name plus a position is a brand. A name
plus "innovative solutions" is a placeholder.

Avoid overused placeholder names such as Nova, Lumen, Nimbus, Apex, Vertex, Acme, Northwind, Kestrel, Halcyon, and Brightloop. Check any name you coin for likely confusion with existing brands.

## 8. Voice audit procedure

Run this when the voice is already set and you are asked whether it holds.

1. Inspect the rendered strings where available; if using a draft or source file, state that scope.
2. Review the regions and states relevant to the request.
3. Look for terminology or register drift that could confuse readers or weaken the intended voice.
4. Check capitalization and phrasing against product and locale conventions.
5. Use read-aloud or length extremes where they are likely to reveal a real issue.
6. Report specific examples, their effect, and a revision when it would improve clarity or fit.

What not to flag: a deliberate shift of register between a marketing page and the app it
sells, a technical term the audience uses, the client's product name in their own casing, and
a single informal line in an otherwise plain flow.

## Check

1. Was enough of the relevant copy and existing voice inspected for this task?
2. Is terminology consistent where consistency helps comprehension?
3. Does the register fit the product, audience, context, and reader's state?
4. Are sentences understandable at the intended reading depth and language?
5. Were the client's deliberate words preserved unless there was a reason to change them?
6. Are dynamic locale-sensitive values formatted appropriately?
7. Are invented-brand choices grounded in the requested product or context?
8. Are factual claims, examples, and placeholders clearly distinguished?
9. Were only evidence-backed or useful copy issues reported?
