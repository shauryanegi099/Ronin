"use client";
import React from "react";
import { useStore } from "@/lib/store";
import { bus } from "@/lib/bus";
import { effUrl, effStart, buildVideoHref, fmtTime, parseTime } from "@/lib/video";
import type { FlatItem } from "@/lib/types";

const diffCls: Record<string, string> = {
  E: "text-easy bg-easy/[.12] border-easy/35",
  M: "text-med bg-amber/[.12] border-amber/35",
  H: "text-hard bg-hard/[.14] border-hard/40",
};

function CheckSvg({ done }: { done: boolean }) {
  return (
    <svg viewBox="0 0 24 24" className="w-[14px] h-[14px]" fill="none" stroke="#f4eee2" strokeWidth={3.4}>
      <polyline points="20 6 9 17 4 12" style={{ strokeDasharray: 24, strokeDashoffset: done ? 0 : 24, transition: "stroke-dashoffset .25s ease .05s" }} />
    </svg>
  );
}

export default function Row({ item }: { item: FlatItem }) {
  const { progress, toggleDone, setStatus, toggleRevise, toggleFav, setUrl, setStart, toggleSubtask } = useStore();
  const st = progress[item.id] || {};
  const done = st.status === "done", doing = st.status === "doing", revise = !!st.revise, fav = !!st.favorite;
  const eu = effUrl(item, progress);
  const es = effStart(item, progress);

  const fire = (status: string, e: React.MouseEvent) => { if (status === "done") bus.emit("confetti", { x: e.clientX, y: e.clientY }); };
  const onCheck = (e: React.MouseEvent) => fire(toggleDone(item.id), e);
  const onAddLink = () => { const u = window.prompt(`Paste a link for:\n${item.title}${item.type === "video" ? "\n(YouTube links support a start time)" : ""}`, st.url || ""); if (u === null) return; setUrl(item.id, u.trim()); };
  const onSetTime = () => {
    if (!eu) { bus.emit("toast", "add a link first"); return; }
    const v = window.prompt(`Start time for:\n${item.title}\n\nmm:ss or h:mm:ss (blank to clear)`, es != null ? fmtTime(es) : "");
    if (v === null) return;
    const t = v.trim();
    if (t === "") { setStart(item.id, null); return; }
    const secs = parseTime(t);
    if (secs == null) { bus.emit("toast", "⚠ use mm:ss or h:mm:ss"); return; }
    setStart(item.id, secs);
  };

  const rowStyle: React.CSSProperties = done
    ? { background: "linear-gradient(100deg, rgba(177,64,47,.09), rgba(236,227,207,.02))", borderColor: "rgba(177,64,47,.32)" }
    : doing ? { background: "linear-gradient(100deg, rgba(156,122,54,.10), rgba(236,227,207,.02))", borderColor: "rgba(156,122,54,.42)" }
    : { background: "rgba(236,227,207,.03)", borderColor: revise ? "rgba(156,122,54,.42)" : fav ? "rgba(177,64,47,.36)" : "rgba(236,227,207,.12)" };

  const open = "w-[30px] h-[30px] grid place-items-center rounded-[9px] font-body text-[11px] font-bold text-ai bg-ai/[.08] border border-ai/30 hover:bg-ai hover:text-[#f4eee2] hover:-translate-y-px transition flex-none no-underline";
  const addLinkBtn = "font-body text-[10px] font-bold px-2.5 h-[30px] grid place-items-center rounded-[9px] border border-dashed border-stroke-2 text-txt-mute hover:text-ai hover:border-ai transition flex-none whitespace-nowrap";
  const tool = "w-[22px] h-[22px] grid place-items-center rounded-[7px] border flex-none transition text-[12px] leading-none";

  // secondary tools — calm at rest, revealed on hover/focus (state is also conveyed by the row's border + fill)
  const tools = (
    <div className="flex items-center gap-1.5 flex-none opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-opacity">
      <button onClick={() => setStatus(item.id, doing ? "todo" : "doing")} title={doing ? "Clear in-progress" : "Mark in-progress"} className={`${tool} font-body text-[11px]`} style={doing ? { color: "#f4eee2", background: "#c6a452", borderColor: "#c6a452" } : { color: "#948c77", borderColor: "rgba(236,227,207,.18)" }}>◐</button>
      <button onClick={() => toggleRevise(item.id)} title="Mark for revision" className={`${tool} font-body text-[11px] font-bold`} style={revise ? { color: "#f4eee2", background: "#c6a452", borderColor: "#c6a452" } : { color: "#948c77", borderColor: "rgba(236,227,207,.18)" }}>R</button>
      <button onClick={() => toggleFav(item.id)} title="Favorite" className={`${tool} text-[13px]`} style={fav ? { color: "#f4eee2", background: "#b1402f", borderColor: "#b1402f" } : { color: "#948c77", borderColor: "rgba(236,227,207,.18)" }}>✦</button>
      {item.type === "video" && eu && es == null && (
        <button onClick={onSetTime} title="Set start time (mm:ss)" className="font-body text-[12px] w-[22px] h-[22px] grid place-items-center rounded-[7px] border border-dashed flex-none transition" style={{ color: "#948c77", borderColor: "rgba(236,227,207,.26)" }}>⏲</button>
      )}
    </div>
  );

  return (
    <div id={"item-" + item.id} className="group flex items-center gap-3 px-3.5 py-2 rounded-[12px] border transition hover:-translate-y-[2px]" style={rowStyle}>
      {/* one merged status control: empty → click marks done; amber dot = in-progress; filled = done */}
      <button onClick={onCheck} title={done ? "Done · click to undo" : "Click to mark done"} className="w-[24px] h-[24px] rounded-[8px] border-2 flex-none grid place-items-center transition" style={{ borderColor: done ? "#b1402f" : doing ? "#c6a452" : "rgba(236,227,207,.3)", background: done ? "linear-gradient(135deg,#b1402f,#c4583f)" : "transparent" }}>
        {done ? <CheckSvg done /> : doing ? <span className="w-[8px] h-[8px] rounded-full animate-dotpulse" style={{ background: "#c6a452" }} /> : null}
      </button>

      {item.type === "problem" && <span className="font-body text-[11px] font-bold text-txt-mute min-w-[30px] text-right flex-none">{item.num}</span>}
      {item.type === "lab" && <span className="font-body text-[9.5px] font-bold text-violet bg-violet/[.12] border border-violet/30 px-[7px] py-[3px] rounded-[7px] flex-none">LAB</span>}
      {item.type === "milestone" && <span className="font-body text-[9.5px] font-bold text-shu bg-shu/[.12] border border-shu/30 px-[7px] py-[3px] rounded-[7px] flex-none">BUILD</span>}

      <div className="flex-1 min-w-0">
        <div className={`text-[13.5px] font-medium leading-tight break-words ${done ? "line-through text-txt-mute decoration-shu/50" : "text-sumi"}`}>
          {item.title}
          {item.type === "milestone" && item.subtasks && <span className="font-body text-[10px] text-txt-mute bg-[rgba(236,227,207,.07)] px-1.5 py-0.5 rounded-md ml-1.5">{item.subtasks.filter((s) => progress[s.id]?.status === "done").length}/{item.subtasks.length}</span>}
        </div>
        {item.type === "problem" && item.hint && <span className="inline-block mt-[3px] font-body text-[10px] text-violet bg-violet/[.10] px-[7px] rounded-md">{item.hint}</span>}
        {item.type === "problem" && item.premium && <span className="inline-block mt-[3px] ml-1.5 font-body text-[10px] text-amber">🔒 premium</span>}
        {item.type !== "problem" && item.source && <span className="inline-block mt-[3px] font-body text-[10px] text-txt-mute tracking-wide">{item.source}</span>}
        {item.type === "milestone" && item.subtasks && (
          <ul className="list-none mt-2 mb-0.5 flex flex-col gap-1.5">
            {item.subtasks.map((su) => {
              const sd = progress[su.id]?.status === "done";
              return (
                <li key={su.id} onClick={() => toggleSubtask(item.id, su.id)} className={`flex items-center gap-2 text-[12px] cursor-pointer ${sd ? "line-through text-txt-mute" : "text-txt-dim"}`}>
                  <span className="w-[14px] h-[14px] rounded-[5px] border-2 flex-none transition" style={{ borderColor: sd ? "#b1402f" : "rgba(236,227,207,.3)", background: sd ? "#b1402f" : "transparent" }} />
                  {su.title}
                </li>
              );
            })}
          </ul>
        )}
      </div>

      {item.type === "problem" && item.difficulty && <span className={`font-body text-[10px] font-bold w-[22px] h-[22px] grid place-items-center rounded-[7px] border flex-none ${diffCls[item.difficulty]}`}>{item.difficulty}</span>}

      {tools}

      {/* primary open — always visible */}
      {item.type === "problem" && <a href={eu} target="_blank" rel="noopener noreferrer" title="Open on LeetCode" className={open}>LC</a>}
      {item.type === "video" && eu && es != null && <button onClick={onSetTime} title={`Opens at ${fmtTime(es)} — click to edit`} className="font-body text-[10.5px] font-bold h-[30px] px-2 rounded-[9px] border flex-none whitespace-nowrap transition text-ai hover:-translate-y-px" style={{ background: "rgba(111,147,189,.12)", borderColor: "rgba(111,147,189,.4)" }}>{fmtTime(es)}</button>}
      {item.type === "video" && (eu ? <a href={buildVideoHref(eu, es)} target="_blank" rel="noopener noreferrer" title={es != null ? `Play from ${fmtTime(es)}` : "Play video"} className={open}>▶</a> : <button onClick={onAddLink} className={addLinkBtn}>+ link</button>)}
      {(item.type === "lab" || item.type === "milestone") && (eu ? <a href={eu} target="_blank" rel="noopener noreferrer" title="Open" className={open}>↗</a> : <button onClick={onAddLink} className={addLinkBtn}>+ link</button>)}
    </div>
  );
}
