# Tells

This file is a set of common generated-copy patterns to inspect in the rendered result, not
a universal banned-word list. Use judgment: a phrase is a finding only when it weakens
specificity, clarity, truth, or fit with the established voice.

Severity, in three levels:

| Level | Meaning | Action |
|---|---|---|
| **ban** | Often generic, misleading, or residue-like | Strong signal to inspect; not automatically a defect |
| **cap** | Repetition can make the page feel templated | Consider frequency and intent; revise only when it harms the result |
| **context** | Right in some voices, wrong in others | Name the context, then decide |

Never give a page a numeric slop score. Never guess who wrote it. Cite the string, say what it
costs the reader, give the replacement.

## 1. Words to inspect

These words often stand in for a useful fact, but can be appropriate when literal, evidenced,
or part of the intended voice. Ask what the word means in this specific copy.

delve · tapestry · testament to · realm · embark · beacon · multifaceted · paradigm · myriad ·
plethora · meticulous · intricate · interplay · garner · boasts · elevate · unlock · unleash ·
empower · harness · supercharge · seamless · effortless · cutting-edge · revolutionary ·
transformative · holistic · next-level · world-class · best-in-class · game-changer ·
state-of-the-art · bespoke · synergy · leverage · reimagine · powerful · robust · nestled ·
unparalleled

Also inspect variants such as revolutionize, cutting edge, transform your workflow, take it to
the next level, harness the power, and world class.

Test for each: what would a person have written instead? "Seamless" hides the setup steps.
"Robust" hides the failure case. "Powerful" hides the figure. Write the hidden thing.

## 2. Stock lines

These lines often add little beyond a generic promise. Check whether the phrase is specific and useful here.

- In today's fast-paced world
- Unlock the power of
- The future of X is here
- Say goodbye to
- Whether you're A or B
- Join thousands of
- Trusted by teams worldwide
- Imagine a world where
- Ready to transform your X?
- One-stop shop
- X made simple
- At your fingertips
- In just a few clicks
- It's not just a X, it's a Y
- Let that sink in

## 3. Residue

Unintended residue is a release defect, not a style preference: it is leftover content.

| Residue | Where it hides |
|---|---|
| `[Company Name]`, `{{price}}`, `[NEED]`, `TODO` | Hero, footer, pricing, emails |
| lorem ipsum | A "temporary" state nobody replaced |
| `##`, `**bold**`, `---` | Markdown that rendered as text |
| "Certainly!", "I hope this helps", "As an AI" | Any assistant-shaped string |
| A filename as a caption | Image alt text, gallery captions |
| A placeholder person's photo with a real-looking name | Testimonials, team pages |

Search the rendered page for each before delivery. A template token on a live page is worse
than a plain sentence.

## 4. Shape and punctuation tells

| Tell | Why it reads generated | Fix |
|---|---|---|
| The `-ing` rider: ", ensuring a smooth start" | Adds a meaning-free consequence | End the sentence |
| The question answered at once: "The result? Three hours back." | A rhetorical device used as a substitute for proof | State the result plainly |
| The colon reveal: "One thing changed: X" | Suspense in a place with no suspense | Say X |
| "serves as", "stands as", "plays a key role" | Where "is" would do | Write "is" |
| An em dash in every paragraph | Rhythm from a habit, not a need | Use a colon, bracket or full stop |
| An exclamation mark in body copy | Enthusiasm instead of evidence | Delete it |
| Emoji as bullets | Decoration standing in for structure | A real list |
| An arrow after every link or button | Ornament, and a template tell | Plain text |
| ALL-CAPS eyebrow above every heading | Template chrome | Delete the label |
| Meta joined by middle dots: "A · B · C" | Template chrome | One phrase, or a real list |
| "WORD — fragment" labels | Template chrome | Ordinary words |

## 5. Dead metaphors

landscape · ecosystem · journey · "in the X space" · hub · "the world of" · "where X meets
Y" · "in the heart of" · "the future of work"

They promise a picture and deliver a category. Replace with the physical thing the product
actually is: a room, a bench, a field, a shelf, a jar.

## 6. Second-generation patterns

These patterns can make copy feel generated even when grammar is correct. The severity label
is a prioritization hint, not an automatic verdict: stylistic items need context, while factual
integrity and unintended residue remain hard checks.

| Tell | Example | Severity | Fix |
|---|---|---|---|
| The house voice for every client | Warm, wry, modest, a little literary — on a bank and a bakery | ban | Voice from the trade, not the model |
| Invented specifics | "Batch No. 047", "38% fewer re-runs", "6:12 a.m." | ban | The brief's facts only |
| The strip of three figures | "10k users · 99.9% uptime · 4.9 stars" under the hero | cap | Put each figure in the sentence it proves |
| Two-fragment headings | "One craft. No shortcuts." on every section | cap | One headline per section, in one voice |
| Number-pair headings | "Four projects, four very different problems" | cap | Say the thing once |
| Contrast frames | "Freshness isn't a slogan here", "rather than", "instead of", "without the" | cap | Say the thing itself |
| Negation runs | Three sentences in a row starting with "No" | cap | Keep one |
| Virtue words about ourselves | honest, calm, quiet, actually, genuinely, truly, simply, thoughtful, intentional | ban | A page never calls itself honest |
| The dry closer | A short wry sentence at the end of every section | cap | Stop where the fact stops |
| The footer sign-off | A motto the product never says anywhere else | cap | One voice, including the footer |
| The name's metaphor run into the ground | A brand called Ember, then "sparks", "ignite", "fire" on every screen | cap | Use the name once |
| The origin template | "In 2016, two friends found an old hardware store" | cap | The real story, or none |
| Polished testimonials | Always three, each a small story with a number and a punchline | ban | Words from the brief, verbatim, or none |
| The default cast | Priya, Daniel, Amara Okafor, Marcus, Dana, Aisha, Lena M., Tomas, Nora, Maya, Theo, Isla, Ines, Jess, Sarah J. | cap | Names from the brief, or a role |
| The default brand set | Fieldnote, Kestrel, Halcyon, Brightloop, Acme, Northwind, Lumen, Nimbus, Apex, Zenith, Vertex | ban | Coin and search a name, keep the result |
| The section template | Eyebrow, claim heading, short lede, 3–4 cards, every section | cap | Shape from the reader's questions |
| Response-time promises | "We reply within two working days" | cap | Only if it is true and measured |
| "Since [year]" used twice | Hero and footer | cap | Once |
| Proof figures | "3x faster", "10,000+ teams", "98% satisfied" | ban unless sourced | The brief's figure, with its source |
| Perfect evenness | Every card the same length, every line the same rhythm | cap | Deliberate variation where meaning varies |
| Microcopy left unwritten | Hand-tuned hero over a stock form error | ban | Write the states |
| Process talk | "This section shows how it works" | cap | Delete the meta sentence |
| The stale copyright year | © 2024 on a 2026 page | ban | The current year |

## 7. Over-correction

Every rule above breeds a new habit. That habit is the next tell.

| The rule | What it breeds | The fix |
|---|---|---|
| No em dashes | Comma splices | Colons, brackets, semicolons, full stops |
| No "not X but Y" | "rather than", "instead of", "without the" | Say the thing |
| No hype | A uniform calm voice | Put a fact where the adjective was |
| Avoid threes | Everything in pairs | Use the number the content has |
| Be specific | Invented numbers | The fact sheet, or a plainer line |
| Short sentences | A drumbeat of fragments | Vary the length with the content |
| End strong | A moral on every paragraph | End where the fact ends |
| Add personality | A joke every section | Spend humour once, in microcopy |
| Vary length | One huge and one tiny section on every page | Vary where the reader's attention varies |
| One rule pack | A new uniform house style | Check sameness across pages, not just inside one |

## 8. Not tells

Do not flag these. Flagging them is how a review loses the client's trust.

- Perfect grammar.
- Plain "is" and "has".
- "In order to", used once.
- One transition word.
- The client's own title case, if it is their name or product.
- One true "no card needed" decision.
- A superlative the brief can prove.
- A deliberate refrain, repeated on purpose.
- A list of three, when there are three things.
- The client's own words, even when you would have written them differently.

## 9. Review procedure

1. Read the rendered page when available; otherwise state that review is draft-only.
2. Check for residue first: tokens, markers, Markdown, filenames, or unintended placeholders.
3. Select patterns from this list that are relevant, then cite their location and effect.
4. Read aloud or use the deletion test where it helps reveal awkward or empty phrasing.
5. Separate factual risks from craft preferences; offer a replacement only when it improves the copy.
6. Report concise findings with severity, location, current string, rationale, and a useful revision.
7. Re-check affected copy after edits; do not mechanically remove every listed pattern.

## Check

1. Do any listed words, stock lines, or structural patterns weaken this page's specificity, clarity, or voice?
2. Is there unintended residue anywhere, including alt text and metadata?
3. Are repeated patterns helping the voice, or making the page feel templated?
4. Is the voice the trade's, not the model's house voice?
5. Is every specific number traceable to the brief?
6. Are there invented testimonials, names, awards or activity?
7. Did you check the section template for shape tells?
8. Did you apply the over-correction table to your own fixes?
9. Did you avoid flagging anything on the not-tells list?
10. Does each finding have a location and evidence, with a replacement only when one would help?
