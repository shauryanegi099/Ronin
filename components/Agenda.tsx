"use client";
import React from "react";
import { useStore } from "@/lib/store";
import { SCHEDULE } from "@/lib/assemble";
import { today, prettyDate, weekdayName, dayDiff, currentWeek } from "@/lib/dates";
import { Card, CardHead } from "./ui/Card";

function Line({ tag, color, text, budget }: { tag: string; color: string; text: React.ReactNode; budget?: string }) {
  return (
    <div className="flex items-center gap-2.5">
      <span className="font-mono text-[10px] font-bold tracking-[1px] px-2 py-[3px] rounded-[7px] border min-w-[62px] text-center whitespace-nowrap" style={{ color, borderColor: color, background: "rgba(236,227,207,.05)" }}>{tag}</span>
      <span className="text-[13.5px] text-txt flex-1">{text}</span>
      {budget && <span className="font-mono text-[10.5px] text-txt-mute">{budget}</span>}
    </div>
  );
}

export default function Agenda() {
  const { stats, meta, setTarget } = useStore();
  const tdy = today();
  const wk = currentWeek(SCHEDULE.summerStart, SCHEDULE.weeks);
  const wm = SCHEDULE.weekMeta[wk - 1];
  const day = SCHEDULE.days[tdy];
  const b = SCHEDULE.dailyBudget;

  let todayBody: React.ReactNode;
  if (tdy < SCHEDULE.summerStart) {
    const n = dayDiff(SCHEDULE.summerStart, tdy);
    todayBody = <div className="text-[14px] text-txt-dim leading-relaxed">🚀 Launch in <b className="text-cyan">{n} day{n === 1 ? "" : "s"}</b> — Week 1: <b className="text-cyan">{SCHEDULE.weekMeta[0].title}</b>. Line up your first set.</div>;
  } else if (!day) {
    todayBody = <div className="text-[14px] text-txt-dim leading-relaxed">No scheduled block today — buffer / rest. {tdy > "2026-08-07" ? "Summer plan complete — semester mode. 🎓" : "Light upsolve if you want."}</div>;
  } else if (day.rest) {
    todayBody = <div className="text-[14px] text-txt-dim leading-relaxed">😴 <b className="text-cyan">REST DAY</b> — light only: upsolve 1–2 you struggled with, skim the week&apos;s notes.{day.note ? <span className="text-txt-mute"> ({day.note})</span> : null}</div>;
  } else {
    todayBody = (
      <div className="flex flex-col gap-2">
        {day.dsa && <Line tag="DSA" color="#6f93bd" text={<><span>{day.dsa.topic}</span> <b className="text-shu">×{day.dsa.count}</b></>} budget={b.dsa} />}
        {day.math && <Line tag="MATH" color="#c6a452" text={day.math} budget={b.math} />}
        {day.build && <Line tag="BUILD" color="#b1402f" text={day.build} budget={b.build} />}
        {day.dbms && <Line tag="DBMS" color="#7fa178" text={day.dbms} budget={b.dbms} />}
        {day.stretch && <Line tag="STRETCH" color="#5b6b7a" text={day.stretch} />}
        {day.note && <div className="text-[12px] text-txt-mute italic mt-0.5">{day.note}</div>}
      </div>
    );
  }

  // pace
  const remaining = stats.total - stats.done;
  const daysLeft = Math.max(0, dayDiff(meta.targetDate, tdy));
  let statusLabel = "—", statusColor = "#948c77", detail = "", valve = false;
  if (remaining <= 0) { statusLabel = "DONE ✓"; statusColor = "#85a87c"; detail = "every mission conquered"; }
  else {
    const reqPerDay = daysLeft > 0 ? remaining / daysLeft : remaining;
    const reqTxt = `need ~${Math.round(reqPerDay * 10) / 10}/day · ${remaining} left · ${daysLeft}d to ${prettyDate(meta.targetDate)}`;
    if (stats.pace <= 0) { statusLabel = "SET THE PACE"; statusColor = "#c6a452"; detail = reqTxt; }
    else {
      const ratio = reqPerDay > 0 ? stats.pace / reqPerDay : 2;
      if (ratio >= 1) { statusLabel = "AHEAD / ON TRACK"; statusColor = "#85a87c"; }
      else if (ratio >= 0.75) { statusLabel = "SLIGHTLY BEHIND"; statusColor = "#c6a452"; valve = true; }
      else { statusLabel = "BEHIND"; statusColor = "#b1402f"; valve = true; }
      detail = `pace ${Math.round(stats.pace * 10) / 10}/day · ${reqTxt}`;
    }
  }

  return (
    <section className="grid md:grid-cols-[1.7fr_1fr] gap-4 mt-[18px]">
      <Card>
        <CardHead>TODAY&apos;S PLAN <span className="ml-auto normal-case font-mono text-[11px] text-txt-dim tracking-normal">{weekdayName(tdy)} · {prettyDate(tdy)} · Wk {wk}{wm ? ` ${wm.title}` : ""}</span></CardHead>
        {todayBody}
      </Card>
      <Card style={{ borderColor: statusColor + "66" }} className="flex flex-col">
        <CardHead>PACE → DEADLINE <input type="date" value={meta.targetDate} onChange={(e) => setTarget(e.target.value)} className="ml-auto bg-[rgba(236,227,207,.06)] border border-stroke text-txt-dim font-mono text-[10.5px] rounded-[7px] px-1.5 py-0.5 [color-scheme:dark]" /></CardHead>
        <div className="font-display font-bold text-2xl tracking-wide mt-0.5" style={{ color: statusColor }}>{statusLabel}</div>
        <div className="font-mono text-[12px] text-txt-dim mt-1.5">{detail}</div>
        {valve && (
          <div className="mt-2.5 text-[11.5px] text-txt-dim leading-snug border-t border-dashed border-stroke pt-2">
            <b>Release valve:</b> {SCHEDULE.releaseValve.order.map((o, i) => `${i + 1}) ${o}`).join(" → ")} <span className="text-txt-mute">{SCHEDULE.releaseValve.never}</span>
          </div>
        )}
      </Card>
    </section>
  );
}
