import { useState, useEffect, useCallback } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { PlayingCard } from "@/components/PlayingCard";
import { games } from "@/data/categories";
import { motion } from "framer-motion";
import { submitVote } from "@/lib/feedback";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselApi,
} from "@/components/ui/carousel";

// Import all card data
import brandystormData from "@/data/games/brandystorm/brandystorm.json";
import loveOnTheRocksData from "@/data/games/love-on-the-rocks/love-on-the-rocks.json";
import rumAndReflectionData from "@/data/games/rum-and-reflection/rum-and-reflection.json";
import tequilaAndTaboosData from "@/data/games/tequila-and-taboos/tequila-and-taboos.json";
import shotsFiredData from "@/data/games/shots-fired/shots-fired.json";
import tipsyDoodlesData from "@/data/games/tipsy-doodles/tipsy-doodles.json";
import truthAndTonicData from "@/data/games/truth-and-tonic/truth-and-tonic.json";
import boozeRouletteData from "@/data/games/booze-roulette/booze-roulette.json";

interface Card {
  id: number;
  text?: string;
  options?: string[];
  yesVotes?: number;
  noVotes?: number;
}

interface GameCardDataEntry {
  cards: Card[];
  prompt?: string;
}

// Map game IDs to their card data
const gameCardData: Record<string, GameCardDataEntry> = {
  brandystorm: brandystormData,
  "love-on-the-rocks": loveOnTheRocksData,
  "rum-and-reflection": rumAndReflectionData,
  "tequila-and-taboos": tequilaAndTaboosData,
  "shots-fired": shotsFiredData,
  "tipsy-doodles": tipsyDoodlesData,
  "truth-and-tonic": truthAndTonicData,
  "booze-roulette": boozeRouletteData,
};

const GamePlay = () => {
  const navigate = useNavigate();
  const { gameId } = useParams();
  const [allCards, setAllCards] = useState<Card[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [carouselApi, setCarouselApi] = useState<CarouselApi>();
  /** Tracks vote per card id for this session (UI state). */
  const [votesByCardId, setVotesByCardId] = useState<Record<number, boolean>>({});

  const game = games.find((g) => g.id === gameId);

  const handleVote = useCallback(
    (cardId: number, vote: boolean) => {
      if (!gameId) return;
      setVotesByCardId((prev) => ({ ...prev, [cardId]: vote }));
      submitVote(gameId, cardId, vote);
    },
    [gameId],
  );

  useEffect(() => {
    const loadCards = () => {
      if (!game || !gameId) return;

      try {
        const cardData = gameCardData[gameId];
        const cards = cardData?.cards ?? [];
        const shuffled = [...cards].sort(() => Math.random() - 0.5);
        setAllCards(shuffled);
      } catch (error) {
        console.error("Error loading cards:", error);
        setAllCards([]);
      } finally {
        setIsLoading(false);
      }
    };

    loadCards();
  }, [game, gameId]);

  useEffect(() => {
    if (!carouselApi) return;

    carouselApi.on("select", () => {
      setCurrentIndex(carouselApi.selectedScrollSnap());
    });
  }, [carouselApi]);

  if (!game || game.comingSoon) {
    navigate("/");
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20 p-4 md:p-6">
      <div className="max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6"
        >
          <div className="flex items-center justify-between mb-4">
            <Button
              variant="ghost"
              onClick={() => navigate("/")}
              className="text-foreground hover:bg-muted"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
          </div>

          <div className="mb-6">
            <h1 className="text-2xl font-bold text-foreground mb-1">
              {game.name}
            </h1>
            <p className="text-sm text-muted-foreground">
              Card {allCards.length > 0 ? currentIndex + 1 : 0} of{" "}
              {allCards.length}
            </p>
          </div>
        </motion.div>
        {isLoading ? (
          <></>
        ) : allCards.length === 0 ? (
          <div className="text-center py-12 text-muted-foreground">
            No cards avaliable
          </div>
        ) : (
          <Carousel
            setApi={setCarouselApi}
            opts={{ loop: true }}
            className="w-full"
          >
            <CarouselContent>
              {allCards.map((card, index) => (
                <CarouselItem key={index}>
                  <PlayingCard
                    prompt={gameCardData[gameId]?.prompt}
                    content={card.text}
                    color={game.color}
                    options={card.options}
                    onVote={(vote) => handleVote(card.id, vote)}
                    voted={votesByCardId[card.id] ?? null}
                  />
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
        )}
      </div>
    </div>
  );
};

export default GamePlay;
