"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Heart } from "lucide-react";

const links = [
  { href: "#home", label: "Home" },
  { href: "#our-story", label: "Our Story" },
  { href: "#reasons", label: "Reasons" },
  { href: "#memories", label: "Memories" },
  { href: "#letters", label: "Letters" },
  { href: "#future", label: "Future" },
  { href: "#gallery", label: "Gallery" },
  { href: "#final-surprise", label: "Final Surprise" },
];

export default function Navbar({ visible }: { visible: boolean }) {
  const [open, setOpen] = useState(false);

  const handleClick = (href: string) => {
    setOpen(false);
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: "smooth" });
  };

  if (!visible) return null;

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="fixed left-1/2 top-4 z-50 w-[94%] max-w-5xl -translate-x-1/2 rounded-full glass shadow-dreamy"
    >
      <div className="flex items-center justify-between px-5 py-3 md:px-8">
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleClick("#home");
          }}
          className="flex items-center gap-2 font-display italic text-lg text-ink"
        >
          <Heart size={18} className="fill-rose-pink text-rose-pink" />
          Our Universe
        </a>

        <div className="hidden items-center gap-1 lg:flex">
          {links.map((link) => (
            <button
              key={link.href}
              onClick={() => handleClick(link.href)}
              className="rounded-full px-3 py-2 font-soft text-sm text-ink/80 transition hover:bg-white/50 hover:text-rose-pink"
            >
              {link.label}
            </button>
          ))}
        </div>

        <button
          onClick={() => setOpen((o) => !o)}
          className="rounded-full p-2 text-ink hover:bg-white/50 lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden lg:hidden"
          >
            <div className="flex flex-col gap-1 px-5 pb-4">
              {links.map((link) => (
                <button
                  key={link.href}
                  onClick={() => handleClick(link.href)}
                  className="rounded-xl px-3 py-2 text-left font-soft text-sm text-ink/80 hover:bg-white/50 hover:text-rose-pink"
                >
                  {link.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
