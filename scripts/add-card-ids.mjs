/**
 * Gives every card without an id a new one (max id in its deck + 1) and fills missing vote counts.
 * Never changes existing ids — votes are keyed by id. Exits with an error on duplicate ids.
 * Run: node scripts/add-card-ids.mjs
 */
import { readdirSync, readFileSync, writeFileSync } from "fs";
import { join } from "path";
import { fileURLToPath } from "url";

const GAMES_DIR = fileURLToPath(new URL("../src/data/games/", import.meta.url));
let failed = false;

for (const entry of readdirSync(GAMES_DIR, { withFileTypes: true })) {
  if (!entry.isDirectory()) continue;
  const deck = entry.name;
  const path = join(GAMES_DIR, deck, `${deck}.json`);
  const before = readFileSync(path, "utf8");
  const data = JSON.parse(before);

  const ids = data.cards.map((c) => c.id).filter((id) => id != null);
  const dupes = [...new Set(ids.filter((id, i) => ids.indexOf(id) !== i))];
  if (dupes.length) {
    console.error(`${deck}: duplicate ids ${dupes.join(", ")} — fix by hand`);
    failed = true;
    continue;
  }

  let nextId = Math.max(0, ...ids) + 1;
  let added = 0;
  data.cards = data.cards.map((card) => {
    const id = card.id ?? (added++, nextId++);
    return { id, ...card, yesVotes: card.yesVotes ?? 0, noVotes: card.noVotes ?? 0 };
  });

  const after = JSON.stringify(data, null, 2) + "\n";
  if (after !== before) writeFileSync(path, after);
  console.log(`${deck}: ${data.cards.length} cards, ${added} new ids`);
}

process.exit(failed ? 1 : 0);
