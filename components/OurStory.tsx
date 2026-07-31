"use client";
import { motion } from "framer-motion";
import { Sparkle, MessageCircle, Laugh, Heart, Sun } from "lucide-react";
import SectionWrapper, { SectionHeading } from "./SectionWrapper";
import { storyTimeline } from "@/data/timeline";

const icons = {
  spark: Sparkle,
  chat: MessageCircle,
  laugh: Laugh,
  heart: Heart,
  today: Sun,
};

export default function OurStory() {
  return (
    <SectionWrapper id="our-story" label="Our Story" className="bg-blush/40">
      <SectionHeading
        eyebrow="Chapter One"
        title="Our Story, So Far"
        subtitle="Every love story is unique. Here's a little piece of ours."
      />

      <div className="relative mx-auto max-w-3xl">
        <div className="absolute left-6 top-0 h-full w-px bg-gradient-to-b from-rose-pink via-gold to-transparent md:left-1/2" />

        <div className="flex flex-col gap-16">
          {storyTimeline.map((entry, i) => {
            const Icon = icons[entry.icon];
            const isEven = i % 2 === 0;
            return (
              <motion.div
                key={entry.id}
                initial={{ opacity: 0, x: isEven ? -40 : 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.7, ease: "easeOut" }}
                className={`relative flex items-start gap-6 pl-16 md:pl-0 ${
                  isEven ? "md:flex-row md:pr-[52%]" : "md:flex-row-reverse md:pl-[52%]"
                }`}
              >
                <div className="absolute left-2 top-1 flex h-9 w-9 items-center justify-center rounded-full bg-white shadow-dreamy md:left-1/2 md:-translate-x-1/2">
                  <Icon size={16} className="text-rose-pink" />
                </div>

                <div className="rounded-3xl glass p-6 shadow-dreamy">
                  <p className="mb-1 font-soft text-xs uppercase tracking-widest text-gold">
                    {entry.date}
                  </p>
                  <h3 className="mb-2 font-display text-2xl italic text-ink">
                    {entry.title}
                  </h3>
                  <p className="font-body text-sm leading-relaxed text-ink/75">
                    {entry.text}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </SectionWrapper>
  );
}
