"use client";
import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { SectionHeading } from "./SectionWrapper";
import { starMessages } from "@/data/sky";

interface Star {
  id: number;
  top: number;
  left: number;
  size: number;
  delay: number;
  message: string;
}

export default function InteractiveSky() {
  const stars = useMemo<Star[]>(
    () =>
      Array.from({ length: 90 }).map((_, i) => ({
        id: i,
        top: Math.random() * 92,
        left: Math.random() * 98,
        size: 1 + Math.random() * 2.4,
        delay: Math.random() * 5,
        message: starMessages[i % starMessages.length].message,
      })),
    []
  );

  const [active, setActive] = useState<Star | null>(null);

  return (
    <section
      id="sky"
      aria-label="Interactive Sky"
      className="relative w-full overflow-hidden bg-[#0d0a1f] px-6 py-24 md:py-32"
    >
      <div className="relative z-10 mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Chapter Six"
          title="A Sky Full of Us"
          subtitle="Click any star to reveal a memory, a compliment, or a tiny message."
        />
      </div>

      <div className="relative mx-auto h-[420px] max-w-5xl md:h-[520px]">
        {stars.map((star) => (
          <motion.button
            key={star.id}
            onClick={() => setActive(star)}
            aria-label="Reveal a message"
            className="absolute rounded-full bg-white"
            style={{
              top: `${star.top}%`,
              left: `${star.left}%`,
              width: star.size * 4,
              height: star.size * 4,
            }}
            animate={{ opacity: [0.3, 1, 0.3], scale: [0.9, 1.2, 0.9] }}
            transition={{ duration: 2.5 + star.delay * 0.3, repeat: Infinity, ease: "easeInOut" }}
            whileHover={{ scale: 2 }}
          />
        ))}
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 px-6 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.85 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-sm rounded-3xl bg-gradient-to-br from-[#241733] to-[#4a2a52] p-8 text-center shadow-glow"
            >
              <button
                onClick={() => setActive(null)}
                aria-label="Close"
                className="absolute right-4 top-4 rounded-full p-1.5 text-white/70 hover:bg-white/10"
              >
                <X size={18} />
              </button>
              <p className="font-display text-xl italic text-white">{active.message}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
