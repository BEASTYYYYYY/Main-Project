"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, X } from "lucide-react";
import SectionWrapper, { SectionHeading } from "./SectionWrapper";
import { secretNotes, SecretNote } from "@/data/letters";

function Typewriter({ text }: { text: string }) {
  const [shown, setShown] = useState("");

  useEffect(() => {
    setShown("");
    let i = 0;
    const interval = setInterval(() => {
      i += 1;
      setShown(text.slice(0, i));
      if (i >= text.length) clearInterval(interval);
    }, 18);
    return () => clearInterval(interval);
  }, [text]);

  return (
    <p className="font-display text-lg italic leading-relaxed text-ink">
      {shown}
      <span className="animate-pulse">|</span>
    </p>
  );
}

export default function SecretNotes() {
  const [active, setActive] = useState<SecretNote | null>(null);

  return (
    <SectionWrapper id="secret-notes" label="Secret Notes" className="bg-blush/30">
      <SectionHeading
        eyebrow="Chapter Nine"
        title="Secret Notes"
        subtitle="Ten little envelopes. Ten little truths."
      />

      <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 md:grid-cols-5">
        {secretNotes.map((note, i) => (
          <motion.button
            key={note.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: i * 0.06 }}
            animate={{ y: [0, -8, 0] }}
            style={{ animationDelay: `${i * 0.3}s` }}
            whileHover={{ scale: 1.08, rotate: -3 }}
            onClick={() => setActive(note)}
            aria-label={`Open envelope: ${note.title}`}
            className="flex flex-col items-center gap-2"
          >
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3 + i * 0.2, repeat: Infinity, ease: "easeInOut" }}
              className="flex h-16 w-20 items-center justify-center rounded-lg bg-gradient-to-br from-white to-blush shadow-dreamy"
            >
              <Mail size={22} className="text-rose-pink" />
            </motion.div>
            <span className="font-soft text-xs text-ink/60">Letter {i + 1}</span>
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-ink/40 px-6 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.85, rotateX: -20 }}
              animate={{ opacity: 1, scale: 1, rotateX: 0 }}
              exit={{ opacity: 0, scale: 0.85 }}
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
              <Typewriter text={active.body} />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </SectionWrapper>
  );
}
