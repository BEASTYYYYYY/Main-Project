"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart } from "lucide-react";
import confetti from "canvas-confetti";
import FloatingHearts from "./FloatingHearts";

const lines = [
  "Out of all the people in this world...",
  "I'm endlessly grateful that life led me to you.",
  "You are my favorite hello...",
  "...and my hardest goodbye.",
  "Happy Girlfriend's Day \u2764\ufe0f",
];

function useSequentialLines(active: boolean) {
  const [visibleCount, setVisibleCount] = useState(0);

  useEffect(() => {
    if (!active) return;
    setVisibleCount(0);
    const timers = lines.map((_, i) =>
      setTimeout(() => setVisibleCount(i + 1), 1200 * (i + 1))
    );
    return () => timers.forEach(clearTimeout);
  }, [active]);

  return visibleCount;
}

function ViewportTrigger({ onEnter }: { onEnter: () => void }) {
  useEffect(() => {
    const el = document.getElementById("final-surprise");
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            onEnter();
            observer.disconnect();
          }
        });
      },
      { threshold: 0.4 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [onEnter]);

  return null;
}

export default function FinalSurprise() {
  const [inView, setInView] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const visibleCount = useSequentialLines(inView);

  const handleFinalClick = () => {
    setRevealed(true);
    const duration = 3000;
    const end = Date.now() + duration;

    (function frame() {
      confetti({
        particleCount: 4,
        angle: 60,
        spread: 60,
        origin: { x: 0 },
        colors: ["#E38AA6", "#D8B26A", "#C9B6E4", "#FADFCB"],
      });
      confetti({
        particleCount: 4,
        angle: 120,
        spread: 60,
        origin: { x: 1 },
        colors: ["#E38AA6", "#D8B26A", "#C9B6E4", "#FADFCB"],
      });
      if (Date.now() < end) requestAnimationFrame(frame);
    })();
  };

  return (
    <section
      id="final-surprise"
      aria-label="Final Surprise"
      className="relative flex min-h-[100svh] w-full flex-col items-center justify-center overflow-hidden bg-dawn-gradient px-6 py-24 text-center"
    >
      <ViewportTrigger onEnter={() => setInView(true)} />
      <FloatingHearts count={20} variant="mixed" />

      <div className="relative z-10 flex max-w-2xl flex-col items-center gap-6">
        <AnimatePresence>
          {!revealed &&
            lines.slice(0, visibleCount).map((line, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1 }}
                className={`font-display italic text-white drop-shadow-lg ${
                  i === lines.length - 1 ? "text-3xl md:text-5xl" : "text-xl md:text-3xl"
                }`}
              >
                {line}
              </motion.p>
            ))}
        </AnimatePresence>

        {!revealed && visibleCount >= lines.length && (
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleFinalClick}
            className="mt-6 rounded-full bg-white/90 px-8 py-4 font-soft font-semibold text-rose-pink shadow-glow"
          >
            I Have One Last Thing To Say
          </motion.button>
        )}

        <AnimatePresence>
          {revealed && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1 }}
              className="flex flex-col items-center gap-6"
            >
              <Heart size={48} className="fill-white text-white" />
              <p className="font-display text-3xl italic text-white drop-shadow-lg md:text-5xl">
                I love you \u2014 today, tomorrow, and every ordinary day after that.
              </p>
              <p className="font-soft text-sm uppercase tracking-[0.3em] text-white/80">
                Happy Girlfriend&apos;s Day
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
