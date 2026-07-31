"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Gift, X } from "lucide-react";
import SectionWrapper, { SectionHeading } from "./SectionWrapper";
import { openWhenLetters, OpenWhenLetter } from "@/data/letters";

export default function OpenWhen() {
  const [active, setActive] = useState<OpenWhenLetter | null>(null);

  return (
    <SectionWrapper id="letters" label="Open When Letters" className="bg-lavender/30">
      <SectionHeading
        eyebrow="Chapter Four"
        title="Open When..."
        subtitle="Little letters for the moments that need them most."
      />

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {openWhenLetters.map((letter, i) => (
          <motion.button
            key={letter.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            whileHover={{ y: -8, rotate: -1 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => setActive(letter)}
            className="group flex flex-col items-center gap-4 rounded-3xl bg-gradient-to-br from-white to-blush p-8 text-center shadow-dreamy"
          >
            <motion.div
              whileHover={{ rotate: [0, -8, 8, 0] }}
              transition={{ duration: 0.5 }}
              className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-rose-pink to-gold text-white shadow-glow"
            >
              <Gift size={26} />
            </motion.div>
            <p className="font-display text-lg italic text-ink">{letter.title}</p>
            <span className="font-soft text-xs uppercase tracking-widest text-ink/40 group-hover:text-rose-pink">
              tap to open
            </span>
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-ink/40 px-6 backdrop-blur-sm"
            onClick={() => setActive(null)}
            role="dialog"
            aria-modal="true"
            aria-label={active.title}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.85, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.85, y: 20 }}
              transition={{ type: "spring", damping: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md rounded-3xl bg-warm-white p-8 shadow-dreamy"
            >
              <button
                onClick={() => setActive(null)}
                aria-label="Close letter"
                className="absolute right-4 top-4 rounded-full p-1.5 hover:bg-blush"
              >
                <X size={18} />
              </button>
              <p className="mb-3 font-soft text-xs uppercase tracking-widest text-gold">
                {active.title}
              </p>
              <p className="font-display text-lg italic leading-relaxed text-ink">
                {active.body}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </SectionWrapper>
  );
}
