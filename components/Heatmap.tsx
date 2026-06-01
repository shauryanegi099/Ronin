"use client";
import React from "react";
import { useStore } from "@/lib/store";
import { dstr, today, prettyDate } from "@/lib/dates";

function lvlColor(c: number): string {
  if (!c) return "rgba(236,227,207,.06)";
  if (c === 1) return "rgba(111,147,189,.3)";
  if (c <= 3) return "rgba(111,147,189,.52)";
  if (c <= 5) return "rgba(111,147,189,.74)";
  return "#6f93bd";
}

export default function Heatmap() {
  const { stats } = useStore();
  const weeks = 18;
  const end = new Date();
  const dow = end.getDay();
  const start = new Date(end);
  start.setDate(end.getDate() - dow - (weeks - 1) * 7);
  const tdy = today();
  const cells: React.ReactNode[] = [];
  for (let w = 0; w < weeks; w++) {
    for (let d = 0; d < 7; d++) {
      const cell = new Date(start);
      cell.setDate(start.getDate() + w * 7 + d);
      const ds = dstr(cell);
      if (ds > tdy) { cells.push(<div key={`${w}-${d}`} className="w-[13px] h-[13px] rounded-[3px] invisible" />); continue; }
      const c = stats.dates[ds] || 0;
      const isToday = ds === tdy;
      cells.push(
        <div key={`${w}-${d}`} title={`${c} done · ${prettyDate(ds)}`} className="w-[13px] h-[13px] rounded-[3px]"
          style={{ background: lvlColor(c), outline: isToday ? "1.5px solid #b1402f" : undefined, outlineOffset: isToday ? "1px" : undefined }} />
      );
    }
  }
  return (
    <div className="grid grid-flow-col gap-[3px] scroll-x pb-1" style={{ gridAutoColumns: "13px", gridTemplateRows: "repeat(7, 13px)" }}>
      {cells}
    </div>
  );
}
