"use client";
import React, { useEffect, useRef, useState } from "react";

const EASE = "cubic-bezier(.16,1,.3,1)";
const layer = (dx: number, dy: number): React.CSSProperties => ({
  transform: `translate3d(calc(var(--mx) * ${dx}px), calc(var(--my) * ${dy}px), 0)`,
  transition: "transform .55s ease-out",
});
const anim = (name: string, dur: number, delay: number): React.CSSProperties => ({ animation: `${name} ${dur}ms ${EASE} both`, animationDelay: `${delay}ms` });
const NOISE = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";

// feather the painting on ALL sides so its rectangle dissolves into the paper
const MASK = "radial-gradient(56% 64% at 56% 39%, #000 44%, rgba(0,0,0,.34) 70%, transparent 85%)";
const INK = "#2a241c"; // intro is a LIGHT dawn scene — text is dark ink, independent of the dark app theme

export default function MusashiIntro({ onDone }: { onDone: () => void }) {
  const root = useRef<HTMLDivElement>(null);
  const [exiting, setExiting] = useState(false);
  const done = useRef(false);

  const finish = () => {
    if (done.current) return;
    done.current = true;
    setExiting(true);
    window.setTimeout(onDone, 980);
  };

  useEffect(() => {
    // no auto-advance — the intro holds until a tap / Enter / Esc
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape" || e.key === "Enter" || e.key === " ") finish(); };
    window.addEventListener("keydown", onKey);
    return () => { window.removeEventListener("keydown", onKey); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // gentle parallax — small so the layers never separate / look "cooked"
  const onMove = (e: React.MouseEvent) => {
    const el = root.current; if (!el) return;
    el.style.setProperty("--mx", String((e.clientX / window.innerWidth - 0.5) * 0.8));
    el.style.setProperty("--my", String((e.clientY / window.innerHeight - 0.5) * 0.8));
  };

  const petals = Array.from({ length: 16 }, (_, i) => {
    const left = Math.random() * 100, dur = 6000 + Math.random() * 5500, delay = -Math.random() * 9000, s = 5 + Math.random() * 6, o = 0.3 + Math.random() * 0.4;
    return <span key={i} className="absolute top-0 rounded-[50%_50%_50%_0]" style={{ left: `${left}%`, width: s, height: s * 0.6, background: `rgba(150,90,78,${o})`, animation: `introPetal ${dur}ms linear infinite`, animationDelay: `${delay}ms` }} />;
  });

  return (
    <div
      ref={root}
      onMouseMove={onMove}
      onClick={finish}
      className="fixed inset-0 z-[200] overflow-hidden cursor-pointer select-none"
      style={{ "--mx": 0, "--my": 0 } as React.CSSProperties}
      aria-label="Intro — click to enter"
    >
      <div className="absolute inset-0" style={{ isolation: "isolate", ...(exiting ? { animation: "introCut .95s ease forwards" } : {}) }}>
        {/* dawn paper sky — light pools toward the figure */}
        <div className="absolute inset-0" style={{ ...anim("introFade", 900, 0), background: "radial-gradient(125% 95% at 64% 34%, #f4edde, #e9e0cd 52%, #dccfb6)" }} />

        {/* THE FIGURE — sun + ensō + portrait share ONE box (same aspect as the painting),
            so the ring always frames him and the group parallaxes as a single plane */}
        <div className="absolute inset-y-0 right-[3vw] flex items-center" style={layer(16, 9)}>
          <div className="relative h-[94vh]" style={{ aspectRatio: "1223 / 1700" }}>
            {/* vermilion rising sun, behind the head */}
            <div className="absolute" style={{ ...anim("introSun", 1900, 200), left: "4%", top: "2%", width: "66%", height: "47%", borderRadius: "50%", background: "radial-gradient(circle,rgba(177,64,47,.78),rgba(177,64,47,.32) 52%,transparent 70%)" }} />
            {/* ensō ring around the head */}
            <svg viewBox="0 0 200 200" className="absolute block" style={{ ...anim("introEnso", 2000, 350), left: "0%", top: "-5%", width: "106%", height: "74%" }} aria-hidden>
              <defs>
                <filter id="ensoRough" x="-20%" y="-20%" width="140%" height="140%">
                  <feTurbulence type="fractalNoise" baseFrequency="0.013 0.02" numOctaves="2" seed="7" result="n" />
                  <feDisplacementMap in="SourceGraphic" in2="n" scale="10" />
                </filter>
              </defs>
              <circle cx="100" cy="100" r="80" fill="none" stroke="#2a241c" strokeWidth="4.2" strokeLinecap="round"
                strokeDasharray="452 50" strokeDashoffset="34" filter="url(#ensoRough)" opacity="0.5" />
            </svg>
            {/* the painting, ink-blended onto the paper */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/musashi.jpg" alt="Miyamoto Musashi" draggable={false} className="absolute inset-0 h-full w-full object-contain select-none"
              style={{ ...anim("introFigure", 1900, 480), mixBlendMode: "multiply", filter: "sepia(.06) contrast(1.05) saturate(.95)", WebkitMaskImage: MASK, maskImage: MASK }} />
          </div>
        </div>

        {/* soft corner vignette — frames the scene like a poster */}
        <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(132% 120% at 52% 44%, transparent 60%, rgba(38,32,22,.16))" }} />

        {/* drifting petals (foreground depth) */}
        <div className="absolute inset-0 pointer-events-none" style={layer(40, 22)}>{petals}</div>

        {/* calligraphy 宮本武蔵 (left) */}
        <div className="absolute left-[5.5vw] top-[8vh]" style={layer(10, 7)}>
          <div className="kanji text-[clamp(46px,10.5vh,108px)] leading-[1.02] tracking-[2px]" style={{ ...anim("introText", 1000, 1150), writingMode: "vertical-rl", color: INK }}>宮本武蔵</div>
        </div>

        {/* title + quote (lower-left, on clean paper) */}
        <div className="absolute left-[5.5vw] bottom-[14vh] max-w-[42ch]" style={layer(8, 5)}>
          <div className="font-display font-extrabold text-[clamp(30px,5.4vw,60px)] tracking-[1px] leading-[.94]" style={{ ...anim("introText", 1000, 1500), color: INK }}>MISSION<br />CONTROL</div>
          <div className="my-[18px]" style={{ ...anim("introText", 900, 1740), height: 2, width: 150, background: "linear-gradient(90deg,transparent,rgba(40,34,24,.5) 12%,rgba(40,34,24,.5) 88%,transparent)", borderRadius: 2 }} />
          <div className="font-display italic text-[clamp(12px,1.5vw,16px)] max-w-[34ch]" style={{ ...anim("introText", 1000, 1820), color: "rgba(40,34,24,.78)" }}>“A thousand days to forge the spirit — ten thousand to temper it.”</div>
        </div>

        {/* paper grain over the scene */}
        <div className="absolute inset-0 pointer-events-none" style={{ ...anim("introFade", 1200, 200), opacity: 0.15, mixBlendMode: "multiply", backgroundImage: NOISE }} />
      </div>

      {/* enter prompt */}
      {!exiting && (
        <div className="absolute left-1/2 -translate-x-1/2 bottom-[3.5vh] text-center" style={anim("introFade", 800, 2200)}>
          <div className="kanji text-2xl" style={{ color: "#c2543f" }}>入</div>
          <div className="font-body text-[11px] tracking-[2px] uppercase mt-1" style={{ animation: "promptPulse 2.2s ease-in-out infinite", color: "rgba(60,52,40,.72)" }}>tap anywhere · enter</div>
        </div>
      )}

      {/* the sword cut */}
      {exiting && (
        <>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[3px] w-[180vw] origin-center" style={{ animation: "introSlash .9s ease-out forwards", background: "linear-gradient(90deg,transparent,rgba(255,250,240,.2) 20%,#fff 50%,rgba(255,250,240,.2) 80%,transparent)", boxShadow: "0 0 18px rgba(255,255,255,.85)" }} />
          <div className="absolute inset-0 bg-[#fbf7ee]" style={{ animation: "introFlash .9s ease-out forwards" }} />
        </>
      )}
    </div>
  );
}
