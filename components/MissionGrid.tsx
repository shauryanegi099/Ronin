"use client";
import { useStore } from "@/lib/store";
import { MISSIONS } from "@/lib/assemble";

export default function MissionGrid() {
  const { stats, activeMissionId, setMission } = useStore();
  return (
    <section className="grid gap-3.5 mt-[18px]" style={{ gridTemplateColumns: "repeat(auto-fill,minmax(184px,1fr))" }} aria-label="Missions">
      {MISSIONS.map((m) => {
        const ms = stats.mission[m.id] || { d: 0, t: 0 };
        const pct = ms.t ? Math.round((ms.d / ms.t) * 100) : 0;
        const active = m.id === activeMissionId;
        return (
          <button
            key={m.id}
            onClick={() => { setMission(m.id); document.getElementById("mission-band")?.scrollIntoView({ behavior: "smooth", block: "start" }); }}
            className={`text-left p-4 rounded-2xl border bg-[rgba(244,238,226,.62)] relative overflow-hidden transition ${active ? "" : "hover:-translate-y-[3px] hover:bg-[rgba(224,215,196,.55)]"}`}
            style={{ borderColor: active ? m.accent : "rgba(32,28,22,.16)", boxShadow: active ? `0 0 0 1px ${m.accent}, 0 0 26px -8px ${m.accent}` : undefined }}
          >
            <span className="absolute left-0 top-0 bottom-0 w-[3px]" style={{ background: m.accent, boxShadow: `0 0 16px ${m.accent}`, opacity: 0.7 }} />
            <div className="flex items-center justify-between">
              <span className="kanji text-[22px]" style={{ filter: `drop-shadow(0 0 8px ${m.accent})` }}>{m.icon}</span>
              <span className="font-mono font-bold text-[15px]" style={{ color: m.accent }}>{pct}%</span>
            </div>
            <div className="font-head font-bold text-[15px] my-2">{m.name}</div>
            <div className="h-[7px] rounded-md bg-[rgba(32,28,22,.09)] overflow-hidden">
              <div className="h-full rounded-md transition-[width] duration-[900ms]" style={{ width: `${pct}%`, background: m.accent, boxShadow: `0 0 10px ${m.accent}` }} />
            </div>
            <div className="flex justify-between mt-2 font-mono text-[10.5px] text-txt-mute"><span>{ms.d}/{ms.t}</span><span>{m.weekRange}</span></div>
          </button>
        );
      })}
    </section>
  );
}
