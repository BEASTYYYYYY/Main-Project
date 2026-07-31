// Replace the "date" and "text" fields with your real story.
export interface TimelineEntry {
  id: string;
  title: string;
  date: string;
  text: string;
  icon: "spark" | "chat" | "laugh" | "heart" | "today";
}

export const storyTimeline: TimelineEntry[] = [
  {
    id: "how-we-met",
    title: "How We Met",
    date: "08-07-2026",
    text: "Well we've known each other before we even met, all credits goes to our friend, though major credits goes to you for being the most amazing person I've ever met",
    icon: "spark",
  },
  {
    id: "first-conversation",
    title: "Our First Conversation",
    date: "08-07-2026",
    text: "I don't know if telling you that who will be that idiot who would leave you counts as our first conversation, but I guess it does because since then it has been a rollercoaster of emotions and I wouldn't have it any other way.",
    icon: "chat",
  },
  {
    id: "funniest-memory",
    title: "Our Funniest Memory",
    date: "23-07-2026",
    text: "Has to be that sleeping beauty guy, on our first date, still remembers it well enough.",
    icon: "laugh",
  },
  {
    id: "favorite-moment",
    title: "Our Favorite Moment",
    date: "23-07-2026",
    text: "If I could replay one moment on a loop forever, it would probably be this one. Our first date, after the proposal, and my god you were looking so gorgeous, I still remember the way you looked at me, and how I felt like the luckiest person in the world.",
    icon: "heart",
  },
  {
    id: "today",
    title: "Today",
    date: "Right now",
    text: "Still here. Still choosing you. Still endlessly grateful that our story didn't end at the beginning.",
    icon: "today",
  },
];

export const futureDreams = [
  { id: "adventures", title: "More Adventures", text: "Every weekend, a new tiny adventure together." },
  { id: "travel", title: "Travel Together", text: "New cities, new memories, same two people." },
  { id: "sunsets", title: "Watch Sunsets", text: "A never-ending collection of skies to fall in love under." },
  { id: "cook", title: "Cook Together", text: "Messy kitchens, burnt garlic, and somehow still the best food." },
  { id: "roadtrip", title: "Road Trip", text: "Bad playlists, good company, no real destination." },
  { id: "movies", title: "Movie Marathons", text: "Blankets, snacks, and falling asleep before the ending." },
  { id: "old", title: "Grow Old Together", text: "Still choosing each other, decades from now." },
];
