import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: "#FFF8F0",
        "warm-white": "#FFFBF6",
        blush: "#FBE4EC",
        "pastel-pink": "#F7C6D9",
        "rose-pink": "#E38AA6",
        lavender: "#E4DEF7",
        "light-purple": "#C9B6E4",
        peach: "#FADFCB",
        gold: "#D8B26A",
        "soft-red": "#D9727E",
        ink: "#4A3B4A",
      },
      fontFamily: {
        display: ["var(--font-playfair)", "serif"],
        body: ["var(--font-poppins)", "sans-serif"],
        soft: ["var(--font-quicksand)", "sans-serif"],
      },
      boxShadow: {
        dreamy: "0 20px 60px -15px rgba(180, 130, 160, 0.35)",
        glow: "0 0 40px rgba(216, 178, 106, 0.35)",
      },
      backgroundImage: {
        "dawn-gradient":
          "linear-gradient(180deg, #2b1d3f 0%, #5a3a63 35%, #b6708a 65%, #f0b393 85%, #fbd9b0 100%)",
        "day-gradient":
          "linear-gradient(180deg, #FFF8F0 0%, #FBE4EC 50%, #E4DEF7 100%)",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-18px)" },
        },
        twinkle: {
          "0%, 100%": { opacity: "0.25", transform: "scale(0.9)" },
          "50%": { opacity: "1", transform: "scale(1.15)" },
        },
        drift: {
          "0%": { transform: "translateX(-10%)" },
          "100%": { transform: "translateX(110%)" },
        },
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        twinkle: "twinkle 3s ease-in-out infinite",
        drift: "drift 60s linear infinite",
      },
    },
  },
  plugins: [],
};
export default config;
