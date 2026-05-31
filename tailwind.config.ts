import type { Config } from "tailwindcss";

/* 墨 Sumi-e / Vagabond theme — ink on washi paper.
   Legacy token NAMES (cyan/violet/easy/txt/stroke…) are kept but remapped to the
   ink palette so existing className utilities re-skin automatically. */
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // washi surfaces
        paper: "#e9e1d0",
        "paper-2": "#f3ede0",
        panel: "rgba(244,238,226,0.62)",
        "panel-2": "rgba(224,215,196,0.55)",
        // sumi ink
        sumi: "#201c16",
        ink: "#463f34",
        // seals & water
        shu: "#b1402f",   // vermilion (hanko seal)
        ai: "#2f4a6b",    // indigo (water)
        // legacy names → muted sumi palette
        cyan: "#2f4a6b",
        violet: "#6e5a78",
        emerald: "#5f7a5a",
        amber: "#9c7a36",
        rose: "#b1402f",
        blue: "#5b6b7a",
        easy: "#5e7d5a",
        med: "#9c7a36",
        hard: "#b1402f",
        txt: "#201c16",
        "txt-dim": "#5b5446",
        "txt-mute": "#8c8472",
        bg: "#e9e1d0",
        stroke: "rgba(32,28,22,0.14)",
        "stroke-2": "rgba(32,28,22,0.26)",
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
        panel: "0 18px 44px -34px rgba(40,34,26,.45), inset 0 1px 0 rgba(255,255,255,.45)",
      },
    },
  },
  plugins: [],
};

export default config;
