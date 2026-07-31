"use client";
import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Shuffle, Search } from "lucide-react";
import SectionWrapper, { SectionHeading } from "./SectionWrapper";
import { reasons } from "@/data/reasons";

export default function Reasons() {
  const [query, setQuery] = useState("");
  const [favorites, setFavorites] = useState<Set<number>>(new Set());
  const [spotlight, setSpotlight] = useState<number | null>(null);

  const filtered = useMemo(() => {
    if (!query.trim()) return reasons.map((text, i) => ({ text, i }));
    return reasons
      .map((text, i) => ({ text, i }))
      .filter(({ text }) => text.toLowerCase().includes(query.toLowerCase()));
  }, [query]);

  const toggleFavorite = (i: number) => {
    setFavorites((prev) => {
      const next = new Set(prev);
      next.has(i) ? next.delete(i) : next.add(i);
      return next;
    });
  };

  const randomReason = () => {
    const idx = Math.floor(Math.random() * reasons.length);
    setSpotlight(idx);
  };

  return (
    <SectionWrapper id="reasons" label="100 Reasons I Love You">
      <SectionHeading
        eyebrow="Chapter Two"
        title="Some Reasons I Love You"
        subtitle="Not generic. Not a template. Just true."
      />

      <div className="mb-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
        <div className="flex w-full max-w-sm items-center gap-2 rounded-full glass px-4 py-2 sm:w-auto">
          <Search size={16} className="text-ink/50" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search a reason..."
            className="w-full bg-transparent font-body text-sm text-ink placeholder:text-ink/40 focus:outline-none"
            aria-label="Search reasons"
          />
        </div>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={randomReason}
          className="flex items-center gap-2 rounded-full bg-gradient-to-r from-rose-pink to-gold px-5 py-2.5 font-soft text-sm font-semibold text-white shadow-dreamy"
        >
          <Shuffle size={16} /> Random Reason
        </motion.button>
      </div>

      <AnimatePresence>
        {spotlight !== null && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, height: 0 }}
            animate={{ opacity: 1, scale: 1, height: "auto" }}
            exit={{ opacity: 0, scale: 0.9, height: 0 }}
            className="mb-10 overflow-hidden"
          >
            <div className="mx-auto max-w-xl rounded-3xl bg-gradient-to-br from-pastel-pink via-blush to-lavender p-8 text-center shadow-dreamy">
              <p className="font-display text-xl italic text-ink">
                &ldquo;{reasons[spotlight]}&rdquo;
              </p>
              <p className="mt-2 font-soft text-xs uppercase tracking-widest text-ink/50">
                reason #{spotlight + 1}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.slice(0, 24).map(({ text, i }) => (
          <motion.div
            key={i}
            layout
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: (i % 6) * 0.05 }}
            whileHover={{ y: -6 }}
            className="relative flex flex-col justify-between rounded-2xl glass p-5 shadow-dreamy"
          >
            <p className="font-body text-sm leading-relaxed text-ink/85">{text}</p>
            <div className="mt-4 flex items-center justify-between">
              <span className="font-soft text-xs text-ink/40">#{i + 1}</span>
              <button
                onClick={() => toggleFavorite(i)}
                aria-label={favorites.has(i) ? "Unfavorite reason" : "Favorite reason"}
                className="rounded-full p-1.5 transition hover:bg-white/60"
              >
                <Heart
                  size={16}
                  className={favorites.has(i) ? "fill-rose-pink text-rose-pink" : "text-ink/40"}
                />
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="mt-8 text-center font-body text-ink/60">
          No reasons match that search \u2014 but there are still 100 of them.
        </p>
      )}

      {filtered.length > 24 && (
        <p className="mt-8 text-center font-soft text-sm text-ink/50">
          Showing 24 of {filtered.length} reasons. Refine your search to see more specific ones.
        </p>
      )}

      <p className="mt-6 text-center font-soft text-sm text-rose-pink">
        {favorites.size > 0
          ? `You've favorited ${favorites.size} reason${favorites.size === 1 ? "" : "s"} \u2014 good taste.`
          : "Tap the heart on any reason to save your favorites."}
      </p>
    </SectionWrapper>
  );
}
