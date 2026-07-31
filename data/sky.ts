export interface StarMessage {
  id: string;
  message: string;
}

// A pool of short messages \u2014 stars will randomly draw from this pool.
export const starMessages: StarMessage[] = [
  { id: "s1", message: "That one time we couldn't stop laughing over nothing." },
  { id: "s2", message: "You make ordinary moments feel like main character energy." },
  { id: "s3", message: "Our inside joke that nobody else would ever understand." },
  { id: "s4", message: "The way you say good morning, even half asleep." },
  { id: "s5", message: "I'm endlessly grateful for you, quietly, every single day." },
  { id: "s6", message: "That memory we still bring up out of nowhere." },
  { id: "s7", message: "You, in basically any hoodie, at any hour." },
  { id: "s8", message: "The compliment I keep meaning to tell you and forget." },
  { id: "s9", message: "A tiny reminder: you are so deeply loved." },
  { id: "s10", message: "That look you give me right before you laugh." },
  { id: "s11", message: "The song that instantly makes me think of you." },
  { id: "s12", message: "One of my favorite, most ordinary days with you." },
];

export interface WrappedStat {
  id: string;
  label: string;
  value: number;
  suffix?: string;
  prefix?: string;
}

// Replace these numbers with your own real (or joyfully exaggerated) stats.
export const wrappedStats: WrappedStat[] = [
  { id: "nickname", label: "Times I've used your favorite nickname", value: 42 },
  { id: "call", label: "Longest phone call (minutes)", value: 93 },
  { id: "emoji", label: "Most used emoji sent to you", value: 264, suffix: " \u2764\ufe0f" },
  { id: "drink", label: "Times you ordered your favorite drink", value: 63 },
  { id: "smiled", label: "Times I smiled just thinking of you", value: 9999, suffix: "+" },
  { id: "missed", label: "Times I missed you in one year", value: 365 },
];
