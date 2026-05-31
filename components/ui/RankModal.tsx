"use client";
import { useStore } from "@/lib/store";

export default function RankModal() {
  const { rankUp, clearRankUp } = useStore();
  if (!rankUp) return null;
  return (
    <div className="fixed inset-0 z-[120] grid place-items-center bg-[rgba(233,225,208,.82)] backdrop-blur-sm animate-fadein px-6" onClick={clearRankUp}>
      <div
        className="relative text-center px-12 py-12 rounded-2xl max-w-md w-full animate-modalpop bg-[#f3ede0]"
        style={{ border: "1.5px solid rgba(32,28,22,.6)", boxShadow: "0 40px 90px -34px rgba(40,34,26,.5)" }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* vermilion hanko seal */}
        <div className="mx-auto w-[68px] h-[68px] rounded-full grid place-items-center animate-pulse2" style={{ background: "#b1402f", boxShadow: "0 0 0 4px rgba(177,64,47,.18)" }}>
          <span className="kanji text-[34px] text-[#f4eee2] leading-none">達</span>
        </div>
        <div className="font-body tracking-[6px] text-xs text-shu mt-4 mb-1.5">段位上昇 · RANK UP</div>
        <div className="font-display font-extrabold text-4xl text-sumi">{rankUp}</div>
        <p className="text-txt-dim text-sm my-3.5 leading-relaxed">A new rank earned across all missions. The blade is sharper. Keep walking the path.</p>
        <button onClick={clearRankUp} className="font-body text-[13px] font-bold px-7 py-3.5 rounded-lg text-[#f4eee2] bg-sumi hover:bg-[#352f25] transition">KEEP WALKING →</button>
      </div>
    </div>
  );
}
