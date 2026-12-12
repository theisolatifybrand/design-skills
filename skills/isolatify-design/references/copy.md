# Copy

This file decides the words: the voice, the headline, the banned vocabulary and the
microcopy. Copy is design material. The best layout cannot save "Elevate your workflow with
our innovative solution." For the full voice system, landing-page structure and error
writing, load `isolatify-copy`.

## 1. Voice

Name three adjectives before you write. Then write to them.

| Brand type | Voice | Sounds like |
|---|---|---|
| Food, craft | Warm, physical, specific | "Bright heat. Deep flavour." |
| Finance | Plain, exact, unhurried | "Your money, moved once, correctly." |
| Technical | Precise, unadorned | "Reads 4,000 samples a second." |
| Luxury | Quiet, confident, sparse | "Made in one room, by six people." |
| Playful | Direct, a little rude | "Hot enough to be a problem." |

Rules: short sentences, one idea each. Concrete nouns. Verbs over adjectives. No superlative
you cannot prove.

## 2. The headline

The headline is the concept in a few words. It names the category and the buyer, or it makes
one claim. It must be readable from across the room.

- **Name the category and the buyer:** "Raw honey, straight from our own hives."
- **One hard fact on the first screen:** "Sixty hives on Valley Lane."
- **Two beats:** "One hive. One jar."
- **Instruction or refusal:** "Not your average drizzle." / "No shortcuts."

Break lines at meaning, never at width. "Bright heat. / Deep flavour." not "Bright heat.
Deep / flavour." Keep the last line longer than the first, and never leave one word alone on
the last line. On mobile, rewrite the line instead of letting it wrap badly.

Avoid: "Welcome to [Brand]". "The future of [category]". "Everything you need to [verb]".
Questions the reader did not ask. A headline that repeats the navigation.

## 3. Banned vocabulary

Each of these stands in for a fact. Replace it with the fact.

delve · tapestry · testament to · realm · embark · beacon · multifaceted · paradigm · myriad ·
plethora · meticulous · intricate · interplay · garner · boasts · elevate · unlock · unleash ·
empower · harness · supercharge · seamless · effortless · cutting-edge · revolutionary ·
transformative · holistic · next-level · world-class · best-in-class · game-changer ·
state-of-the-art · bespoke · synergy · leverage · reimagine · powerful · robust · nestled ·
unparalleled.

## 4. Stock lines

In today's fast-paced world. Unlock the power of. The future of X is here. Say goodbye to.
Whether you're A or B. Join thousands of. Trusted by teams worldwide. Imagine a world where.
Ready to transform your X? One-stop shop. X made simple. At your fingertips. In just a few
clicks. It's not just a X, it's a Y. Let that sink in. Take it to the next level. Harness the
power. Transform your workflow.

## 5. Residue

Residue is the strongest single tell, because it is not a style: it is a leftover.

- "Certainly!" · "I hope this helps" · "As an AI"
- `[Company Name]` · `{{price}}` · `[NEED]` · `TODO`
- lorem ipsum anywhere, including a "temporary" state
- Markdown syntax on the rendered page: `##`, `**bold**`
- A placeholder image with its filename as the caption

Search the rendered page for each of these before you deliver. A template token on a live
page is worse than a plain sentence.

## 6. Second-generation tells

These survive a spellcheck and a style review. They are the reason a page still reads as
generated when it has good grammar.

| Tell | Example | Fix |
|---|---|---|
| The house voice for every client | Warm, wry, modest, a little literary — on a bank and on a bakery | Voice comes from the trade, not from the model |
| Invented specifics | "Batch No. 047", "38% fewer re-runs", "6:12 a.m." | The brief's facts only, or a plainer line |
| The strip of three figures under the hero | "10k users · 99.9% uptime · 4.9 stars" | Put each figure in the sentence it proves |
| Two-fragment headings | "One craft. No shortcuts." on every section | One headline per section, in one voice |
| Contrast frames | "Freshness isn't a slogan here", "rather than", "instead of", "without the" | Say the thing itself |
| Negation runs | Three sentences in a row starting with "No" | Keep one |
| Virtue words about the page | honest, calm, quiet, genuinely, thoughtful | A page never calls itself honest |
| The origin template | "In 2016, two friends found an old hardware store" | The real story, or none |
| Polished testimonials | Always three, each with a number and a punchline | Words from the brief, verbatim, or none |
| The default cast | Priya, Daniel, Amara, Marcus, Maya, Nora, Theo, Isla | Names from the brief, or a role instead |
| The default brand set | Nova, Kestrel, Halcyon, Brightloop, Acme, Northwind, Lumen, Nimbus, Apex, Vertex | Search the name; keep the result |
| The stock section template | Eyebrow, claim, lede, three cards — every section | Shape sections from the reader's questions |
| Perfect evenness | Every card the same length, every line the same rhythm | Deliberate variation |
| Microcopy left unwritten | Hand-tuned hero over a stock form error | Write the errors too |

Over-correction is its own tell: no em dashes becomes comma splices; no hype becomes a
uniform calm voice; "be specific" becomes invented numbers. Fix with a fact, not with a new
habit.

## 7. One name per object

The noun for each object and the verb for each action are fixed for the whole flow. If the
button says "Publish", the toast says "Published" and the menu says "Publish". Not "Publish",
"Submit" and "Save changes" in the same product. Synonyms for one object are a copy defect,
not variety.

## 8. Microcopy

- **Buttons: verb + object.** "Order the sauce", "Book a table", "Save draft", "Delete
  project". Never OK, Yes, No, Submit, "Let's go", or "Get started" when you can say what
  starts.
- **Links name their destination.** "Read the 2026 report", not "here" or "learn more".
  Two bare "Learn more" links on one page are a defect.
- **Toggles describe the on state.** "Send read receipts", not "Don't send read receipts".
- **Errors are instructions, next to the failure, with no blame.** "Choose a password with at
  least 8 characters." "Enter a date as DD/MM/YYYY." "Unable to save. Check your connection
  and try again." No "oops", no "successfully", no exclamation marks.
- **Empty states orient and point forward:** what will appear, why it is empty, one action.
  A filtered empty state names the query and offers the exit.
- **Loading states say what is loading**, in the shape of the thing that is coming. Not
  "Loading…".
- **Placeholders show a realistic example** (`name@example.com`, `DD/MM/YYYY`), never an
  instruction.
- **Confirm before irreversible, undo for reversible.** Title names action + object. "Delete
  'Q3 report'?" Body says what is lost. Buttons are verb + object.
- **Undo beats a confirmation** for a frequent, reversible action.

## 9. Numbers, dates, plurals

- Format with `Intl`: `Intl.NumberFormat`, `Intl.DateTimeFormat`, `Intl.PluralRules`,
  `Intl.ListFormat`. Never hand-build `"+" n +"s"` or a `n === 1 ? "" : "s"` hack.
- Never concatenate sentence fragments. Build the whole string.
- Round numbers are a tell. Use the real figure the brief gave you, or a range.
- Relative time is fine for minutes; switch to an absolute date after a week.
- Use typographic punctuation in rendered text: … — – curly quotes, and a non-breaking space
  before a unit.

## 10. Case and mechanics

- Sentence case everywhere, including buttons, headings and labels. Uppercase only for short
  labels at 14px or less, with tracking.
- No exclamation marks in body copy. One is allowed in a genuine human moment, if the brand
  is playful.
- Active voice. "We jar it the week it leaves the comb", not "It is jarred by us".
- Say "you" in instructions. "Unable to load…" over "we couldn't!".
- Expand an acronym on first use. No idioms or humour that cannot translate.
- Match the input device: "tap" on mobile, "click" on desktop, "select" on both.
- Keep the client's own words where they exist. Fix typos, not voice.

## 11. The deletion test

For every sentence, delete it and ask: does the page lose a fact, a promise, an objection or
an instruction?

- Nothing lost → it was decoration. Delete it.
- The page gets better → it was working against the layout. Delete it, and fix the layout.
- Something is lost → keep it, and check the sentence says the lost thing plainly.

Then read the page aloud. If a sentence embarrasses you to say to the client's face, rewrite
it.

## Check

1. Can you name the voice in three adjectives, and does every section agree?
2. Does the headline name the category and the buyer, or make one claim?
3. Is there one hard fact on the first screen, taken from the brief?
4. Is any banned word or stock line still on the page?
5. Is there residue — a token, a marker, Markdown, lorem ipsum?
6. Did you check the section template against the second-generation tells?
7. Does every button use verb + object, and every link name its destination?
8. One name per object, through the whole flow?
9. Do errors say what happened and what to do next, without blame?
10. Do numbers, dates and plurals come from `Intl`?
