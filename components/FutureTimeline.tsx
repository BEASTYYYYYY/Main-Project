"use client";
import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import SectionWrapper, { SectionHeading } from "./SectionWrapper";
import { futureDreams } from "@/data/timeline";

export default function FutureTimeline() {
  return (
    <SectionWrapper id="future" label="Future Together" className="bg-day-gradient">
      <SectionHeading
        eyebrow="Chapter Seven"
        title="Everything Still Ahead of Us"
        subtitle="A little map of the dreams I want to chase with you."
      />

      <div className="relative">
        <svg
          className="pointer-events-none absolute left-1/2 top-0 hidden h-full w-2 -translate-x-1/2 md:block"
          aria-hidden="true"
        >
          <motion.line
            x1="1" y1="0" x2="1" y2="100%"
            stroke="url(#futureGradient)"
            strokeWidth="2"
            strokeDasharray="6 8"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 2 }}
          />
          <defs>
            <linearGradient id="futureGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#E38AA6" />
              <stop offset="100%" stopColor="#D8B26A" />
            </linearGradient>
          </defs>
        </svg>

        <div className="flex flex-col gap-10">
          {futureDreams.map((dream, i) => (
            <motion.div
              key={dream.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.6, delay: i * 0.05 }}
              className={`relative mx-auto flex w-full max-w-md items-center gap-4 rounded-2xl glass p-5 shadow-dreamy md:max-w-sm ${
                i % 2 === 0 ? "md:mr-auto md:ml-8" : "md:ml-auto md:mr-8"
              }`}
            >
              <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-rose-pink to-gold text-white">
                <Heart size={16} className="fill-white" />
              </div>
              <div>
                <p className="font-display text-lg italic text-ink">{dream.title}</p>
                <p className="font-body text-sm text-ink/70">{dream.text}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
