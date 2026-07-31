"use client";
import { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Play } from "lucide-react";
import SectionWrapper, { SectionHeading } from "./SectionWrapper";

// Drop your video clips into /public/videos named exactly as below
// (1.mp4, 2.mp4, ...). Optional poster thumbnails go in /public/photos
// (1.jpg, 2.jpg, ...) and show before the video is played \u2014 if a poster
// is missing, the gradient behind it is shown instead.
const galleryItems = [
  { id: 1, video: "/videos/1.mp4", poster: "/videos/1.mp4", gradient: "from-pastel-pink to-peach" },
  { id: 2,  video: "/videos/2.mp4", poster: "/videos/2.mp4", gradient: "from-lavender to-blush" },
  { id: 3, video: "/videos/3.mp4", poster: "/videos/3.mp4", gradient: "from-peach to-gold/60" },
  { id: 4,  video: "/videos/4.mp4", poster: "/videos/4.mp4", gradient: "from-light-purple to-lavender" },
  { id: 5,  video: "/videos/5.mp4", poster: "/videos/5.mp4", gradient: "from-rose-pink/70 to-pastel-pink" },
  { id: 6,  video: "/videos/6.mp4", poster: "/videos/6.mp4", gradient: "from-blush to-light-purple" },
];

export default function Gallery() {
  const [active, setActive] = useState<(typeof galleryItems)[number] | null>(null);
  const modalVideoRef = useRef<HTMLVideoElement | null>(null);

  const openItem = (item: (typeof galleryItems)[number]) => {
    setActive(item);
  };

  const closeModal = () => {
    modalVideoRef.current?.pause();
    setActive(null);
  };

  return (
    <SectionWrapper id="gallery" label="Gallery" className="bg-warm-white">
      <SectionHeading
        eyebrow="Chapter Eight"
        title="A Small Gallery of Us"
        subtitle="Little video clips of us -- tap one to press play."
      />

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:gap-6">
        {galleryItems.map((item, i) => (
          <motion.button
            key={item.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: i * 0.06 }}
            whileHover={{ y: -6, scale: 1.02 }}
            onClick={() => openItem(item)}
            className="group relative aspect-square overflow-hidden rounded-2xl shadow-dreamy"
          >
            <div
              className={`absolute inset-0 bg-gradient-to-br ${item.gradient} transition-transform duration-500 group-hover:scale-110`}
            >
              {/* eslint-disable-next-line jsx-a11y/media-has-caption */}
              <video
                src={item.video}
                poster={item.poster}
                muted
                playsInline
                preload="metadata"
                className="h-full w-full object-cover"
                onError={(e) => {
                  // Hides the video element if the file isn't there yet, revealing the gradient behind it.
                  (e.currentTarget as HTMLVideoElement).style.display = "none";
                }}
              />
            </div>

            <div className="absolute inset-0 flex items-center justify-center bg-black/10 transition group-hover:bg-black/25">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white/90 shadow-glow transition group-hover:scale-110">
                <Play size={20} className="ml-0.5 fill-rose-pink text-rose-pink" />
              </span>
            </div>

            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/50 to-transparent p-3 text-left">
            </div>
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeModal}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-black/70 px-6 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.85 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-xs sm:max-w-sm"
            >
              <button
                onClick={closeModal}
                aria-label="Close"
                className="absolute -top-10 right-0 rounded-full p-1.5 text-white hover:bg-white/10"
              >
                <X size={22} />
              </button>

              <div
                className={`relative aspect-[9/16] max-h-[80vh] w-full overflow-hidden rounded-2xl bg-gradient-to-br ${active.gradient} shadow-glow`}
              >
                <video
                  ref={modalVideoRef}
                  key={active.id}
                  src={active.video}
                  poster={active.poster}
                  controls
                  playsInline
                  className="h-full w-full object-contain bg-black"
                  onError={(e) => {
                    (e.currentTarget as HTMLVideoElement).style.display = "none";
                  }}
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </SectionWrapper>
  );
}