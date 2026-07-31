// Feel free to rewrite every letter below in your own words \u2014 these are heartfelt placeholders.

export interface OpenWhenLetter {
  id: string;
  title: string;
  body: string;
}

export const openWhenLetters: OpenWhenLetter[] = [
  {
    id: "sad",
    title: "Open when you're sad",
    body: "If you're reading this, something is sitting heavy on your heart. I need you to know that whatever it is, it doesn't change how impossibly loved you are. Take a breath. I'm right here, even when I'm not physically next to you.",
  },
  {
    id: "miss-me",
    title: "Open when you miss me",
    body: "I miss you too \u2014 probably more than you think, possibly right this exact second. Distance is just a small, temporary inconvenience between two people who already know they're going to end up together anyway.",
  },
  {
    id: "stressed",
    title: "Open when you're stressed",
    body: "Whatever is piling up right now, you have handled hard things before and you will handle this too. Put it down for five minutes. Breathe. You don't have to carry everything alone, and you definitely don't have to carry it perfectly.",
  },
  {
    id: "motivation",
    title: "Open when you need motivation",
    body: "You are so much stronger and more capable than you give yourself credit for. I have watched you do hard things quietly, without asking for applause. Today is just one more thing you're going to figure out.",
  },
  {
    id: "cant-sleep",
    title: "Open when you can't sleep",
    body: "Put the phone down after this (okay, one more scroll, I understand). Close your eyes. Picture somewhere calm \u2014 maybe somewhere we've been together. I'll be here in the morning, and so will everything else.",
  },
  {
    id: "smiling",
    title: "Open when you're smiling already",
    body: "Good. Keep it right there. Whatever is making you smile right now, I hope it multiplies. And if it's this website doing it \u2014 even better, that was the whole point.",
  },
];

export interface SecretNote {
  id: string;
  title: string;
  body: string;
}

export const secretNotes: SecretNote[] = [
  { id: "1", title: "A random Tuesday", body: "I was just thinking about you for no reason at all, which happens more often than you'd think." },
  { id: "2", title: "Something I never say enough", body: "Thank you for loving me on my hardest, least lovable days." },
  { id: "3", title: "A tiny confession", body: "I replay our conversations in my head more than I'll ever admit out loud." },
  { id: "4", title: "About your laugh", body: "It's still my favorite sound in the entire world, and I don't think that will ever change." },
  { id: "5", title: "For your bad days", body: "You are allowed to not be okay. I'm not going anywhere either way." },
  { id: "6", title: "A little proud moment", body: "I watched you do something hard recently and quietly thought, that's my person." },
  { id: "7", title: "An inside joke, just for us", body: "[Replace this with your actual inside joke \u2014 you'll know exactly which one.]" },
  { id: "8", title: "Something about forever", body: "I don't say 'forever' lightly. But with you, it doesn't feel like a big word at all." },
  { id: "9", title: "A small apology", body: "For every time I've been distracted when you deserved my full attention \u2014 I'm working on it." },
  { id: "10", title: "The real reason for all of this", body: "I wanted you to have a place that's entirely, unmistakably about how much you're loved. So here it is." },
];
