/**
 * Exports card votes from Upstash Redis to docs/reviews/votes.md.
 * Ranks by the Wilson lower bound (95%) so 1/1 doesn't beat 40/50. Cards under MIN_VOTES are listed separately.
 * Run from the repo root: node --env-file=.env scripts/export-votes.mjs
 */
import { readdirSync, readFileSync, writeFileSync } from "fs";
import { join } from "path";
import { fileURLToPath } from "url";
import { Redis } from "@upstash/redis";

const ROOT = fileURLToPath(new URL("..", import.meta.url));
const GAMES_DIR = join(ROOT, "src/data/games");
const OUT = join(ROOT, "docs/reviews/votes.md");
const MIN_VOTES = 5;

function wilsonLower(yes, n, z = 1.96) {
  if (!n) return 0;
  const p = yes / n;
  return (p + (z * z) / (2 * n) - z * Math.sqrt((p * (1 - p) + (z * z) / (4 * n)) / n)) / (1 + (z * z) / n);
}

const redis = Redis.fromEnv();
const counts = {}; // "deck:id" -> { y, n }
let cursor = "0";
do {
  const [next, keys] = await redis.scan(cursor, { match: "v:*", count: 1000 });
  cursor = String(next);
  if (keys.length) {
    const values = await redis.mget(...keys);
    keys.forEach((key, i) => {
      const [, deck, id, yn] = key.split(":");
      const c = (counts[`${deck}:${id}`] ??= { y: 0, n: 0 });
      c[yn] = Number(values[i] ?? 0);
    });
  }
} while (cursor !== "0");

const out = ["# Card votes", "", `Exported ${new Date().toISOString().slice(0, 10)}. Score = Wilson lower bound of yes-rate (0–1). Only cards with ≥${MIN_VOTES} votes are ranked.`, ""];
for (const e of readdirSync(GAMES_DIR, { withFileTypes: true }).filter((e) => e.isDirectory())) {
  const deck = JSON.parse(readFileSync(join(GAMES_DIR, e.name, `${e.name}.json`), "utf8"));
  const rows = deck.cards.map((c) => {
    const { y, n } = counts[`${e.name}:${c.id}`] ?? { y: 0, n: 0 };
    return { id: c.id, text: c.text ?? c.options.join(" / "), y, n, total: y + n, score: wilsonLower(y, y + n) };
  });
  const ranked = rows.filter((r) => r.total >= MIN_VOTES).sort((a, b) => b.score - a.score);
  const votes = rows.reduce((s, r) => s + r.total, 0);
  out.push(`## ${e.name}`, "", `${votes} votes · ${ranked.length}/${rows.length} cards ranked`, "");
  if (ranked.length) {
    out.push("| id | 👍 | 👎 | score | card |", "|---|---|---|---|---|");
    ranked.forEach((r) => out.push(`| ${r.id} | ${r.y} | ${r.n} | ${r.score.toFixed(2)} | ${r.text.replace(/\|/g, "\\|")} |`));
    out.push("");
  }
}
writeFileSync(OUT, out.join("\n"));
console.log(`Wrote docs/reviews/votes.md (${Object.keys(counts).length} cards with votes)`);
