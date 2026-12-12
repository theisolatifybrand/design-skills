# Patterns

This file decides what goes on a page and how it is built: the section catalogue with real
specs, the landing orderings, the style recipes, the answer to a vague brief, the palettes and
type pairings worth starting from, and the rules that make a page convert. It does not decide
the numbers — `craft-floor.md` does. A pattern is a starting position, not a solution: if you
cannot name the reader question a section answers, cut the section.

---

## 1. Section catalogue

**Hero.** Headline plus subhead, capped at 680px. The headline names the category and the
buyer, or the place. One hard fact on the first screen. Break lines at meaning. One primary
action; a second only if it answers a different intent. Nothing of the next section peeks in.
Height from content, not `min-height: 100vh`. The visual is a real photograph, product image
or object — never a CSS silhouette or a stock gradient.

**Floating navigation.** Compact, content-sized, translucent, off the top edge:
`backdrop-filter: blur(20px) saturate(180%)` over `rgba(255,255,255,.6)` plus
`border-top: 1px solid rgba(255,255,255,.4)`. A dark bar needs its own values, not those
inverted. The open and close icon morphs, it never swaps symbol. Mark the current section.
Sticky chrome needs `scroll-padding-block-start` equal to its height. Mobile menu: full-height
blurred panel, links enter 24px up at 60ms stagger, sequence capped at 400ms.

**Feature group.** `repeat(auto-fit, minmax(280px, 1fr))`, gap 32px, 3–5 items, icon 48px.
Never three equal cards with rounded icon tiles. Vary the topology: one large item plus a
list, a table, a split with a photograph, or full-bleed rows. Copy is outcome plus proof:
"Cut weekly reporting from 4 hours to 15 minutes", not "Save time". One icon library, one
stroke weight, no emoji.

**Social proof.** 6–12 real logos, grayscale, consistent optical size. Quotes word-for-word
from the brief, with a real name and role. A logo wall, "10,000+ teams" or a star rating
without a source is invented proof. Any carousel needs previous/next, a pause, stops on focus
and hover, and announces its position. Stars `#FBBF24`, avatar 64px, metric 3rem.

**Pricing.** Only when the product is priced in tiers. Three tiers, highlight the audience-fit
plan and say why in one line, show the real annual saving, per-card action, sticky nav action,
feature table, FAQ after. Never "Most popular" on the middle plan as a reflex. The
monthly/annual toggle states the currency and the billing period in its label.

**Comparison.** Highlight your own row once, alternate row tint, sticky header. Comparison is
a whole-page pattern, not a decorative table. No invented competitor weaknesses.

**FAQ.** 6–12 real questions in plain question-and-answer form, accordion as enhancement.
Questions come from objections, not from a template. Move the FAQ up when the offer is
high-friction.

**Forms.** Single column, 3–5 fields, inputs 48px web / 44pt mobile. Label above, helper text
below, error below with `aria-describedby`. Validate on blur and submit, never before the
first attempt; never pre-disable submit; keep entered values on failure; never block paste.
Placeholders show a realistic example (`name@example.com`), never an instruction.

**Footer.** 4–8 real links, the legal line, the computed year, a way back to the top. No
24-link sitemap residue, no newsletter field that goes nowhere, no moral in the footer.

**Empty, loading, error.** Skeleton shaped like the real layout, never a spinner in an empty
box. An empty state orients and offers one action; a filtered empty state names the query and
offers the exit. Errors say what happened and what to do next, next to the failure, with no
blame. A toast with an action, or any error toast, never auto-dismisses.

---

## 2. Landing orderings

Pick by the reader's intent, not by taste. One pattern, one order.

| Pattern | Section order | Use when |
|---|---|---|
| Hero + features | hero → value → 3–5 features → proof → CTA | Product is legible from one screenshot |
| Hero + testimonials | hero → problem → solution → quotes → CTA | Sceptical buyer; proof is the argument |
| Product demo | hero → live demo → features → proof → CTA | The interface is the product |
| Minimal single column | headline → description → 3 bullets → CTA | High-intent traffic, short offer |
| Funnel 3-step | problem → solution → action | One clear pain, one clear fix |
| Comparison | hero → comparison table → proof → CTA | Search intent includes alternatives |
| Lead magnet | hero → what you get → form → proof | Email or download is the action |
| Pricing page | hero → tiers → feature table → FAQ → CTA | Price is the decision |
| Video-first | hero with video → claims → proof → CTA | A physical or visual product |
| Scroll story | hook → 3 chapters → climax CTA | Need to educate or overcome scepticism |
| Waitlist | hero → what it is → who it is for → form | Pre-launch |
| App store style | hero with device → screens → features → ratings | Mobile app |
| Docs / FAQ landing | question-shaped hero → answers → links | Support-driven traffic |
| Immersive / interactive | full-bleed scene → interaction → explanation → CTA | Launch moment, brand film |
| Review / ratings | aggregate proof → quotes → product → CTA | Marketplace or service |
| Before / after | transformation → method → proof → CTA | The result is visible |
| Newsletter | promise → sample → form | Content product |
| Enterprise gateway | solutions by industry/role → logos → contact | Long sales cycle |
| Portfolio grid | work grid → about → contact | The work is the argument |
| Horizontal journey | pinned horizontal scenes → chapter ends | A collection or a sequence |
| Bento showcase | bento grid → detail → CTA | Several features of equal weight |
| 3D configurator | stage → controls → price → CTA | Configurable physical product |

Section order rules: the first screen answers what / who / why; proof sits next to the claim it
supports; objections become a section, not a footnote; the final CTA repeats the top one.

---

## 3. Style recipes

The recipe is the look; the concept still comes from the brief. Pick a style because the
subject is made of it, never because it is trending.

| Style | Recipe | Best for | Never for |
|---|---|---|---|
| **Swiss / minimal** | mono palette, neutral `#F5F1E8`/`#808080`, 12–16 col grid, radius 0, no shadow, hover 200–250ms, max-width 1200 | enterprise, docs, SaaS | creative portfolios |
| **Neumorphism** | pastel `#C8E0F4`, radius 12–16, `-5px -5px 15px rgba(0,0,0,.1)` + `5px 5px 15px rgba(255,255,255,.8)`, press 150ms | wellness, simple controls | data-heavy, accessibility-critical |
| **Glassmorphism** | `blur(10–20px)`, `rgba(255,255,255,.10–.30)`, `1px solid rgba(255,255,255,.2)`, vivid ground | UI layers, modals, nav | low-contrast grounds, weak GPUs |
| **Brutalism** | radius 0, `transition: none`, weight 700–900, 2–4px borders, `#FF0000`/`#0000FF`, visible grid | portfolios, counter-culture | corporate, accessibility-critical |
| **Neubrutalism** | `box-shadow: 4px 4px 0 #000`, `border: 3px solid #000`, `#FFEB3B`/`#FF5252` | Gen Z brands | luxury, finance, health |
| **Flat** | no shadow, no gradient, 4–6 solid brights, 1–2px stroke, radius 0–4, 150–200ms | MVPs, cross-platform | premium, 3D |
| **Aurora / mesh** | conic plus radial stops, `background-size: 200% 200%`, 8–12s loop, `saturate(1.2)` | SaaS hero, agencies | dashboards, data |
| **OLED dark** | `#000000`/`#121212`, accents `#39FF14`/`#0080FF`, text `#FFF`/`#E0E0E0`, `color-scheme: dark` | night apps, dev tools | print-first, outdoor |
| **Retro-futurism** | `#0080FF`/`#FF006E`/`#00FFFF` on `#1A1A2E`, scanline `::before`, mono type | gaming, music | finance, elderly |
| **Y2K / vaporwave** | `#FF69B4`/`#00FFFF`/`#C0C0C0`, chrome gradients, `clip-path: polygon()`, rotated type | fashion, music | B2B, health |
| **Liquid glass** | adaptive translucent material, lensing, opaque under reduced transparency | navigation and controls | content layers, dense reading |
| **Motion-led** | IntersectionObserver reveals, 3–5 parallax layers, 300–400ms, GPU only, page transitions | portfolios, storytelling | dashboards, motion-sensitive users |
| **Data-dense** | 12-col grid, gap 8, padding 12, 12–14px text, row 36, sidebar 240, header 56, sticky headers | analytics, BI | marketing pages |
| **Bento** | neutral plus one accent, varied `grid-template` spans, radius 16, hover 1.02, soft shadow | product pages, feature sets | dense tables, long text |
| **Editorial grid** | `#000`/`#FFF`, asymmetric magazine grid, reveal on scroll, parallax images | news, blogs | dashboards, checkout |
| **Exaggerated minimal** | `font-size: clamp(3rem, 10vw, 12rem)`, weight 900, black and white plus one vivid | fashion, architecture | catalogues, dashboards |
| **Kinetic type** | per-letter keyframes, marquee, `background-clip: text`, one timed moment | hero, marketing | long-form reading |
| **Cinematic dark** | `#020203` base, `#0a0a0a` raised, `cubic-bezier(.16,1,.3,1)`, spring modals | dev tools, pro apps | warm consumer brands |
| **Terminal** | `#33FF00` on `#050505`, 500ms caret, typewriter, mono | devtools, Web3 | consumer, health |
| **Material-derived** | one seed, tonal roles, tonal elevation instead of shadow, radius by role | Android, cross-platform product | ultra-minimal or brutalist brands |
| **Organic / biophilic** | `#228B22`/`#8B4513` or terracotta `#C67B5C`, radius 16–24, breathing motion | wellness, sustainability | fintech, gaming |
| **Academia** | mahogany `#1C1714`, oak `#251E19`, brass, Cormorant plus Crimson | knowledge tools | hyper-modern dashboards |
| **Anti-polish** | paper `#FAFAF8` plus pencil `#4A4A4A`, no smooth transitions, jitter, radii 15/25/20/10 | portfolios, Gen Z | enterprise |

Deprecated as a starting position: hero-centric, conversion-optimised, feature-rich showcase,
minimal and direct, social-proof-focused, interactive demo, trust and authority,
storytelling-driven. They name a goal, not a look.

Every style carries two guards; state both when you choose one. `cost:` in performance (the
aurora loop, the glass blur and the WebGL scene are expensive). `risk:` in accessibility (a
dark style needs re-measured pairs, a neumorphic control needs a border, a kinetic hero needs a
static fallback).

---

## 4. A vague brief: three schools

Never guess a style alone. Offer three directions from three different schools, with 3–4
signature cues each, then pick one and say why.

| School | Anchors | Best for | Signature cues |
|---|---|---|---|
| **Information architecture** | Pentagram, Tufte, Vignelli, Bloomberg Terminal, NYT | B2B, data, institutions | One typeface doing three jobs, hairline rules, tabular data as beauty, no decoration |
| **Editorial / minimal** | Kenya Hara/MUJI, Apple HIG, Rams, Aesop, Monocle | premium, quiet | Cream or white stage, serif copy, product as protagonist, one empty axis |
| **Motion / experimental** | Field.io, Active Theory, Resn | launch moments, tech | Full-bleed scene, scroll as camera, one shader or one 3D object, sound off by default |
| **Brutalist / raw** | Are.na, Businessweek, Balenciaga, Craigslist | contrarian voices | Raw HTML feel, system fonts on purpose, huge plain type, visible structure |
| **Warm humanist** | early Mailchimp, Stripe Press, Studio Dumbar, Headspace | lifestyle, education | Warm ground, rounded humanist type, hand-drawn detail used once, generous air |
| **Modern tool** | Linear, Vercel, Raycast, Notion | dev tools, infra, AI | 1px hairlines, warm dark ground, one accent under 5% of pixels, keyboard chips |

Cues worth naming: Linear = hairlines, warm dark, one accent, keyboard chips · Vercel = black
and white broken by one feathered mesh · Aesop = cream and sage, serif copy, product as
protagonist. "Just pick one" → editorial minimal, with the reason and a five-minute v0.

---

## 5. Palettes to start from

The palette comes from the product — its material, its category, its climate — never from
taste alone. One accent, under 80% saturation, role-named tokens, dark mode derived from tonal
variants and never an inversion.

| Product | Primary | Secondary | Accent | Ground | Text |
|---|---|---|---|---|---|
| SaaS | `#2563EB` | `#3B82F6` | `#EA580C` | `#F8FAFC` | `#1E293B` |
| Luxury retail | `#1C1917` | `#44403C` | `#A16207` | `#FAFAF9` | `#0C0A09` |
| Analytics | `#1E40AF` | `#3B82F6` | `#D97706` | `#F8FAFC` | `#1E3A8A` |
| Creative agency | `#EC4899` | `#F472B6` | `#0891B2` | `#FDF2F8` | `#831843` |
| Government | `#0F172A` | `#334155` | `#0369A1` | `#F8FAFC` | `#020617` |
| Productivity | `#0D9488` | `#14B8A6` | `#EA580C` | `#F0FDFA` | `#134E4A` |
| Mental health | `#8B5CF6` | `#C4B5FD` | `#059669` | `#FAF5FF` | `#4C1D95` |
| Restaurant | `#DC2626` | `#F87171` | `#A16207` | `#FEF2F2` | `#450A0A` |
| Travel | `#0EA5E9` | `#38BDF8` | `#EA580C` | `#F0F9FF` | `#0C4A6E` |
| Legal | `#1E3A8A` | `#1E40AF` | `#B45309` | `#F8FAFC` | `#0F172A` |
| Clinic | `#0891B2` | `#22D3EE` | `#16A34A` | `#F0FDFA` | `#134E4A` |
| Brewery / winery | `#7C2D12` | `#B91C1C` | `#A16207` | `#FEF2F2` | `#450A0A` |
| Magazine / blog | `#18181B` | `#3F3F46` | `#EC4899` | `#FAFAFA` | `#09090B` |
| Developer tool | `#0F172A` | `#1E293B` | `#22C55E` | `#020617` | `#F8FAFC` |
| Fintech | `#1E40AF` | `#3B82F6` | `#059669` | `#0F172A` | `#FFFFFF` |
| Music streaming | `#0F0F23` | `#1E1B4B` | `#E11D48` | `#000000` | `#F8FAFC` |
| Fashion retail | `#BE185D` | `#EC4899` | `#D97706` | `#FDF2F8` | `#0F172A` |
| Logistics | `#2563EB` | `#3B82F6` | `#EA580C` | `#EFF6FF` | `#1E40AF` |
| Real estate | `#1C1917` | `#44403C` | `#A16207` | `#FAFAF9` | `#0C0A09` |
| NGO / community | `#475569` | `#334155` | `#0891B2` | `#0F172A` | `#FFFFFF` |

These are hue and lightness starting points; rebuild the ramp in OKLCH (`colour.md`). A copied
palette that has not been re-derived for this brand is a default.

---

## 6. Type pairings to start from

A pairing is contrast, not two fonts you like. One display with a point of view, one text face
that disappears. Two near-identical sans-serifs read as a mistake.

| Display | Text | Notes |
|---|---|---|
| Playfair Display | Inter | High-contrast serif over a neutral sans |
| Space Grotesk | DM Sans | Technical, contemporary |
| Cormorant Garamond | Libre Baskerville | Bookish, quiet luxury |
| Bebas Neue | Source Sans 3 | Condensed poster voice |
| JetBrains Mono | IBM Plex Sans | Technical detail plus readable body |
| Outfit | Work Sans | Geometric, product-friendly |
| Plus Jakarta Sans | Plus Jakarta Sans | One family, weights only |
| Newsreader | Roboto | Editorial display, system-safe body |
| Lexend | Source Sans 3 | Accessibility-first body |
| Syne | Manrope | Art direction, contemporary |
| Cinzel | Josefin Sans | Ceremonial, high-contrast |
| Playfair Display | Karla | Editorial plus grotesque |
| Libre Bodoni | Public Sans | Government or legal editorial |
| Crimson Pro | Atkinson Hyperlegible | Long-form with a legibility body |
| Archivo | Space Grotesk | Industrial editorial |
| Bodoni Moda | Jost | Fashion, high contrast |
| Anton | Epilogue | Poster headline |
| Barlow Condensed | Barlow | Sport, logistics |

Banned as the *identity* face: Inter, Roboto, Arial, Helvetica, Open Sans, system-ui, Fraunces
with a purple gradient, and any two near-identical neutral sans-serifs as display and text.
Source and self-host the display face. One family used at three real scales beats two that
fight.

---

## 7. Conversion rules

1. **One offer, one audience, one primary action.** Never two competing actions above the fold.
2. **Above the fold, all five:** outcome plus audience headline, clarifying subhead, verb plus
   value action, one proof signal, hero visual.
3. **Be specific.** "Cut weekly reporting from 4 hours to 15 minutes", not "save time".
4. **Proof next to the claim.** A quote, figure or logo sits with the sentence it supports.
5. **Objections are a section.** Price, effort, risk, switching cost, "will it work for me".
6. **Action = verb plus object.** "Start free trial", "Book the tasting". Never "Learn more",
   "Submit", "Let's go", OK, Yes, No.
7. **Match the traffic.** Mirror the ad or search headline in the hero.
8. **No invented facts.** Prices, dates, figures and quotes come from the brief; use a visible
   `{{price}}` placeholder rather than a wrong number.
9. **Build section by section**, never rebuild the whole page per iteration.
10. **One action, one name, through the flow.** "Publish" then "Published", never "Submit"
    then "Saved".
11. **Mobile first screen** answers what / who / why with one action visible without scrolling.
12. **Search and answer engines:** index the evergreen offer, noindex ad-only pages, FAQ in
    plain question-and-answer form, real title, description and `og:image`.

---

## 8. Check

1. Every section answers a reader question you can name.
2. One pattern from section 2, one style from section 3, one palette, one pairing.
3. No section repeats the previous section's topology.
4. The chosen style's `cost:` and `risk:` guards are stated.
5. No invented facts; placeholders are visible placeholders.
6. One primary action per view; every action is verb plus object.
7. Above the fold answers what, who and why within one second.
8. Proof sits next to the claim it supports.
9. Empty, loading and error states are designed for every data view.
10. Canonical values come from `craft-floor.md`, not from a copied recipe.
