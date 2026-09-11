# Levels (not in use)

Levels were removed while the decks are under construction — focus is quality over quantity.
This file keeps the ideal structure so levels can come back later. Nothing in the app reads it.

## Structure

- Level = intensity of the deck's main focus: 1 light · 2 medium · 3 maximum.
- Stored per card as `difficulty: 1 | 2 | 3` in the deck JSON.
- In the app: a Level filter on the play screen, and the level shown as "Points" (sips).
- A card is mislevelled when its intensity doesn't match its deck's description below.
- Aim for a rough balance of cards per level in each deck.

## Per deck

| Deck | 1 | 2 | 3 |
|---|---|---|---|
| Shots Fired | safe playful guesses | cheeky | spicy roasts |
| BrandyStorm | common experiences | mild confessions | shocking secrets |
| Truth & Tonic | easy confessions | awkward truths | risky truths people drink to avoid |
| Booze Roulette | fun hypotheticals | real trade-offs | genuinely terrible or existential choices |
| Love on the Rocks | light connection | relationship history and values | deep compatibility and intimacy |
| Rum & Reflection | gentle self-reflection | personal values and growth | raw vulnerability, life-changing moments |
| Tequila & Taboos | mild debate | contested opinions | highly divisive moral dilemmas |
| Tipsy Doodles | suggestive concepts | cheeky scenes | explicitly adult themes |

## Bringing levels back

1. Add `difficulty` to every card (last full set is in git history before levels were removed, commit f709728).
2. Restore the Level filter in `src/pages/GamePlay.tsx` and the Points label in `src/components/PlayingCard.tsx`.
3. Move the level guidance back into `docs/decks.md` and the Cursor card rules.
