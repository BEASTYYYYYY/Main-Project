"use client";
import { useMemo } from "react";
import { motion } from "framer-motion";
import { Heart, Sparkle } from "lucide-react";
import { usePrefersReducedMotion } from "@/hooks/useReducedMotion";

interface FloatingHeartsProps {
  count?: number;
  variant?: "hearts" | "sparkles" | "mixed";
  className?: string;
}

export default function FloatingHearts({
  count = 14,
  variant = "mixed",
  className = "",
}: FloatingHeartsProps) {
  const prefersReduced = usePrefersReducedMotion();

  const items = useMemo(
    () =>
      Array.from({ length: count }).map((_, i) => ({
        id: i,
        left: Math.random() * 100,
        size: 10 + Math.random() * 22,
        duration: 10 + Math.random() * 14,
        delay: Math.random() * 10,
        isHeart: variant === "hearts" ? true : variant === "sparkles" ? false : Math.random() > 0.4,
        opacity: 0.25 + Math.random() * 0.45,
      })),
    [count, variant]
  );

  if (prefersReduced) return null;

  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
      {items.map((item) => (
        <motion.div
          key={item.id}
          className="absolute"
          style={{ left: `${item.left}%`, opacity: item.opacity, bottom: "-40px" }}
          initial={{ y: 0, opacity: 0 }}
          animate={{ y: "-120vh", opacity: [0, item.opacity, item.opacity, 0], rotate: [0, 15, -15, 0] }}
          transition={{
            duration: item.duration,
            delay: item.delay,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          {item.isHeart ? (
            <Heart
              size={item.size}
              className="text-rose-pink fill-rose-pink/60"
              strokeWidth={1}
            />
          ) : (
            <Sparkle size={item.size * 0.8} className="text-gold fill-gold/50" strokeWidth={1} />
          )}
        </motion.div>
      ))}
    </div>
  );
}
