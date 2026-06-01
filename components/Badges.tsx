"use client";
import { useStore } from "@/lib/store";
import { ACH } from "@/lib/achievements";

export function achCount(unlocked: number) { return `${unlocked} / ${ACH.length}`; }

export default function Badges() {
  const { stats, justUnlocked } = useStore();
  // earned first, so the colour leads and the locked ones recede into a quiet trailing row
  const list = ACH.map((a) => ({ a, on: a.test(stats) })).sort((x, y) => Number(y.on) - Number(x.on));
  return (
    <div className="flex flex-wrap items-center gap-2">
      {list.map(({ a, on }) => {
        const pop = justUnlocked.includes(a.id);
        return (
          <div
            key={a.id}
            title={`${a.name} — ${a.desc}`}
            className={`flex items-center rounded-full border transition-all duration-300 cursor-default ${pop ? "animate-badgepop" : ""} ${on ? "gap-2 pl-2 pr-3 py-1.5" : "w-[34px] h-[34px] justify-center"}`}
            style={on
              ? { borderColor: "rgba(177,64,47,.34)", background: "linear-gradient(135deg,rgba(177,64,47,.12),rgba(156,122,54,.08))", boxShadow: "0 0 16px -9px rgba(177,64,47,.65)" }
              : { borderColor: "rgba(236,227,207,.13)", background: "rgba(236,227,207,.03)" }}
          >
            <span className={`text-[17px] leading-none ${on ? "" : "opacity-35 grayscale"}`}>{a.icon}</span>
            {on && <b className="text-[11.5px] font-bold text-sumi whitespace-nowrap">{a.name}</b>}
          </div>
        );
      })}
    </div>
  );
}
