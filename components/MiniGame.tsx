"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, CloudRain, Play, RotateCcw } from "lucide-react";
import SectionWrapper, { SectionHeading } from "./SectionWrapper";

interface FallingItem {
  id: number;
  left: number;
  isHeart: boolean;
  duration: number;
}

const GAME_DURATION = 30;
const WIN_SCORE = 15;

export default function MiniGame() {
  const [playing, setPlaying] = useState(false);
  const [finished, setFinished] = useState(false);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(GAME_DURATION);
  const [items, setItems] = useState<FallingItem[]>([]);
  const nextId = useRef(0);
  const spawnRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const cleanup = useCallback(() => {
    if (spawnRef.current) clearInterval(spawnRef.current);
    if (timerRef.current) clearInterval(timerRef.current);
  }, []);

  const start = () => {
    setPlaying(true);
    setFinished(false);
    setScore(0);
    setTimeLeft(GAME_DURATION);
    setItems([]);

    spawnRef.current = setInterval(() => {
      setItems((prev) => [
        ...prev.slice(-14),
        {
          id: nextId.current++,
          left: 5 + Math.random() * 90,
          isHeart: Math.random() > 0.35,
          duration: 3.5 + Math.random() * 2,
        },
      ]);
    }, 550);

    timerRef.current = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          cleanup();
          setPlaying(false);
          setFinished(true);
          return 0;
        }
        return t - 1;
      });
    }, 1000);
  };

  useEffect(() => cleanup, [cleanup]);

  const catchItem = (item: FallingItem) => {
    setItems((prev) => prev.filter((i) => i.id !== item.id));
    setScore((s) => (item.isHeart ? s + 1 : Math.max(0, s - 1)));
  };

  const won = score >= WIN_SCORE;

  return (
    <SectionWrapper id="mini-game" label="Mini Game" className="bg-lavender/20">
      <SectionHeading
        eyebrow="Chapter Ten"
        title="Catch My Heart"
        subtitle="Collect hearts, dodge the rain clouds. Reach 15 to win."
      />

      <div className="relative mx-auto h-[420px] max-w-2xl overflow-hidden rounded-3xl bg-gradient-to-b from-sky-100 via-blush to-peach/60 shadow-dreamy">
        {!playing && !finished && (
          <div className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-4 bg-white/50 backdrop-blur-sm">
            <p className="font-body text-sm text-ink/70">Tap hearts as they fall. Avoid the clouds.</p>
            <button
              onClick={start}
              className="flex items-center gap-2 rounded-full bg-gradient-to-r from-rose-pink to-gold px-6 py-3 font-soft font-semibold text-white shadow-dreamy"
            >
              <Play size={18} /> Start Game
            </button>
          </div>
        )}

        {finished && (
          <div className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-4 bg-white/70 px-6 text-center backdrop-blur-sm">
            {won ? (
              <p className="font-display text-2xl italic text-ink">
                You found all the pieces of my heart ❤️
              </p>
            ) : (
              <p className="font-display text-xl italic text-ink">
                You caught {score} hearts \u2014 close! Want to try again?
              </p>
            )}
            <button
              onClick={start}
              className="flex items-center gap-2 rounded-full bg-gradient-to-r from-rose-pink to-gold px-6 py-3 font-soft font-semibold text-white shadow-dreamy"
            >
              <RotateCcw size={16} /> Play Again
            </button>
          </div>
        )}

        {playing && (
          <div className="absolute left-0 right-0 top-0 z-20 flex justify-between px-5 py-3 font-soft text-sm text-ink/70">
            <span>Score: {score}</span>
            <span>Time: {timeLeft}s</span>
          </div>
        )}

        <AnimatePresence>
          {items.map((item) => (
            <motion.button
              key={item.id}
              initial={{ top: "-10%" }}
              animate={{ top: "105%" }}
              exit={{ opacity: 0 }}
              transition={{ duration: item.duration, ease: "linear" }}
              onAnimationComplete={() =>
                setItems((prev) => prev.filter((i) => i.id !== item.id))
              }
              onClick={() => catchItem(item)}
              style={{ left: `${item.left}%` }}
              aria-label={item.isHeart ? "Catch heart" : "Avoid cloud"}
              className="absolute -translate-x-1/2"
            >
              {item.isHeart ? (
                <Heart size={28} className="fill-rose-pink text-rose-pink drop-shadow" />
              ) : (
                <CloudRain size={28} className="text-light-purple drop-shadow" />
              )}
            </motion.button>
          ))}
        </AnimatePresence>
      </div>
    </SectionWrapper>
  );
}
