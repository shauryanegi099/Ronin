"use client";
import { useStore } from "@/lib/store";
import { missionById, trackById, ITEM_BY_ID } from "@/lib/assemble";
import Row from "./Row";
import type { Section, FlatItem, PhaseGroup } from "@/lib/types";

export default function Roadmap() {
  const { activeMissionId, activeTrackId, filters, progress, stats, isGroupOpen, isSectionCollapsed, setOpenGroup, setCollapsedSection } = useStore();
  const m = missionById(activeMissionId);
  const track = trackById(m, activeTrackId);
  const active = filters.search !== "" || filters.diff !== "all" || filters.status !== "all";

  const matches = (it: FlatItem): boolean => {
    const st = progress[it.id] || {};
    const mDiff = filters.diff === "all" || it.difficulty === filters.diff;
    const mStatus =
      filters.status === "all" ||
      (filters.status === "todo" && st.status !== "done" && st.status !== "doing") ||
      (filters.status === "doing" && st.status === "doing") ||
      (filters.status === "done" && st.status === "done") ||
      (filters.status === "revise" && !!st.revise) ||
      (filters.status === "favorite" && !!st.favorite);
    const hay = `${it.num ?? ""} ${it.title} ${it.hint || ""} ${it.source || ""} ${it.section.name} ${it.group ? it.group.name : ""} ${it.urls?.primary || ""}`.toLowerCase();
    const mSearch = filters.search === "" || hay.indexOf(filters.search) >= 0;
    return mDiff && mStatus && mSearch;
  };
  const visibleOf = (sec: Section): FlatItem[] => sec.items.map((i) => ITEM_BY_ID[i.id]).filter(matches);

  // bucket sections by phase-group (or flat)
  const order: string[] = [];
  const buckets: Record<string, { group?: PhaseGroup; sections: Section[] }> = {};
  for (const sec of track.sections) {
    const gid = sec.group ? sec.group.id : "_flat";
    if (!buckets[gid]) { buckets[gid] = { group: sec.group, sections: [] }; order.push(gid); }
    buckets[gid].sections.push(sec);
  }

  const totalInTrack = track.sections.reduce((a, s) => a + s.items.length, 0);
  const totalVisible = active ? track.sections.reduce((a, s) => a + visibleOf(s).length, 0) : totalInTrack;

  const renderSection = (sec: Section, accent: string) => {
    const vis = visibleOf(sec);
    if (active && vis.length === 0) return null;
    const ss = stats.section[sec.id] || { d: 0, t: 0 };
    const pct = ss.t ? Math.round((ss.d / ss.t) * 100) : 0;
    const collapsed = !active && isSectionCollapsed(sec.id);
    return (
      <div key={sec.id} className="border-t border-dashed border-stroke pt-4 pb-1.5 px-1">
        <div className="flex items-center gap-3 mb-3 cursor-pointer select-none flex-wrap" onClick={() => setCollapsedSection(sec.id, !isSectionCollapsed(sec.id))}>
          <span className="font-mono font-bold text-[11px] px-2 py-1 rounded-[7px] bg-[rgba(32,28,22,.06)] border border-stroke" style={{ color: accent }}>{sec.shortId || sec.id}</span>
          <span className="font-head font-semibold text-[15.5px]">{sec.name}</span>
          {sec.note && <span className="text-[12px] text-txt-mute italic">{sec.note}</span>}
          {sec.targetWeek && <span className="font-mono text-[10px] text-txt-mute border border-stroke px-[7px] py-px rounded-md">Wk {sec.targetWeek}</span>}
          <span className="ml-auto flex items-center gap-2.5">
            <span className="font-mono text-[11px] font-bold" style={{ color: pct === 100 ? "#b1402f" : accent }}>{pct}%</span>
            <span className="font-mono text-[11px] text-txt-mute">{ss.d}/{ss.t}</span>
            <span className={`text-[12px] text-txt-mute transition-transform ${collapsed ? "-rotate-90" : ""}`}>▼</span>
          </span>
        </div>
        {!collapsed && (
          vis.length ? (
            <div className="grid gap-[9px]" style={{ gridTemplateColumns: "repeat(auto-fill,minmax(330px,1fr))" }}>
              {vis.map((it) => <Row key={it.id} item={it} />)}
            </div>
          ) : <div className="p-3.5 text-center text-txt-mute text-[12.5px]">— nothing here yet —</div>
        )}
      </div>
    );
  };

  return (
    <>
      <div className="font-mono text-[11.5px] text-txt-mute mt-1 mb-1 min-h-[16px]">
        {active ? `▸ showing ${totalVisible} of ${totalInTrack} in ${m.name} · ${track.name}` : ""}
      </div>
      <section className="flex flex-col gap-[18px]">
        {order.map((gid) => {
          const bucket = buckets[gid];
          if (bucket.group) {
            const g = bucket.group;
            const gs = stats.group[g.id] || { d: 0, t: 0 };
            const gpct = gs.t ? (gs.d / gs.t) * 100 : 0;
            const open = active || isGroupOpen(g.id);
            const groupVisible = bucket.sections.reduce((a, s) => a + visibleOf(s).length, 0);
            if (active && groupVisible === 0) return null;
            return (
              <section key={gid} className="border border-stroke rounded-[22px] overflow-hidden bg-[rgba(244,238,226,.62)] backdrop-blur-sm relative" style={{ boxShadow: "0 24px 60px -45px rgba(40,34,26,.32)" }}>
                <span className="absolute left-0 top-0 bottom-0 w-1" style={{ background: g.accent, boxShadow: `0 0 24px ${g.accent}` }} />
                <div className="flex items-center gap-[18px] py-5 pr-6 pl-7 cursor-pointer select-none hover:bg-[rgba(32,28,22,.05)] transition" onClick={() => setOpenGroup(g.id, !isGroupOpen(g.id))}>
                  <span className="font-display font-black text-[13px] tracking-wide px-[11px] py-[7px] rounded-[10px] text-[#f4eee2] whitespace-nowrap" style={{ background: g.accent, boxShadow: `0 0 22px -4px ${g.accent}` }}>{g.id}</span>
                  <div className="flex-1 min-w-0">
                    <h2 className="font-head font-bold text-[20px] flex items-center gap-3 flex-wrap">{g.name}{g.tag && <span className="font-mono text-[10px] tracking-wide px-2 py-[3px] rounded-[7px] border" style={{ color: g.accent, borderColor: g.accent }}>{g.tag}</span>}</h2>
                    {g.blurb && <p className="mt-1 text-[13px] text-txt-mute">{g.blurb}</p>}
                  </div>
                  <div className="hidden sm:flex flex-col items-end gap-[7px] min-w-[160px]">
                    <div className="font-mono text-[13px] text-txt-dim"><b className="text-txt">{gs.d}</b>/{gs.t}</div>
                    <div className="w-[160px] h-2 rounded-lg bg-[rgba(32,28,22,.09)] overflow-hidden"><div className="h-full rounded-lg transition-[width] duration-[900ms]" style={{ width: `${gpct}%`, background: g.accent, boxShadow: `0 0 12px ${g.accent}` }} /></div>
                  </div>
                  <span className={`text-[15px] text-txt-mute transition-transform ${open ? "rotate-180" : ""}`}>▼</span>
                </div>
                {open && <div className="px-5 pb-[18px] animate-slideDown">{bucket.sections.map((s) => renderSection(s, g.accent))}</div>}
              </section>
            );
          }
          return (
            <section key={gid} className="border border-stroke rounded-[22px] overflow-hidden bg-[rgba(244,238,226,.62)] backdrop-blur-sm px-5 pb-[18px] pt-1">
              {bucket.sections.map((s) => renderSection(s, m.accent))}
            </section>
          );
        })}
      </section>
    </>
  );
}
