"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import MusicPlayer from "@/components/MusicPlayer";
import OurStory from "@/components/OurStory";
import Reasons from "@/components/Reasons";
import Scrapbook from "@/components/Scrapbook";
import OpenWhen from "@/components/OpenWhen";
import Wrapped from "@/components/Wrapped";
import InteractiveSky from "@/components/InteractiveSky";
import FutureTimeline from "@/components/FutureTimeline";
import Gallery from "@/components/Gallery";
import SecretNotes from "@/components/SecretNotes";
import MiniGame from "@/components/MiniGame";
import FinalSurprise from "@/components/FinalSurprise";

export default function Home() {
  const [entered, setEntered] = useState(false);

  const handleEnter = () => {
    setEntered(true);
    setTimeout(() => {
      document.getElementById("our-story")?.scrollIntoView({ behavior: "smooth" });
    }, 500);
  };

  return (
    <main className="relative">
      <Navbar visible={entered} />
      <MusicPlayer />

      <Hero onEnter={handleEnter} />

      <AnimatePresence>
        {entered && (
          <motion.div
            key="rest-of-site"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2 }}
          >
            <OurStory />
            <Reasons />
            <Scrapbook />
            <OpenWhen />
            <Wrapped />
            <InteractiveSky />
            <FutureTimeline />
            <Gallery />
            <SecretNotes />
            <MiniGame />
            <FinalSurprise />

            <footer className="w-full bg-ink py-8 text-center font-soft text-xs text-white/50">
              Made with an unreasonable amount of love, just for you.
            </footer>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
