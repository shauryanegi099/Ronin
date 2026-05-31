"use client";
import { useRef } from "react";
import { useStore, type DiffFilter, type StatusFilter } from "@/lib/store";

const DIFFS: [DiffFilter, string][] = [["all", "ALL"], ["E", "EASY"], ["M", "MED"], ["H", "HARD"]];
const STATUSES: [StatusFilter, string][] = [["all", "EVERY"], ["todo", "TO-DO"], ["doing", "DOING"], ["done", "DONE"], ["revise", "R REVISE"], ["favorite", "★ FAV"]];
const DIFF_COLOR: Record<string, string> = { all: "#2f4a6b", E: "#5e7d5a", M: "#9c7a36", H: "#b1402f" };
const STAT_COLOR: Record<string, string> = { all: "#2f4a6b", todo: "#2f4a6b", doing: "#2f4a6b", done: "#2f4a6b", revise: "#9c7a36", favorite: "#b1402f" };

function Chip({ label, active, color, onClick }: { label: string; active: boolean; color: string; onClick: () => void }) {
  return (
    <button onClick={onClick}
      className={`font-mono text-[11px] tracking-[1px] font-bold px-3 py-2 rounded-[9px] border transition whitespace-nowrap ${active ? "text-[#f4eee2] border-transparent" : "text-txt-mute border-transparent hover:text-txt hover:bg-[rgba(32,28,22,.08)]"}`}
      style={active ? { background: color, boxShadow: `0 0 16px ${color}73` } : undefined}>
      {label}
    </button>
  );
}

const btn = "font-mono text-[11px] tracking-[1px] font-bold px-3 py-2.5 rounded-[11px] border border-stroke bg-[rgba(244,238,226,.62)] text-txt-dim hover:text-txt hover:border-stroke-2 hover:-translate-y-px transition";

export default function Controls() {
  const { filters, setFilter, setThisWeek, thisWeekOpen, expandAll, collapseAll, exportData, importData, reset } = useStore();
  const fileRef = useRef<HTMLInputElement>(null);
  return (
    <section className="flex flex-wrap gap-3 items-center mt-6">
      <div className="relative flex-1 min-w-[240px]">
        <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-txt-mute text-[17px]">⌕</span>
        <input value={filters.search} onChange={(e) => setFilter({ search: e.target.value.toLowerCase() })}
          type="search" placeholder="search this track…  number, title, source, pattern" autoComplete="off"
          className="w-full pl-10 pr-3.5 py-3 rounded-[13px] bg-[rgba(244,238,226,.62)] border border-stroke text-txt font-mono text-[13.5px] outline-none focus:border-cyan focus:ring-2 focus:ring-cyan/[.12] placeholder:text-txt-mute" />
      </div>
      <div className="flex gap-1.5 p-1 bg-[rgba(244,238,226,.62)] border border-stroke rounded-[13px]">
        {DIFFS.map(([k, l]) => <Chip key={k} label={l} active={filters.diff === k} color={DIFF_COLOR[k]} onClick={() => setFilter({ diff: k })} />)}
      </div>
      <div className="flex gap-1.5 p-1 bg-[rgba(244,238,226,.62)] border border-stroke rounded-[13px]">
        {STATUSES.map(([k, l]) => <Chip key={k} label={l} active={filters.status === k} color={STAT_COLOR[k]} onClick={() => setFilter({ status: k })} />)}
      </div>
      <div className="flex gap-1.5 flex-wrap">
        <button onClick={() => setThisWeek(!thisWeekOpen)} className={`${btn} ${thisWeekOpen ? "!text-cyan !border-cyan" : ""}`} title="This week's plan across all missions">◷ THIS WEEK</button>
        <button onClick={expandAll} className={btn} title="Expand all">⤢</button>
        <button onClick={collapseAll} className={btn} title="Collapse all">⤡</button>
        <button onClick={exportData} className={btn} title="Download progress">⬇</button>
        <button onClick={() => fileRef.current?.click()} className={btn} title="Restore progress">⬆</button>
        <button onClick={reset} className={`${btn} hover:!text-hard hover:!border-hard hover:!bg-hard/[.12]`} title="Wipe all progress">⌫</button>
        <input ref={fileRef} type="file" accept="application/json" hidden onChange={(e) => { const f = e.target.files?.[0]; if (f) importData(f); e.target.value = ""; }} />
      </div>
    </section>
  );
}
