"use client";
import { useStore } from "@/lib/store";
import { missionById } from "@/lib/assemble";

export default function MissionBand() {
  const { activeMissionId, activeTrackId, stats, setTrack } = useStore();
  const m = missionById(activeMissionId);
  return (
    <section id="mission-band" className="flex items-center justify-between gap-4 mt-6 p-4 rounded-2xl border border-stroke bg-[rgba(244,238,226,.62)] flex-wrap" style={{ borderLeft: `4px solid ${m.accent}` }}>
      <div className="flex items-center gap-3.5">
        <span className="kanji text-[30px]" style={{ filter: `drop-shadow(0 0 10px ${m.accent})` }}>{m.icon}</span>
        <div>
          <h2 className="font-head font-bold text-[21px]">{m.name}</h2>
          <p className="text-[12.5px] text-txt-mute mt-0.5">{m.tagline}</p>
        </div>
      </div>
      <div className="flex gap-2 flex-wrap" role="tablist">
        {m.tracks.map((tr) => {
          const ts = stats.track[tr.id] || { d: 0, t: 0 };
          const active = tr.id === activeTrackId;
          return (
            <button key={tr.id} onClick={() => setTrack(tr.id)} role="tab" aria-selected={active}
              className={`font-mono text-[12px] font-bold tracking-wide px-4 py-2.5 rounded-xl border transition ${active ? "text-[#f4eee2] border-transparent" : "text-txt-dim border-stroke bg-[rgba(224,215,196,.55)] hover:text-txt"}`}
              style={active ? { background: m.accent, boxShadow: `0 0 18px -4px ${m.accent}` } : undefined}>
              {tr.name} <span className="opacity-70 font-medium">{ts.d}/{ts.t}</span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
