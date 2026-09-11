# Sip Happens

Mobile-first party drinking card game. React 18 + Vite + TS + Tailwind + shadcn + framer-motion, PWA, deployed on Vercel.

- Cards: `src/data/games/<id>/<id>.json` → `{ prompt?, cards: [{ id, text | options, yesVotes, noVotes }] }`
- Decks: `src/data/categories.ts`
- Deck rules: `docs/decks.md` — read before any card work; update it when a deck changes.
- Levels are removed for now; the future structure is in `docs/levels.md`. Don't add `difficulty` to cards.
- Card evaluation framework: `.cursor/rules/card-quality-evaluation.mdc`
- Votes: Upstash Redis keys `v:<deck>:<id>:y|n` (`api/vote.js`). The JSON vote fields are not updated in production.

## Tools
- `node scripts/check-cards.mjs` → docs/reviews/checks.md (format, duplicates, flags, deck makeup)
- `node --env-file=.env scripts/export-votes.mjs` → docs/reviews/votes.md (votes ranked by Wilson lower bound)
- Card reviews: docs/reviews/<deck>.md — drafts until approved, then applied to the JSON

## Rules
- Never renumber or reuse card ids (votes are keyed by id). New id = max id + 1. Validate JSON after edits.
- Prompt + card text must read as one natural sentence.
- After adding cards, run `node scripts/add-card-ids.mjs` to give new cards ids (never touches existing ids).
- Change only what's asked; propose bigger refactors separately.
