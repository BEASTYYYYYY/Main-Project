# Our Little Universe \u2014 A Girlfriend's Day Website

A cinematic, dreamy, fully-frontend love letter of a website, built with
Next.js 14 (App Router), TypeScript, Tailwind CSS, Framer Motion, GSAP, and
canvas-confetti.

## Quick Start

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Deploying on Vercel

1. Push this folder to a GitHub repo.
2. Import the repo on https://vercel.com/new.
3. No configuration needed \u2014 it's a standard Next.js app. Click Deploy.

## Making It Truly Yours

Everything personal lives in a small number of files, so you don't need to
touch component code to customize the content:

| What to change | File |
|---|---|
| Your story timeline | `data/timeline.ts` |
| The 100 reasons | `data/reasons.ts` |
| "Open When" letters | `data/letters.ts` (openWhenLetters) |
| The 10 secret notes | `data/letters.ts` (secretNotes) |
| Star messages in the night sky | `data/sky.ts` (starMessages) |
| "Wrapped" stats | `data/sky.ts` (wrappedStats) |
| Future dreams timeline | `data/timeline.ts` (futureDreams) |
| Background music | `public/audio/song.mp3` (add your own file) |
| Real photos | `public/photos/` \u2014 then swap gradient placeholders in `components/Scrapbook.tsx` and `components/Gallery.tsx` for `next/image` `<Image />` tags |
| Final message | `components/FinalSurprise.tsx` (the `lines` array) |

## Sections Included

1. Hero / landing ("Enter Our World")
2. Floating music player (no autoplay)
3. Our Story \u2014 scrolling timeline
4. Reasons I Love You \u2014 search, random button, favorites
5. Memory Scrapbook \u2014 polaroids + sticky notes
6. Open When... \u2014 gift-box modals
7. Our Relationship Wrapped \u2014 animated stat counters
8. Interactive night sky \u2014 90 clickable stars
9. Future Together \u2014 animated dream timeline
10. Gallery \u2014 lightbox, hover zoom
11. Secret Notes \u2014 10 envelopes with typewriter letters
12. Mini Game \u2014 catch the hearts, dodge the clouds
13. Final Surprise \u2014 typewriter reveal + confetti

## Notes on Assets

No external image APIs were called (this environment has no access to
unDraw/Storyset/LottieFiles), so illustrations are built entirely from CSS
gradients, inline SVG, and Lucide icons \u2014 meaning the site works instantly
with zero broken image links. Every placeholder is clearly commented in the
component files so you can swap in real photos, a real song, and a Lottie
animation whenever you're ready.

## Accessibility & Performance

- Semantic sections with `aria-label`s, keyboard-operable buttons/modals.
- `prefers-reduced-motion` disables decorative floating animations.
- All modals are dismissible via a close button and backdrop click.
