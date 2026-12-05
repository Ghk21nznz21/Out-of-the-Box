import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, ThumbsDown, ThumbsUp, Copy, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { games } from "@/data/categories";
import { toast } from "sonner";

/**
 * Owner-only card review: rate every card good/bad (+ optional note).
 * Ratings live in localStorage; export them as JSON for analysis.
 * Not linked from the game — open /review directly.
 */

type Card = { id: number; text?: string; options?: string[] };
type DeckData = { prompt?: string; cards: Card[] };
type Rating = { r: "good" | "bad"; reasons?: string[]; note?: string };

const BAD_REASONS = [
  "Too deep",
  "Too intense",
  "Too mild",
  "Boring",
  "Confusing",
  "Badly worded",
  "Cringe",
  "Mean",
  "Too niche",
  "Wrong deck",
  "Duplicate",
];
type Ratings = Record<string, Record<number, Rating>>;
type Filter = "unrated" | "all" | "good" | "bad";

const STORAGE_KEY = "sip-review-ratings-v1";

const deckFiles = import.meta.glob<DeckData>("../data/games/*/*.json", {
  eager: true,
  import: "default",
});
const DECKS: Record<string, DeckData> = Object.fromEntries(
  Object.entries(deckFiles).map(([path, data]) => [path.split("/").slice(-2, -1)[0], data]),
);

const load = (): Ratings => {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
  } catch {
    return {};
  }
};

const cardLabel = (prompt: string | undefined, card: Card) =>
  card.options
    ? `${prompt ?? ""} ${card.options.join(" / ")}`.trim()
    : `${prompt ?? ""} ${card.text ?? ""}`.replace(/\s+/g, " ").trim();

const Review = () => {
  const navigate = useNavigate();
  const [ratings, setRatings] = useState<Ratings>(load);
  const [deckId, setDeckId] = useState(games[0].id);
  const [filter, setFilter] = useState<Filter>("unrated");
  // Cards rated since the deck/filter last changed stay visible so reasons can be picked.
  const [pinned, setPinned] = useState<Set<number>>(new Set());
  useEffect(() => setPinned(new Set()), [deckId, filter]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(ratings));
    // In dev, also save to docs/reviews/ratings.json (see vite.config.ts).
    if (import.meta.env.DEV && Object.keys(ratings).length)
      fetch("/__ratings", { method: "POST", body: JSON.stringify(ratings) }).catch(() => {});
  }, [ratings]);

  const deck = DECKS[deckId];
  const deckRatings = ratings[deckId] ?? {};

  const cards = useMemo(
    () =>
      (deck?.cards ?? []).filter((c) => {
        const r = deckRatings[c.id]?.r;
        if (filter === "unrated") return !r || pinned.has(c.id);
        if (filter === "all") return true;
        return r === filter;
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [deckId, filter, ratings],
  );

  const setRating = (id: number, r: Rating["r"]) => {
    setPinned((p) => new Set(p).add(id));
    setRatings((prev) => {
      const d = { ...(prev[deckId] ?? {}) };
      if (d[id]?.r === r) delete d[id];
      else d[id] = { note: d[id]?.note, r, reasons: r === "bad" ? d[id]?.reasons : undefined };
      return { ...prev, [deckId]: d };
    });
  };

  const toggleReason = (id: number, reason: string) =>
    setRatings((prev) => {
      const d = { ...(prev[deckId] ?? {}) };
      if (!d[id]) return prev;
      const cur = d[id].reasons ?? [];
      const reasons = cur.includes(reason) ? cur.filter((x) => x !== reason) : [...cur, reason];
      d[id] = { ...d[id], reasons: reasons.length ? reasons : undefined };
      return { ...prev, [deckId]: d };
    });

  const setNote = (id: number, note: string) =>
    setRatings((prev) => {
      const d = { ...(prev[deckId] ?? {}) };
      if (!d[id]) return prev;
      d[id] = { ...d[id], note: note || undefined };
      return { ...prev, [deckId]: d };
    });

  const exportJson = () => JSON.stringify(ratings);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(exportJson());
      toast.success("Ratings copied — paste them to Claude");
    } catch {
      toast.error("Copy failed — use Download instead");
    }
  };

  const download = () => {
    const blob = new Blob([JSON.stringify(ratings, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "card-ratings.json";
    a.click();
    URL.revokeObjectURL(a.href);
  };

  const count = (id: string) => {
    const d = Object.values(ratings[id] ?? {});
    return {
      good: d.filter((x) => x.r === "good").length,
      bad: d.filter((x) => x.r === "bad").length,
      total: DECKS[id]?.cards.length ?? 0,
    };
  };

  const c = count(deckId);

  return (
    <div className="min-h-screen bg-background p-4">
      <div className="max-w-2xl mx-auto">
        <div className="flex items-center gap-2 mb-4">
          <Button variant="ghost" size="icon" onClick={() => navigate("/")}>
            <ArrowLeft />
          </Button>
          <h1 className="text-2xl font-bold flex-1">Card review</h1>
          <Button variant="outline" size="sm" onClick={copy}>
            <Copy className="w-4 h-4 mr-1" /> Copy
          </Button>
          <Button variant="outline" size="sm" onClick={download}>
            <Download className="w-4 h-4" />
          </Button>
        </div>

        <div className="flex gap-2 overflow-x-auto pb-2 mb-3">
          {games.map((g) => {
            const n = count(g.id);
            return (
              <button
                key={g.id}
                onClick={() => setDeckId(g.id)}
                className={`shrink-0 rounded-full px-3 py-1.5 text-sm border ${
                  g.id === deckId ? "bg-primary text-primary-foreground" : "bg-card"
                }`}
              >
                {g.emoji} {g.name}{" "}
                <span className="opacity-70">
                  {n.good + n.bad}/{n.total}
                </span>
              </button>
            );
          })}
        </div>

        <div className="text-sm text-muted-foreground mb-2">
          {games.find((g) => g.id === deckId)?.origin} · 👍 {c.good} · 👎 {c.bad} · unrated{" "}
          {c.total - c.good - c.bad}
        </div>

        <div className="flex gap-2 mb-4">
          {(["unrated", "all", "good", "bad"] as Filter[]).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`rounded-md px-3 py-1 text-sm border capitalize ${
                f === filter ? "bg-secondary font-semibold" : ""
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="space-y-2 pb-20">
          {cards.length === 0 && (
            <p className="text-center text-muted-foreground py-10">Nothing here 🎉</p>
          )}
          {cards.map((card) => {
            const r = deckRatings[card.id];
            return (
              <div
                key={card.id}
                className={`rounded-lg border p-3 bg-card ${
                  r?.r === "good"
                    ? "border-green-500"
                    : r?.r === "bad"
                      ? "border-red-500"
                      : ""
                }`}
              >
                <div className="flex items-start gap-3">
                  <span className="text-xs text-muted-foreground pt-1 w-7 shrink-0">
                    #{card.id}
                  </span>
                  <p className="flex-1">{cardLabel(deck.prompt, card)}</p>
                  <div className="flex gap-1 shrink-0">
                    <Button
                      size="icon"
                      variant={r?.r === "good" ? "default" : "outline"}
                      className={r?.r === "good" ? "bg-green-600 hover:bg-green-700" : ""}
                      onClick={() => setRating(card.id, "good")}
                      aria-label="Good"
                    >
                      <ThumbsUp className="w-4 h-4" />
                    </Button>
                    <Button
                      size="icon"
                      variant={r?.r === "bad" ? "default" : "outline"}
                      className={r?.r === "bad" ? "bg-red-600 hover:bg-red-700" : ""}
                      onClick={() => setRating(card.id, "bad")}
                      aria-label="Bad"
                    >
                      <ThumbsDown className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
                {r?.r === "bad" && (
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {BAD_REASONS.map((reason) => {
                      const on = r.reasons?.includes(reason);
                      return (
                        <button
                          key={reason}
                          onClick={() => toggleReason(card.id, reason)}
                          className={`rounded-full border px-2.5 py-0.5 text-xs ${
                            on ? "bg-red-600 text-white border-red-600" : "text-muted-foreground"
                          }`}
                        >
                          {reason}
                        </button>
                      );
                    })}
                  </div>
                )}
                {r && (
                  <input
                    className="mt-2 w-full rounded-md border bg-background px-2 py-1 text-sm"
                    placeholder="Why? (optional)"
                    defaultValue={r.note ?? ""}
                    onBlur={(e) => setNote(card.id, e.target.value.trim())}
                  />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Review;
