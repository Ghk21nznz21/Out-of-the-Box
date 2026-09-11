/**
 * Vercel serverless: POST { category, id, vote } to increment yes/no in Upstash Redis.
 * Only accepts existing deck + card ids. Per IP: max 10 votes a minute, 1 vote per card per hour.
 * Set UPSTASH_REDIS_REST_URL and UPSTASH_REDIS_REST_TOKEN in Vercel (or .env for vercel dev).
 */
import { createRequire } from "node:module";
import { Redis } from "@upstash/redis";

const require = createRequire(import.meta.url);
const DECKS = {
  brandystorm: require("../src/data/games/brandystorm/brandystorm.json"),
  "love-on-the-rocks": require("../src/data/games/love-on-the-rocks/love-on-the-rocks.json"),
  "rum-and-reflection": require("../src/data/games/rum-and-reflection/rum-and-reflection.json"),
  "tequila-and-taboos": require("../src/data/games/tequila-and-taboos/tequila-and-taboos.json"),
  "shots-fired": require("../src/data/games/shots-fired/shots-fired.json"),
  "tipsy-doodles": require("../src/data/games/tipsy-doodles/tipsy-doodles.json"),
  "truth-and-tonic": require("../src/data/games/truth-and-tonic/truth-and-tonic.json"),
  "booze-roulette": require("../src/data/games/booze-roulette/booze-roulette.json"),
};
const CARD_IDS = new Map(
  Object.entries(DECKS).map(([deck, data]) => [deck, new Set(data.cards.map((c) => c.id))]),
);

const MAX_VOTES_PER_MINUTE = 10;
const SAME_CARD_COOLDOWN_SECONDS = 60 * 60;
const redis = Redis.fromEnv();

function clientIp(req) {
  const ip = req.headers["x-real-ip"] ?? req.headers["x-forwarded-for"]?.split(",")[0];
  return ip?.trim() || req.socket?.remoteAddress || "unknown";
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).end();
  }

  const { category, id: cardId, vote } = req.body ?? {};
  if (
    typeof category !== "string" ||
    typeof cardId !== "number" ||
    typeof vote !== "boolean"
  ) {
    return res
      .status(400)
      .json({ error: "Need category (string), id (number), vote (boolean)" });
  }
  if (!CARD_IDS.get(category)?.has(cardId)) {
    return res.status(404).json({ error: "Card not found" });
  }

  try {
    const ip = clientIp(req);
    const rateKey = `rl:${ip}:${Math.floor(Date.now() / 60000)}`;
    const count = await redis.incr(rateKey);
    if (count === 1) await redis.expire(rateKey, 60);
    if (count > MAX_VOTES_PER_MINUTE) {
      return res.status(429).json({ error: "Too many votes, slow down" });
    }

    const firstVote = await redis.set(`vd:${ip}:${category}:${cardId}`, 1, {
      nx: true,
      ex: SAME_CARD_COOLDOWN_SECONDS,
    });
    if (!firstVote) {
      return res.status(409).json({ error: "Already voted on this card" });
    }

    const key = `v:${category}:${cardId}:${vote ? "y" : "n"}`;
    await redis.incr(key);
    return res.status(200).json({ ok: true });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}
