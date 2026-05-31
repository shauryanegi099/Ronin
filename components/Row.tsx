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
    <svg viewBox="0 0 24 24" className="w-[15px] h-[15px]" fill="none" stroke="#f4eee2" strokeWidth={3.4}>
      <polyline points="20 6 9 17 4 12" style={{ strokeDasharray: 24, strokeDashoffset: done ? 0 : 24, transition: "stroke-dashoffset .25s ease .05s" }} />
    </svg>
  );
}

export default function Row({ item }: { item: FlatItem }) {
  const { progress, toggleDone, cycleStatus, toggleRevise, toggleFav, setUrl, setStart, toggleSubtask } = useStore();
  const st = progress[item.id] || {};
  const done = st.status === "done", doing = st.status === "doing", revise = !!st.revise, fav = !!st.favorite;
  const eu = effUrl(item, progress);
  const es = effStart(item, progress);

  const fire = (status: string, e: React.MouseEvent) => { if (status === "done") bus.emit("confetti", { x: e.clientX, y: e.clientY }); };
  const onCheck = (e: React.MouseEvent) => fire(toggleDone(item.id), e);
  const onDot = (e: React.MouseEvent) => fire(cycleStatus(item.id), e);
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
    ? { background: "linear-gradient(100deg, rgba(177,64,47,.09), rgba(32,28,22,.02))", borderColor: "rgba(177,64,47,.32)" }
    : doing ? { background: "linear-gradient(100deg, rgba(156,122,54,.10), rgba(32,28,22,.02))", borderColor: "rgba(156,122,54,.42)" }
    : { background: "rgba(32,28,22,.03)", borderColor: revise ? "rgba(156,122,54,.42)" : fav ? "rgba(177,64,47,.36)" : "rgba(32,28,22,.14)" };

  const lc = "w-[30px] h-[30px] grid place-items-center rounded-[9px] font-body text-[11px] font-bold text-ai bg-ai/[.08] border border-ai/30 hover:bg-ai hover:text-[#f4eee2] hover:-translate-y-px transition flex-none no-underline";
  const addLinkBtn = "font-body text-[10px] font-bold px-2.5 h-[30px] rounded-[9px] border border-dashed border-stroke-2 text-txt-mute hover:text-ai hover:border-ai transition flex-none whitespace-nowrap";

  const ctrls = (
    <>
      <button onClick={() => toggleRevise(item.id)} title="Mark for revision" className="font-body text-[11px] font-bold w-[22px] h-[22px] grid place-items-center rounded-[7px] border flex-none transition" style={revise ? { color: "#f4eee2", background: "#9c7a36", borderColor: "#9c7a36" } : { color: "#8c8472", borderColor: "rgba(32,28,22,.18)" }}>R</button>
      <button onClick={() => toggleFav(item.id)} title="Favorite" className="text-[16px] leading-none flex-none transition hover:scale-110" style={{ color: fav ? "#b1402f" : "#9c9482", opacity: fav ? 1 : 0.55 }}>✦</button>
    </>
  );

  const videoCtrls = eu ? (
    <>
      <button onClick={onSetTime} title="Set start time (mm:ss)" className="font-body text-[10px] font-bold h-[30px] min-w-[30px] px-2 rounded-[9px] border flex-none whitespace-nowrap transition" style={es != null ? { color: "#2f4a6b", background: "rgba(47,74,107,.12)", borderColor: "rgba(47,74,107,.4)" } : { color: "#8c8472", borderStyle: "dashed", borderColor: "rgba(32,28,22,.26)" }}>{es != null ? fmtTime(es) : "⏲"}</button>
      <a href={buildVideoHref(eu, es)} target="_blank" rel="noopener noreferrer" title="Play from start time" className={lc}>▶</a>
    </>
  ) : <button onClick={onAddLink} className={addLinkBtn}>+ link</button>;

  return (
    <div id={"item-" + item.id} className="flex items-center gap-3 px-3.5 py-2.5 rounded-[12px] border transition hover:-translate-y-[2px]" style={rowStyle}>
      <button onClick={onDot} title="Cycle to-do → doing → done" className={`w-[12px] h-[12px] rounded-full border-2 flex-none transition ${doing ? "animate-dotpulse" : ""}`} style={{ borderColor: done ? "#b1402f" : doing ? "#9c7a36" : "rgba(32,28,22,.3)", background: done ? "#b1402f" : doing ? "#9c7a36" : "transparent" }} />
      <button onClick={onCheck} title="Mark done" className="w-[26px] h-[26px] rounded-lg border-2 flex-none grid place-items-center transition" style={{ borderColor: done ? "#b1402f" : "rgba(32,28,22,.3)", background: done ? "linear-gradient(135deg,#b1402f,#c4583f)" : "transparent" }}><CheckSvg done={done} /></button>

      {item.type === "problem" && <span className="font-body text-[11px] font-bold text-txt-mute min-w-[34px] text-right flex-none">{item.num}</span>}
      {item.type === "video" && <span className="font-body text-[11px] text-ai bg-ai/[.12] border border-ai/30 px-[7px] py-[3px] rounded-[7px] flex-none">▶</span>}
      {item.type === "lab" && <span className="font-body text-[9.5px] font-bold text-violet bg-violet/[.12] border border-violet/30 px-[7px] py-[3px] rounded-[7px] flex-none">LAB</span>}
      {item.type === "milestone" && <span className="font-body text-[9.5px] font-bold text-shu bg-shu/[.12] border border-shu/30 px-[7px] py-[3px] rounded-[7px] flex-none">BUILD</span>}

      <div className="flex-1 min-w-0">
        <div className={`text-[13.5px] font-medium leading-tight break-words ${done ? "line-through text-txt-mute decoration-shu/50" : "text-sumi"}`}>
          {item.title}
          {item.type === "milestone" && item.subtasks && <span className="font-body text-[10px] text-txt-mute bg-[rgba(32,28,22,.07)] px-1.5 py-0.5 rounded-md ml-1.5">{item.subtasks.filter((s) => progress[s.id]?.status === "done").length}/{item.subtasks.length}</span>}
        </div>
        {item.type === "problem" && item.hint && <span className="inline-block mt-[3px] font-body text-[10px] text-violet bg-violet/[.10] px-[7px] rounded-md">{item.hint}</span>}
        {item.type === "problem" && item.premium && <span className="inline-block mt-[3px] ml-1.5 font-body text-[10px] text-amber">🔒 premium</span>}
        {item.type !== "problem" && item.source && <span className="inline-block mt-[3px] font-body text-[10px] text-txt-mute">{item.source}</span>}
        {item.type === "milestone" && item.subtasks && (
          <ul className="list-none mt-2 mb-0.5 flex flex-col gap-1.5">
            {item.subtasks.map((su) => {
              const sd = progress[su.id]?.status === "done";
              return (
                <li key={su.id} onClick={() => toggleSubtask(item.id, su.id)} className={`flex items-center gap-2 text-[12px] cursor-pointer ${sd ? "line-through text-txt-mute" : "text-txt-dim"}`}>
                  <span className="w-[14px] h-[14px] rounded-[5px] border-2 flex-none transition" style={{ borderColor: sd ? "#b1402f" : "rgba(32,28,22,.3)", background: sd ? "#b1402f" : "transparent" }} />
                  {su.title}
                </li>
              );
            })}
          </ul>
        )}
      </div>

      {item.type === "problem" && item.difficulty && <span className={`font-body text-[10px] font-bold w-[22px] h-[22px] grid place-items-center rounded-[7px] border flex-none ${diffCls[item.difficulty]}`}>{item.difficulty}</span>}
      {ctrls}
      {item.type === "problem" && <a href={eu} target="_blank" rel="noopener noreferrer" title="Open on LeetCode" className={lc}>LC</a>}
      {item.type === "video" && videoCtrls}
      {(item.type === "lab" || item.type === "milestone") && (eu ? <a href={eu} target="_blank" rel="noopener noreferrer" title="Open" className={lc}>↗</a> : <button onClick={onAddLink} className={addLinkBtn}>+ link</button>)}
    </div>
  );
}
