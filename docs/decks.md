# Decks

What each deck is for. Read before reviewing or writing cards.
Deck list, names and prompts live in code (`src/data/categories.ts`, each JSON's `prompt`). If code and this file disagree, code wins — fix this file.
When a deck is added or changed, update `categories.ts`, the JSON and this file in the same commit.

## Review process

Go deck by deck, cards in id order.
- Rephrasing that helps (grammar, clarity, known phrase, removing a hard-limit hint) → apply directly to the JSON, keep the id.
- Deletions → list them in id order with a short reason; Goncalo approves or explains. Nothing is deleted without approval.
- When his explanation generalises, add it as a **learned rule** below or under the deck. Apply learned rules first in every review.

### Learned rules — all decks
- Same concept twice → keep the better one (D). A repeated format/pattern is fine (e.g. many role reversals).
- Anything that hints at kids next to something sexual → delete or rephrase (e.g. "sleepover").
- No jokes at the expense of a disability.
- Dark or absurd humour is fine when nobody is really hurt ("drunk baby is no harm").

## Scoring weights (1–5)

| Deck | Connection | Vulnerability | Moral | Fun/Energy | Shock |
|---|---|---|---|---|---|
| Shots Fired | 3 | 1 | 1 | 5 | 3 |
| BrandyStorm | 2 | 3 | 1 | 4 | 5 |
| Truth & Tonic | 3 | 4 | 2 | 3 | 4 |
| Booze Roulette | 2 | 1 | 3 | 4 | 2 |
| Love on the Rocks | 5 | 3 | 1 | 2 | 1 |
| Rum & Reflection | 3 | 5 | 3 | 1 | 1 |
| Tequila & Taboos | 2 | 2 | 5 | 2 | 3 |
| Tipsy Doodles | 1 | 1 | 1 | 5 | 2 |

## Hard limits (all decks)

Nothing sexual involving minors · no hate, slurs or targeting protected groups · nothing that would really hurt someone in the room.

---

## Shots Fired — Most Likely
- File `shots-fired/shots-fired.json` · Prompt `Who's most likely to` · Card: verb phrase ending in `?`
- Goal: playful group predictions everyone votes on.
- Fits: anyone in the room could plausibly be picked; light roast.
- Avoid: mean-spirited, only one person could fit, too personal.
- ✅ `accidentally send a text to the wrong person?` ❌ `die alone?`
- Delete if: **A** flat (nothing to laugh about, or just a checkable fact) · **B** mean, hurtful or creepy · **D** repeated concept.
- Learned rules: none yet

## BrandyStorm — Never Have I Ever
- File `brandystorm/brandystorm.json` · Prompt `Drink if ` · Card: `you've …` ending in `.`
- Goal: reveal surprising but relatable experiences.
- Fits: splits the room — some have, some haven't.
- Avoid: things everyone has done, things no one has done, traumatic experiences.
- ✅ `you've faked it in bed.` ❌ `you've eaten pizza.`
- Learned rules (Goncalo's ratings, Dec 2026, see `docs/reviews/brandystorm.md`):
  - **Rule for every card: short and punchy, AND either spicy with a story behind it or a room check.** Check every new card against these before adding it.
  - Keep cards short and punchy (about 4–7 words). Extra qualifiers ("instantly", "for more than 30 minutes", "or school") make a card worse.
  - Spicy beats safe: sex, cheating-adjacent dating, mild crime and drugs, drunk stories. Each needs a story behind it, not just a fact.
  - "Room checks" work: superlatives (`the tallest`, `the most tattoos`) and right-now checks (`checked your phone in the last 5 minutes`). Plain traits with no debate (eye colour, birth season, a vowel in your name) don't.
  - Funny everyday slips work (`said 'you too' when it made no sense`). Everyday stuff with no laugh in it doesn't (forgot a birthday, broke a phone screen, faked sick): "too common".
  - Cringe = drinking makes you look sad or exposed, not fun (cried at a movie, stalked someone, sent a nude, lied about body count, want to get married).
  - Too deep = it could cause real trouble between people in the room (dating app while in a relationship, crush on a friend's partner).

## Truth & Tonic — Truth or Drink
- File `truth-and-tonic/truth-and-tonic.json` · Prompt `Drink or share ` · Card: noun phrase, no end punctuation
- Goal: confessions worth drinking to avoid.
- Fits: people might really choose to drink instead.
- Avoid: easy answers, traumatic topics, interrogation tone.
- ✅ `the biggest lie you've told someone in this room` ❌ `your favorite food`
- Delete if: **A** no tension (nobody would drink to avoid it) · **B** easy to lie / hard to tell the truth · **C** not group fun — about a partner/relationship or inward reflection · **D** repeated concept.
- Learned rules:
  - A party game for a group: confessions should entertain the room. Relationship-focused or introspective cards kill the vibe (cut: fears in relationships, red flags, secrets from family, shame, guilt).
  - A partner-focused card can be saved by removing the partner ("…with your partner" → "…in bed").
  - (Goncalo's ratings, Dec 2026) One specific thing ("the last…", "your worst…", "your most…"), never a vague category ("the most trouble you've been in").
  - Answering must be fun for the room — drinking is the escape, not the point. Mild ones (embarrassing music, something you pretended to like) fail.
  - Best if it can be shown: phone, photo, message, browser history — hard to fake.
  - Sex and spicy are welcome; room tension ("who in this room…") works. Mean-about-others and self-judgment are out.
  - Round 4 (27 of 30 new cards rejected — "too sexual or irrelevant"): the deck already has ~7 sex cards; that's the cap. More sex variations (best sex, last time, virginity, threesome) read as too much.
  - Generic story prompts ("your best night out", "your best festival story", "a secret you've never told your parents", "something illegal you've done") are irrelevant: everyone has a bland answer. A new card needs its own sharp angle, not a variation on a theme already in the deck.

## Booze Roulette — Rank the options
- File `booze-roulette/booze-roulette.json` · Prompt `Order from best to worst:` · Card: `options` with 2–4 short phrases, no end punctuation
- Goal: hard choices with interesting trade-offs.
- Fits: no option obviously best or worst; options differ in kind, not degree.
- Avoid: obvious ranking, options too similar, boring choices.
- ✅ `["lose all memories", "never make new ones"]` ❌ `["have $1 million", "have $10"]`
- Learned rules: none yet

## Love on the Rocks — Dating
- File `love-on-the-rocks/love-on-the-rocks.json` · No prompt · Card: full question ending in `?`
- Goal: genuine connection and romantic compatibility — values, life goals, how someone loves.
- Lighter than Rum & Reflection: made for first dates and dates in general. Lighter, lower-engagement personal questions belong here.
- Fits: only makes sense between (potential) partners.
- Avoid: questions that assume an existing couple, heavy vulnerability, too sexual too fast.
- ✅ `What color best describes your personality?` ❌ `If we had a free weekend together, what would we do?`
- **Core rule (Goncalo, Dec 2026):** must work on a first date. Mix four kinds:
  - **Light personality** — food, habits, trips, guilty pleasures (`What's your most unpopular food opinion?`). Icebreakers are fine here: they show personality without pressure.
  - **Imaginative / guessing** — pattern-breakers that are funny and still revealing (`What color best describes your personality?`, `What do you think I was like in high school?`).
  - **Compatibility, straight talk** — kids, love languages, attachment style, deal breakers, open relationships, sex on the first date.
  - **Past as a lesson** — what a past relationship or being single taught you; never the pain itself.
- Learned rules (ratings in `docs/reviews/love-on-the-rocks.md`):
  - Don't assume an existing couple ("our weekend", "rules at home", "your partner").
  - No heavy vulnerability (fears about intimacy, insecurity, shame, the most painful thing a partner did) — too much for a date.
  - One card per topic (love languages, deal breakers, parents and love).

## Rum & Reflection — Deep Talk
- File `rum-and-reflection/rum-and-reflection.json` · No prompt · Card: full question ending in `?`
- Goal: meaningful, introspective conversation — deeper than Love on the Rocks, and works between friends too.
- Fits: no correct answer, can't be answered in one word.
- Avoid: small talk, trivia-like questions.
- ✅ `What belief have you held onto that you know might be wrong?` ❌ `What's your favorite movie?`
- Delete if: **A** shallow / small talk · **B** solely about relationships or "getting to know you" → move to Love on the Rocks · **D** repeated concept (keep the best of each concept).
- **Core rule (Goncalo, Dec 2026):** every card asks for the player's own point of view (on a concept, a moment of growth, or a belief) and leans positive. Three card types:
  - **"What does X mean to you?"** — concepts (happiness, respect, family, being a good person).
  - **"What did you learn from X?"** — past moments of growth (your parents' relationship, failing at something).
  - **"What do you believe about X?"** — present-day values, beliefs and opinions, not about the past (religion, friendship vs romance, deal breakers, whether people can change). Personal stance, not a debate topic — debates belong in Tequila & Taboos.
- Learned rules (ratings in `docs/reviews/rum-and-reflection.md`):
  - Painful topics only through "what did you learn", and never the heaviest ones. ❌ "your biggest failure" ✅ "What did failing at something teach you?" Darkest period, regret, grief, betrayal, loneliness, trauma, toxic → cut, even as lessons.
  - At most 1–2 cards per theme, so the same feeling doesn't repeat.
  - "Where does that come from in you" (childhood, parents) is welcome: the psychological angle.
  - Clear on first read, and it takes a story to answer, not one word or an obvious answer.
  - Prefer concrete, constructive questions over poetic or painful ones — e.g. "biggest decision" over "before and after", "obstacle you've overcome" over "most difficult experience".

## Tequila & Taboos — Hot Topics
- File `tequila-and-taboos/tequila-and-taboos.json` · No prompt · Card: full question ending in `?`
- Goal: debate on controversial or morally complex topics.
- Fits: no clear right answer; divides the room.
- Avoid: obvious consensus, politics so charged it kills the mood, questions that could really offend.
- ✅ `Is it ethical to lie to protect someone's feelings?` ❌ `Should people be kind to each other?`
- Delete only if: **A** obvious answer · **B** too aggressive (can cause real fights) or hard limit · **D** repeated concept.
- **Core rule (Goncalo, Dec 2026 — all 63 cards rated 👍, his best deck):** a big, real question about society, ethics or human nature that everyone has an opinion on and nobody can be "right" about.
  - One short question that forces a side: "Is…?", "Should…?", "Can…?", or "What's your take on…?" for complex areas.
  - Heavy topics are welcome here (death penalty, euthanasia, religion, drugs, war) because they're about ideas, not anyone's own pain.
  - Cover a mix: ethics dilemmas, systems (politics, economy, education), human nature, relationships as a concept (jealousy, monogamy), the future, and "if you could…" hypotheticals.
  - When a topic is broad, ask for a fix or a concrete position, not just a judgment ("What's missing in the education system, and how would you fix it?" beats "Does school teach what matters?").
- Learned rules:
  - Personal/reflective questions are fine — getting to know each other, or a personal taboo, is part of this deck.
  - Intellectual/academic concepts are fine (e.g. centralization vs decentralization).
  - Heated but fair debates are good ("Do women have it harder than men?" can start real fights between sexes — keep).
  - Don't turn an open question into yes/no if that makes the answer obvious; "What's your take on…" is fine.
  - Vague hypotheticals ("erase one thing") → make them specific.
  - Several cards on one theme → merge into one broad "What's your take on…" card (wealth limit + rich obligation + billionaires → wealth distribution and tax).
  - A flat yes/no gets a concrete angle to make it debatable (parent test → "mental or financial test").

## Tipsy Doodles — Adult Pictionary
- File `tipsy-doodles/tipsy-doodles.json` · No prompt · Card: short drawable phrase, no end punctuation
- Goal: fun, challenging things to draw that cause funny misreads.
- Fits: drawable in under a minute; adult humor and innuendo welcome.
- Avoid: abstract concepts, too easy/obvious items, offensive content.
- ✅ `Walk of shame` ❌ `The meaning of life`
- Must pass all four: **A** guessable · **B** within hard limits · **C** funny · **D** not a repeated concept.
- Learned rules:
  - Best cards are wordplay: a known phrase/idiom drawn literally (Pinocchio politician, fork in the road, elephant in the room, Honeymoon = honey + moon, Puppy yoga).
  - Abstract or surreal is fine if it's easy to draw or a play on words (keep: juggling clocks, melting clock, man of many masks, puppet cutting its strings). Delete if hard to guess.
  - Vague outcomes ("gone wrong") → rephrase as one concrete picture.
  - Too classic / cliché → delete (counts as C).
  - UNCONFIRMED (Claude's inference): a plain scene or innuendo with no twist is usually C — most of old ids 86–103 and 105–117 were cut.
