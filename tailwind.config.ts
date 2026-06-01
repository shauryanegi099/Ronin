import type { Config } from "tailwindcss";

/* 墨 Sumi-e / Vagabond theme — ink on washi paper.
   Legacy token NAMES (cyan/violet/easy/txt/stroke…) are kept but remapped to the
   ink palette so existing className utilities re-skin automatically. */
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // 墨 sumi-at-night — warm dark ink surfaces (never pure black)
        paper: "#1e1914",
        "paper-2": "#26201a",
        panel: "rgba(43,37,28,0.62)",
        "panel-2": "rgba(33,28,21,0.6)",
        // light parchment ink (text)
        sumi: "#ece3cf",
        ink: "#c9bea4",
        // seals & water — brightened so they glow on the dark
        shu: "#c2543f",   // vermilion (hanko seal)
        ai: "#6f93bd",    // indigo (water)
        // legacy names → brightened ink palette
        cyan: "#6f93bd",
        violet: "#a387b3",
        emerald: "#7fa178",
        amber: "#c6a452",
        rose: "#c2543f",
        blue: "#8aa0b3",
        easy: "#85a87c",
        med: "#c6a452",
        hard: "#c2543f",
        txt: "#ece3cf",
        "txt-dim": "#b3a890",
        "txt-mute": "#948c77",
        bg: "#19150f",
        stroke: "rgba(236,227,207,0.12)",
        "stroke-2": "rgba(236,227,207,0.22)",
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        head: ["var(--font-display)", "Georgia", "serif"],
        mono: ["var(--font-body)", "system-ui", "sans-serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
      },
      keyframes: {
        pulse2: { "0%,100%": { opacity: "1", transform: "scale(1)" }, "50%": { opacity: ".82", transform: "scale(1.04)" } },
        dotpulse: { "0%,100%": { boxShadow: "0 0 0 0 rgba(177,64,47,.45)" }, "50%": { boxShadow: "0 0 0 4px rgba(177,64,47,0)" } },
        slideDown: { from: { opacity: "0", transform: "translateY(-8px)" }, to: { opacity: "1", transform: "translateY(0)" } },
        badgepop: { "0%": { transform: "scale(.6) rotate(-8deg)" }, "60%": { transform: "scale(1.12) rotate(3deg)" }, "100%": { transform: "scale(1)" } },
        flashrow: { "0%,100%": { boxShadow: "none" }, "30%": { boxShadow: "0 0 0 2px #b1402f, 0 0 22px -6px #b1402f" } },
        fadein: { from: { opacity: "0" }, to: { opacity: "1" } },
        modalpop: { from: { transform: "translateY(26px) rotate(-1deg)", opacity: "0" }, to: { transform: "translateY(0) rotate(0)", opacity: "1" } },
        enso: { from: { strokeDashoffset: "760" }, to: { strokeDashoffset: "var(--enso-offset)" } },
        inkrise: { from: { opacity: "0", transform: "translateY(10px)" }, to: { opacity: "1", transform: "translateY(0)" } },
      },
      animation: {
        pulse2: "pulse2 3.4s ease-in-out infinite",
        dotpulse: "dotpulse 1.6s ease-out infinite",
        slideDown: "slideDown .4s ease",
        badgepop: "badgepop .6s cubic-bezier(.2,1.4,.4,1)",
        flashrow: "flashrow 1.4s ease",
        fadein: "fadein .4s ease",
        modalpop: "modalpop .6s cubic-bezier(.2,1.2,.3,1)",
        inkrise: "inkrise .6s ease both",
      },
      boxShadow: {
        panel: "0 24px 60px -40px rgba(0,0,0,.7), inset 0 1px 0 rgba(236,227,207,.05)",
      },
    },
  },
  plugins: [],
};

export default config;
