"use client";
import { useStore } from "@/lib/store";
import { FLAT_ITEMS, SCHEDULE, MISSIONS } from "@/lib/assemble";
import { currentWeek } from "@/lib/dates";
import type { FlatItem } from "@/lib/types";

export default function ThisWeek() {
  const { thisWeekOpen, setThisWeek, setMission, setTrack, ip } = useStore();
  if (!thisWeekOpen) return null;
  const wk = currentWeek(SCHEDULE.summerStart, SCHEDULE.weeks);
  const wm = SCHEDULE.weekMeta[wk - 1];
  const byMission: Record<string, FlatItem[]> = {};
  FLAT_ITEMS.forEach((it) => { if (it.targetWeek === wk) (byMission[it.mission.id] = byMission[it.mission.id] || []).push(it); });
  const missionsWithItems = MISSIONS.filter((m) => byMission[m.id]?.length);
  const jump = (it: FlatItem) => {
    setMission(it.mission.id); setTrack(it.track.id); setThisWeek(false);
    setTimeout(() => document.getElementById("item-" + it.id)?.scrollIntoView({ behavior: "smooth", block: "center" }), 140);
  };
  return (
    <section className="mt-3.5 border border-stroke-2 rounded-[18px] bg-[rgba(43,37,28,.62)] p-5 shadow-panel">
      <div className="flex items-center gap-3 flex-wrap pb-3 border-b border-stroke">
        <span className="font-display font-black text-sm text-cyan">WEEK {wk}</span>
        <span className="font-head font-bold text-[17px]">{wm?.title}</span>
        {wm && <span className="text-[12px] text-easy">🎯 {wm.checkpoint}</span>}
        <button onClick={() => setThisWeek(false)} className="ml-auto w-7 h-7 rounded-lg border border-stroke text-txt-mute hover:text-shu hover:border-hard transition">✕</button>
      </div>
      {wm?.hard && <div className="mt-2.5 text-[12px] text-med bg-amber/[.08] px-3 py-2 rounded-[9px]">⚠ Hard week — the lighter tracks are deliberately easy. Watch the pace indicator.</div>}
      {missionsWithItems.length ? missionsWithItems.map((m) => (
        <div key={m.id} className="mt-3.5">
          <div className="font-head font-semibold text-[13.5px] mb-2" style={{ color: m.accent }}><span className="kanji">{m.icon}</span> {m.name}</div>
          <div className="grid gap-1.5" style={{ gridTemplateColumns: "repeat(auto-fill,minmax(280px,1fr))" }}>
            {byMission[m.id].map((it) => {
              const st = ip(it.id); const done = st.status === "done"; const doing = st.status === "doing";
              return (
                <button key={it.id} onClick={() => jump(it)} className={`flex items-center gap-2 px-2.5 py-2 rounded-[10px] border border-stroke bg-[rgba(236,227,207,.035)] text-[12.5px] text-left hover:-translate-y-px hover:border-stroke-2 transition ${done ? "line-through text-txt-mute" : ""}`}>
                  <span className="w-[13px] h-[13px] rounded border-2 flex-none" style={{ borderColor: done ? "#b1402f" : doing ? "#c6a452" : "rgba(236,227,207,.3)", background: done ? "#b1402f" : doing ? "#c6a452" : "transparent" }} />
                  {it.num != null && <span className="font-mono text-[10.5px] text-txt-mute">{it.num}</span>}
                  <span className="flex-1">{it.title}</span>
                </button>
              );
            })}
          </div>
        </div>
      )) : <div className="mt-3.5 text-txt-mute text-[13px]">No week-{wk} items tagged. (DSA counts are guidance — pull from the current phase.)</div>}
    </section>
  );
}
