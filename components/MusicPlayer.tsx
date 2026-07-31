"use client";
import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { Music, Pause } from "lucide-react";

// Replace /public/audio/song.mp3 with your chosen song (royalty-free or your own).
export default function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [errored, setErrored] = useState(false);

  const toggle = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    try {
      if (playing) {
        audio.pause();
        setPlaying(false);
      } else {
        await audio.play();
        setPlaying(true);
      }
    } catch {
      setErrored(true);
    }
  };

  return (
    <>
      {/* eslint-disable-next-line jsx-a11y/media-has-caption */}
      <audio
        ref={audioRef}
        src="/audio/song.mp3"
        loop
        onError={() => setErrored(true)}
      />
      <motion.button
        onClick={toggle}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1.2, type: "spring" }}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.92 }}
        aria-label={playing ? "Pause music" : "Play music"}
        className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full glass shadow-glow"
        title={errored ? "remember this right" : undefined}
      >
        <motion.span
          animate={playing ? { scale: [1, 1.15, 1] } : { scale: 1 }}
          transition={{ repeat: playing ? Infinity : 0, duration: 1.6 }}
          className="flex h-full w-full items-center justify-center rounded-full"
        >
          {playing ? (
            <Pause size={20} className="text-rose-pink" />
          ) : (
            <Music size={20} className="text-rose-pink" />
          )}
        </motion.span>
        {playing && (
          <motion.span
            className="absolute inset-0 rounded-full border border-rose-pink/50"
            animate={{ scale: [1, 1.6], opacity: [0.6, 0] }}
            transition={{ repeat: Infinity, duration: 1.8 }}
          />
        )}
      </motion.button>
    </>
  );
}
