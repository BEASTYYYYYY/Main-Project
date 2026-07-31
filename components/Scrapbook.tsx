"use client";
import { motion } from "framer-motion";
import { Camera } from "lucide-react";
import Image from "next/image";
import SectionWrapper, { SectionHeading } from "./SectionWrapper";

// Drop your photos into /public/photos named exactly as below (1.jpg, 2.jpg...)
// in the chronological order you want them to appear \u2014 1 shows first (top-left),
// 6 shows last (bottom-right). Edit the captions to match each photo.
const polaroids = [
  { id: 1, photo: "/photos/2.jpg", caption: "First Date", rotate: -6 },
  { id: 2, photo: "/photos/1.jpg", caption: "You", rotate: 4 },
  { id: 3, photo: "/photos/3.jpg", caption: "More you", rotate: -3 },
  { id: 4, photo: "/photos/4.jpg", caption: "Even more you", rotate: 6 },
  { id: 5, photo: "/photos/5.jpg", caption: "I just can't get enough of you", rotate: -8 },
  { id: 6, photo: "/photos/6.jpg", caption: "Just you, being YOU", rotate: 3 },
];

const stickyNotes = [
  { id: 1, text: "I still think about this day.", rotate: -4, color: "bg-[#FFF3B0]" },
  { id: 2, text: "Best. Weekend. Ever.", rotate: 5, color: "bg-[#D9F7BE]" },
  { id: 3, text: "You laughed so hard here.", rotate: -2, color: "bg-[#FBD6E0]" },
];

export default function Scrapbook() {
  return (
    <SectionWrapper id="memories" label="Memory Scrapbook" className="bg-peach/30">
      <SectionHeading
        eyebrow="Chapter Three"
        title="Our Memory Scrapbook"
        subtitle="A messy, imperfect, completely ours collection of moments."
      />

      <div className="relative mx-auto grid max-w-5xl grid-cols-2 gap-6 rounded-[2rem] bg-[#fdf6ec] p-8 shadow-dreamy paper-texture sm:grid-cols-3 md:p-14">
        {polaroids.map((p, i) => (
          <motion.div
            key={p.id}
            initial={{ opacity: 0, y: 30, rotate: 0 }}
            whileInView={{ opacity: 1, y: 0, rotate: p.rotate }}
            viewport={{ once: true, amount: 0.3 }}
            whileHover={{ scale: 1.06, rotate: 0, zIndex: 10 }}
            transition={{ duration: 0.6, delay: i * 0.08 }}
            className="relative flex flex-col items-center bg-white p-3 pb-6 shadow-md"
          >
            <span className="tape -top-3 left-1/2 -translate-x-1/2" />
            <div className="relative aspect-[3/4] w-full max-w-[220px] overflow-hidden bg-gradient-to-br from-blush to-lavender">
              <Camera size={28} className="pointer-events-none absolute inset-0 z-0 m-auto text-ink/20" />
              <Image
                src={p.photo}
                alt={p.caption}
                fill
                sizes="(max-width: 640px) 45vw, 220px"
                className="relative z-10 object-cover object-top"
                onError={(e) => {
                  // If the photo file isn't there yet, hide it and fall back to the icon behind it.
                  (e.currentTarget as HTMLImageElement).style.display = "none";
                }}
              />
            </div>
            <p className="mt-3 text-center font-soft text-xs text-ink/70">{p.caption}</p>
          </motion.div>
        ))}
      </div>

      <div className="relative mt-14 flex flex-wrap justify-center gap-6">
        {stickyNotes.map((note, i) => (
          <motion.div
            key={note.id}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            whileHover={{ rotate: 0, scale: 1.05 }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            style={{ rotate: note.rotate }}
            className={`w-40 rounded-sm ${note.color} p-4 font-soft text-sm text-ink/80 shadow-md`}
          >
            {note.text}
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
}