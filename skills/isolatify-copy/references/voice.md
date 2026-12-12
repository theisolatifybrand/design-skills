# Voice

This file decides who is speaking. It sets one voice for the whole surface, one vocabulary
for the objects in it, and the register the mode requires. Voice is a decision, not a mood
that appears while writing.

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

## 2. One voice, one vocabulary

- One voice for the product, not one per section. Name each region's register in one word; if
  two regions disagree, one of them is a guest in the other's house.
- The noun for each object and the verb for each action are fixed. Publish stays publish.
- One capitalization policy per element type. Sentence case is the default everywhere,
  including buttons, headings and labels. Uppercase only for short labels at 14px or less,
  and then it is a typographic choice, not a voice.
- One perspective: either "you" for the reader and "we" for the product, or no pronouns at
  all. Never mix "My" and "Your" for the same relationship.

## 3. Register by mode

The mode decides how much personality is allowed. A checkout and a manifesto should not sound
the same, even in the same product.

| Mode | Register | Voice rules |
|---|---|---|
| **Persuade** | Direct, specific, confident | One promise, one action, facts in the headline. Personality allowed, hype is not. |
| **Operate** | Plain, exact, unhurried | Verb + object, never clever. A joke here costs a task. |
| **Read** | Clear, generous, quiet | Longer sentences allowed, one idea each. No performance. |
| **Experience** | The work speaks | Copy frames the artefact and then stops. Fewer words, more air. |

Register must match the reader's state on arrival. Charm where someone is anxious is a
mismatch. Flatness where someone is excited is also a mismatch.

## 4. Sentence craft

- Short sentences. One idea each. If a sentence has two "and"s, it is two sentences.
- Active voice. "We jar it the week it leaves the comb", not "It is jarred by us".
- Concrete nouns and strong verbs. Prefer the verb to the noun made from it: "decide", not
  "make a decision".
- Say "you" in instructions. "Unable to load…" over "We couldn't!".
- Delete every word that does no work: "in order to" becomes "to"; "the fact that" becomes
  nothing.
- Plain words over formal ones: use, help, buy, show, start, stop.
- No idioms, slang or humour that cannot translate. No unnecessary gender. No culture-specific
  references unless the audience is that culture.
- Match the input device: "tap" on mobile, "click" on desktop, "select" where both apply.
- Expand an acronym on first use. Keep a short glossary if the product has more than three.
- Numbers, dates, plurals and lists come from `Intl`. Never hand-build a plural.
- Typographic punctuation in rendered text: … — – curly quotes, and a non-breaking space before
  a unit.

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
| Elevate your workflow with our innovative solution | One board. Every job. Nothing to set up | Adjective replaced with the product |
| Seamless integration with your existing tools | Connects to Slack in two clicks. No API key | The setup steps, stated |
| We're passionate about quality | Each jar is filled by hand, 40 a day | The fact behind the claim |
| Oops! Something went wrong. | Unable to save. Check your connection and try again. | Blame removed, fix added |
| Get started | Start your free trial | Verb + object |
| Learn more | Read the 2026 harvest report | Destination named |
| Don't send read receipts | Send read receipts | Toggle states the ON state |
| Powerful, robust, world-class platform | Handles 4,000 samples a second, on one machine | Three adjectives, one fact |

## 7. Voice for an invented brand

When there is no client, coin the brand and then derive the voice from the trade:

- What is the product made of, and where?
- Who makes it, and how many of them?
- What does this trade refuse to do?

Those three answers give you nouns and a position. A name plus a position is a brand. A name
plus "innovative solutions" is a placeholder.

Never use the default cast: Nova, Lumen, Nimbus, Apex, Vertex, Acme, Northwind, Kestrel,
Halcyon, Brightloop. Search any name you coin; if a real company owns it, choose another.

## 8. Voice audit procedure

Run this when the voice is already set and you are asked whether it holds.

1. Collect the strings from the running surface, not from the design file.
2. Group them by region: navigation, hero, body, forms, states, emails, legal.
3. Name each region's register in one word. Two different words for one product is a finding;
   three is a missing voice.
4. List every pair of words that name the same object. Each pair is one finding.
5. Check the capitalization policy across buttons, headings and labels.
6. Read the longest and the shortest string aloud. If they sound like two products, say which
   one to keep.
7. Report as: region, current string, what it sounds like, replacement, and the rule the
   replacement follows. Never report "this feels off".

What not to flag: a deliberate shift of register between a marketing page and the app it
sells, a technical term the audience uses, the client's product name in their own casing, and
a single informal line in an otherwise plain flow.

## Check

1. Did you inventory every string before writing?
2. Can you name the voice in three adjectives, and does every region agree?
3. Is there one noun per object and one verb per action in the whole flow?
4. Is the capitalization policy one policy, sentence case by default?
5. Does the register match the mode and the reader's state on arrival?
6. Is every sentence active, plain and short enough to read once?
7. Did you keep the client's own words wherever they existed?
8. Are numbers, dates, plurals and lists formatted with `Intl`?
9. Is the invented brand's voice derived from the trade rather than the model's default?
10. Would the client say these sentences out loud without embarrassment?
