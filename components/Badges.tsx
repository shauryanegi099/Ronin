"use client";
import { useStore } from "@/lib/store";
import { ACH } from "@/lib/achievements";

export function achCount(unlocked: number) { return `${unlocked} / ${ACH.length}`; }

export default function Badges() {
  const { stats, justUnlocked } = useStore();
  return (
    <div className="flex flex-wrap gap-2.5">
      {ACH.map((a) => {
        const on = a.test(stats);
        const pop = justUnlocked.includes(a.id);
        return (
          <div
            key={a.id}
            className={`flex items-center gap-2.5 px-3 py-2.5 rounded-xl border transition-[opacity,filter] duration-300 ${on ? "opacity-100" : "opacity-40 grayscale"} ${pop ? "animate-badgepop" : ""}`}
            style={on
              ? { borderColor: "rgba(177,64,47,.3)", background: "linear-gradient(135deg,rgba(177,64,47,.10),rgba(156,122,54,.07))", boxShadow: "0 0 18px -8px rgba(177,64,47,.5)" }
              : { borderColor: "rgba(32,28,22,.14)", background: "rgba(32,28,22,.04)" }}
          >
            <span className="text-[22px] leading-none">{a.icon}</span>
            <span className="min-w-0">
              <b className="block text-[12.5px] font-bold text-sumi">{a.name}</b>
              <span className="block text-[10.5px] text-txt-mute">{a.desc}</span>
            </span>
          </div>
        );
      })}
    </div>
  );
}
