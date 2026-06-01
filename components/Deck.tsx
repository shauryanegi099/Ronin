"use client";
import { useEffect, useState } from "react";
import { useStore } from "@/lib/store";
import { rankOf } from "@/lib/ranks";
import { useCountUp } from "@/lib/hooks";

const QUOTES = [
  "“The point isn't the count. The point is leaving no topic untouched.”",
  "“Depth in graphs + DP is worth more than 50 more easy array problems.”",
  "“If it doesn't click in 30 min: editorial, understand cold, re-solve tomorrow.”",
  "“Math-III is the deepest pre-study — protect that block.”",
  "“Build the capstone by building it. LazyBull is the integration test.”",
  "“Hardest weeks are 5–6 and 8–9. The lighter track is your release valve.”",
  "“To master a thing, become it. Walk into Sem 3 already ahead.”",
];
const R = 104;
const C = 2 * Math.PI * R;

export default function Deck() {
  const { stats, ranks } = useStore();
  const pct = stats.total ? Math.round((stats.done / stats.total) * 100) : 0;
  const frac = stats.total ? stats.done / stats.total : 0;
  const animPct = useCountUp(pct);
  const animDone = useCountUp(stats.done);
  const ri = rankOf(stats.done, ranks);
  const cur = ranks[ri], next = ranks[ri + 1];
  const span = next ? next.min - cur.min : 1;
  const prog = next ? Math.min((stats.done - cur.min) / Math.max(span, 1), 1) : 1;

  const [qi, setQi] = useState(0);
  const [vis, setVis] = useState(true);
  useEffect(() => {
    const t = setInterval(() => { setVis(false); setTimeout(() => { setQi((q) => (q + 1) % QUOTES.length); setVis(true); }, 350); }, 7000);
    return () => clearInterval(t);
  }, []);

  return (
    <header className="grid md:grid-cols-[1.5fr_1fr] gap-8 items-center p-8 md:p-10 rounded-[20px] border border-stroke bg-[rgba(43,37,28,.55)] backdrop-blur-sm shadow-panel relative overflow-hidden">
      {/* faint kanji watermark — 道 "the way" */}
      <span className="kanji pointer-events-none select-none absolute -right-6 -top-10 text-[240px] leading-none text-sumi/[.05]" aria-hidden>道</span>

      <div className="relative">
        <div className="flex items-center gap-4">
          {/* small ensō logo mark */}
          <svg viewBox="0 0 48 48" className="w-12 h-12 flex-none" aria-hidden>
            <path d="M38 13 A18 18 0 1 0 41 26" fill="none" stroke="#b1402f" strokeWidth="4.5" strokeLinecap="round" />
          </svg>
          <div>
            <h1 className="font-display font-extrabold text-[clamp(30px,5vw,52px)] leading-[.95] tracking-[1px] ink-title">Mission Control</h1>
            <p className="font-body text-[11.5px] tracking-[2.5px] text-ink mt-2 uppercase flex items-center gap-2">
              <span className="kanji text-shu text-[15px] tracking-normal normal-case">武者修行</span>
              <span className="text-txt-mute">·</span> Jun 1 → Aug 4, 2026
            </p>
          </div>
        </div>
        <p className="mt-6 max-w-[46ch] text-ink text-[15.5px] leading-relaxed">A wandering scholar's summer — six disciplines, one blade to sharpen. Mark the path as you walk it.</p>
        <div className="mt-5 pl-4 pr-4 py-2.5 border-l-2 border-shu/70 text-[13.5px] text-txt-dim italic max-w-[52ch] transition-opacity duration-300" style={{ opacity: vis ? 1 : 0 }}>
          {QUOTES[qi]}
        </div>
      </div>

      <div className="flex flex-col items-center gap-5 relative">
        <div className="relative w-[240px] h-[240px]">
          <svg viewBox="0 0 240 240" className="w-[240px] h-[240px] -rotate-[96deg]">
            <defs>
              <filter id="brush"><feTurbulence type="fractalNoise" baseFrequency="0.016" numOctaves="2" seed="7" result="n" /><feDisplacementMap in="SourceGraphic" in2="n" scale="7" /></filter>
            </defs>
            {/* faint ideal ring (paper guide) */}
            <circle cx="120" cy="120" r={R} fill="none" stroke="rgba(236,227,207,.10)" strokeWidth="9" />
            {/* the ensō — brush stroke that completes with progress */}
            <circle cx="120" cy="120" r={R} fill="none" stroke="#b1402f" strokeWidth="13" strokeLinecap="round" filter="url(#brush)"
              strokeDasharray={C} strokeDashoffset={C * (1 - frac * 0.965)} style={{ transition: "stroke-dashoffset 1.1s cubic-bezier(.16,1,.3,1)" }} />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <div className="font-display font-extrabold text-[50px] leading-none text-sumi">{animPct}<span className="text-[26px] text-txt-mute align-top">%</span></div>
            <div className="font-body text-[15px] text-ink">{animDone}<span className="text-txt-mute"> / {stats.total}</span></div>
            <div className="kanji text-[12px] tracking-[2px] text-txt-mute mt-1">全任務 · all</div>
          </div>
        </div>

        <div className="w-full max-w-[300px]">
          <div className="flex items-baseline justify-between gap-2.5">
            <span className="font-body text-[11px] tracking-[2px] text-txt-mute uppercase">段位 · Rank</span>
            <span className="font-display font-bold text-[19px] text-sumi text-right">{cur.name}</span>
          </div>
          <div className="relative h-3 my-[9px] rounded-full bg-[rgba(236,227,207,.09)] overflow-hidden border border-stroke">
            <div className="h-full rounded-full transition-[width] duration-[900ms]" style={{ width: `${prog * 100}%`, background: "linear-gradient(90deg,#8c3a2c,#b1402f)" }} />
            <span className="absolute inset-0 flex items-center justify-center font-body text-[9.5px] tracking-wide text-[#f4eee2] font-bold">{next ? `${stats.done - cur.min} / ${span}` : "極 MAX"}</span>
          </div>
          <div className="font-body text-[11px] text-txt-mute text-center">{next ? `${next.min - stats.done} more → ${next.name}` : "Peak reached. Legend."}</div>
        </div>
      </div>
    </header>
  );
}
