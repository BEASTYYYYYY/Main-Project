"use client";
import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { Sparkles } from "lucide-react";
import FloatingHearts from "./FloatingHearts";

export default function Hero({ onEnter }: { onEnter: () => void }) {
  const cloudsRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!cloudsRef.current) return;
    const clouds = cloudsRef.current.querySelectorAll<HTMLElement>(".cloud");
    clouds.forEach((cloud, i) => {
      gsap.to(cloud, {
        x: i % 2 === 0 ? 60 : -60,
        duration: 8 + i * 2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    });
  }, []);

  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] w-full flex-col items-center justify-center overflow-hidden bg-day-gradient text-center"
    >
      {/* Animated soft sky glow */}
      <div className="absolute inset-0">
        <div className="absolute -left-20 top-10 h-72 w-72 rounded-full bg-pastel-pink/40 blur-3xl" />
        <div className="absolute right-0 top-1/3 h-96 w-96 rounded-full bg-lavender/50 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 h-80 w-80 rounded-full bg-peach/50 blur-3xl" />
      </div>

      {/* Clouds */}
      <div ref={cloudsRef} className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="cloud absolute left-[10%] top-[18%] h-16 w-40 rounded-full bg-white/60 blur-md" />
        <div className="cloud absolute left-[60%] top-[28%] h-20 w-52 rounded-full bg-white/50 blur-md" />
        <div className="cloud absolute left-[30%] top-[65%] h-14 w-36 rounded-full bg-white/50 blur-md" />
        <div className="cloud absolute left-[75%] top-[70%] h-16 w-44 rounded-full bg-white/40 blur-md" />
      </div>

      <FloatingHearts count={18} />

      <div className="relative z-10 flex flex-col items-center px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="mb-6 flex items-center gap-2 rounded-full glass px-4 py-2 font-soft text-xs uppercase tracking-[0.3em] text-rose-pink"
        >
          <Sparkles size={14} /> Girlfriend&apos;s Day
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="font-display text-4xl italic text-ink drop-shadow-sm sm:text-6xl md:text-7xl"
        >
          Happy Girlfriend&apos;s Day <span className="not-italic">❤️</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="mt-6 max-w-xl font-soft text-lg text-ink/80 md:text-xl"
        >
          This little universe was made just for you.
        </motion.p>

        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.9 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.96 }}
          onClick={onEnter}
          className="group relative mt-12 overflow-hidden rounded-full bg-gradient-to-r from-rose-pink via-soft-red to-gold px-10 py-4 font-soft text-base font-semibold text-white shadow-dreamy"
        >
          <span className="relative z-10">Enter Our World</span>
          <motion.span
            className="absolute inset-0 bg-white/30"
            initial={{ x: "-100%" }}
            whileHover={{ x: "100%" }}
            transition={{ duration: 0.6 }}
          />
        </motion.button>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 font-soft text-xs uppercase tracking-widest text-ink/50"
      >
        scroll to begin
      </motion.div>
    </section>
  );
}
