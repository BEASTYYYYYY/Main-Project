"use client";
import { motion } from "framer-motion";
import SectionWrapper from "./SectionWrapper";
import { wrappedStats } from "@/data/sky";
import { useCountUp } from "@/hooks/useCountUp";

function StatCard({
  label,
  value,
  suffix,
  prefix,
  index,
}: {
  label: string;
  value: number;
  suffix?: string;
  prefix?: string;
  index: number;
}) {
  const { ref, value: animated } = useCountUp(value);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.6, delay: index * 0.08 }}
      className="flex flex-col items-center justify-center rounded-3xl bg-gradient-to-br from-[#241733] to-[#4a2a52] p-10 text-center shadow-dreamy"
    >
      <p className="font-display text-4xl font-bold text-gradient-gold md:text-5xl">
        {prefix}
        {animated.toLocaleString()}
        {suffix}
      </p>
      <p className="mt-3 font-soft text-sm text-white/70">{label}</p>
    </motion.div>
  );
}

export default function Wrapped() {
  return (
    <SectionWrapper id="wrapped" label="Our Relationship Wrapped" className="bg-[#1c1226]">
      <div className="mb-14 text-center">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mb-3 font-soft text-sm uppercase tracking-[0.3em] text-rose-pink"
        >
          Chapter Five
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="font-display text-4xl italic text-white md:text-5xl"
        >
          Our Relationship, Wrapped
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="mx-auto mt-4 max-w-xl font-body text-white/60"
        >
          If our love was Spotify Wrapped, this is what it would look like.
        </motion.p>
      </div>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {wrappedStats.map((stat, i) => (
          <StatCard
            key={stat.id}
            label={stat.label}
            value={stat.value}
            suffix={stat.suffix}
            prefix={stat.prefix}
            index={i}
          />
        ))}
      </div>
    </SectionWrapper>
  );
}
