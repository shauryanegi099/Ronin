"use client";
import React, { useEffect, useRef, useState } from "react";

const EASE = "cubic-bezier(.16,1,.3,1)";
const layer = (depthX: number, depthY: number): React.CSSProperties => ({
  transform: `translate3d(calc(var(--mx) * ${depthX}px), calc(var(--my) * ${depthY}px), 0)`,
  transition: "transform .35s ease-out",
});
const anim = (name: string, dur: number, delay: number): React.CSSProperties => ({ animation: `${name} ${dur}ms ${EASE} both`, animationDelay: `${delay}ms` });

export default function MusashiIntro({ onDone }: { onDone: () => void }) {
  const root = useRef<HTMLDivElement>(null);
  const [exiting, setExiting] = useState(false);
  const done = useRef(false);

  const finish = () => {
    if (done.current) return;
    done.current = true;
    setExiting(true);
    window.setTimeout(onDone, 950);
  };

  useEffect(() => {
    const auto = window.setTimeout(finish, 4200);
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape" || e.key === "Enter" || e.key === " ") finish(); };
    window.addEventListener("keydown", onKey);
    return () => { window.clearTimeout(auto); window.removeEventListener("keydown", onKey); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const onMove = (e: React.MouseEvent) => {
    const el = root.current; if (!el) return;
    el.style.setProperty("--mx", String((e.clientX / window.innerWidth - 0.5) * 1.4));
    el.style.setProperty("--my", String((e.clientY / window.innerHeight - 0.5) * 1.4));
  };

  const petals = Array.from({ length: 16 }, (_, i) => {
    const left = Math.random() * 100, dur = 5000 + Math.random() * 5000, delay = -Math.random() * 8000, s = 5 + Math.random() * 6, o = 0.4 + Math.random() * 0.4;
    return <span key={i} className="absolute top-0 rounded-[50%_50%_50%_0]" style={{ left: `${left}%`, width: s, height: s * 0.6, background: `rgba(201,138,126,${o})`, animation: `introPetal ${dur}ms linear infinite`, animationDelay: `${delay}ms` }} />;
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
      {/* the scene (gets sword-cut on exit) */}
      <div className="absolute inset-0" style={exiting ? { animation: "introCut .95s ease forwards" } : undefined}>
        {/* dawn sky */}
        <div className="absolute inset-0" style={{ ...anim("introFade", 900, 0), background: "linear-gradient(180deg,#efe7d6,#e7ddca 52%,#ddd1ba)" }} />

        {/* vermilion rising sun */}
        <div className="absolute inset-0 flex items-start justify-center pt-[6vh]" style={layer(14, 10)}>
          <div style={{ ...anim("introSun", 1600, 150), width: "min(46vh,420px)", height: "min(46vh,420px)", borderRadius: "50%", background: "radial-gradient(circle,rgba(177,64,47,.9),rgba(177,64,47,.5) 54%,transparent 72%)" }} />
        </div>

        {/* far mountains */}
        <div className="absolute inset-x-0 bottom-0 h-[55vh]" style={layer(22, 12)}>
          <svg viewBox="0 0 1200 400" preserveAspectRatio="none" className="w-full h-full" style={anim("introMtnFar", 1300, 350)}>
            <path d="M0 400 L0 250 Q150 200 330 248 Q520 300 720 238 Q920 186 1100 250 Q1170 276 1200 262 L1200 400 Z" fill="rgba(32,28,22,.12)" />
          </svg>
        </div>
        {/* mid mountains */}
        <div className="absolute inset-x-0 bottom-0 h-[44vh]" style={layer(38, 20)}>
          <svg viewBox="0 0 1200 400" preserveAspectRatio="none" className="w-full h-full" style={anim("introMtnMid", 1300, 480)}>
            <path d="M0 400 L0 300 Q190 244 380 308 Q560 364 770 296 Q980 232 1200 322 L1200 400 Z" fill="rgba(32,28,22,.26)" />
          </svg>
        </div>

        {/* mist bands */}
        <div className="absolute left-0 right-0 bottom-[30vh] h-[60px]" style={{ ...anim("introFade", 1400, 700), background: "linear-gradient(90deg,transparent,rgba(247,242,232,.7),transparent)", filter: "blur(8px)", animationName: "introFade", }}>
          <div className="w-full h-full" style={{ animation: "introMist 11s ease-in-out infinite alternate" }} />
        </div>

        {/* the wandering ronin */}
        <div className="absolute inset-x-0 bottom-0 h-[78vh] flex items-end justify-center" style={layer(26, 14)}>
          <div style={anim("introFigure", 1500, 600)}>
            <div style={{ animation: "introBob 6s ease-in-out infinite", animationDelay: "1600ms" }}>
              <svg viewBox="0 0 300 470" preserveAspectRatio="xMidYMax meet" className="h-[74vh] w-auto block" style={{ filter: "drop-shadow(0 14px 24px rgba(32,28,22,.25))" }}>
                <g fill="#1b1712">
                  <path d="M46 152 Q150 64 254 152 Q252 160 244 162 Q150 151 56 162 Q48 160 46 152 Z" />
                  <path d="M141 92 q9 -15 19 -6 q3 9 -6 15 q-9 4 -13 -9 z" />
                  <path d="M120 160 q30 10 60 0 l5 18 q-35 12 -70 0 z" />
                  <path d="M106 176 Q150 160 194 176 Q214 188 216 232 L210 360 Q208 402 196 438 L182 434 L178 394 Q150 402 124 392 L120 434 L106 436 Q96 400 92 360 L86 232 Q88 188 106 176 Z" />
                  <path d="M104 300 q-36 30 -32 94 q-2 14 10 18 q11 -2 13 -16 q4 -56 19 -86 z" />
                  <path d="M190 222 q40 12 50 56 q-8 10 -22 6 q-18 -34 -38 -48 z" />
                </g>
                <rect x="226" y="232" width="32" height="11" rx="3" fill="#1b1712" transform="rotate(40 242 237)" />
                <path d="M250 250 L300 362 q3 8 -4 10 q-7 1 -10 -7 L240 258 Z" fill="#2a251d" />
              </svg>
            </div>
          </div>
        </div>

        {/* petals */}
        <div className="absolute inset-0 pointer-events-none" style={layer(60, 30)}>{petals}</div>

        {/* calligraphy */}
        <div className="absolute right-[6vw] top-1/2 -translate-y-1/2" style={layer(16, 10)}>
          <div className="kanji text-sumi text-[clamp(40px,9vh,84px)] leading-[1.05] tracking-[2px]" style={{ ...anim("introText", 900, 1150), writingMode: "vertical-rl" }}>宮本武蔵</div>
        </div>
        <div className="absolute left-1/2 -translate-x-1/2 bottom-[16vh] text-center px-6" style={layer(12, 8)}>
          <div className="font-display font-extrabold text-sumi text-[clamp(26px,5vw,46px)] tracking-[2px]" style={anim("introText", 900, 1450)}>MISSION CONTROL</div>
          <div className="font-display italic text-ink/80 text-[clamp(12px,1.6vw,16px)] mt-2" style={anim("introText", 900, 1700)}>“A thousand days to forge the spirit — ten thousand to temper it.”</div>
        </div>
      </div>

      {/* enter prompt */}
      {!exiting && (
        <div className="absolute left-1/2 -translate-x-1/2 bottom-[5vh] text-center" style={anim("introFade", 800, 2100)}>
          <div className="kanji text-shu text-2xl">入</div>
          <div className="font-body text-[11px] tracking-[2px] text-txt-mute uppercase mt-1" style={{ animation: "promptPulse 2.2s ease-in-out infinite" }}>tap anywhere · enter</div>
        </div>
      )}

      {/* the sword cut */}
      {exiting && (
        <>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[3px] w-[170vw] origin-center" style={{ animation: "introSlash .85s ease-out forwards", background: "linear-gradient(90deg,transparent,rgba(255,250,240,.2) 20%,#fff 50%,rgba(255,250,240,.2) 80%,transparent)", boxShadow: "0 0 18px rgba(255,255,255,.8)" }} />
          <div className="absolute inset-0 bg-[#fbf7ee]" style={{ animation: "introFlash .85s ease-out forwards" }} />
        </>
      )}
    </div>
  );
}
