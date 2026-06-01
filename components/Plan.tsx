"use client";
import React, { useState } from "react";
import { useStore } from "@/lib/store";
import { MISSIONS, SCHEDULE } from "@/lib/assemble";
import { PLAN, PLAN_BY_DAY, PLAN_DAYS, PLAN_WEEKS, currentDayNum, effortMin, dayMinutes, LAST_CONTENT_DAY, FREE_DAYS } from "@/lib/plan";
import { prettyDate, weekdayName, parseISO } from "@/lib/dates";
import Row from "./Row";

const WD = ["S", "M", "T", "W", "T", "F", "S"];
const fmtMin = (m: number) => (m >= 60 ? `${Math.floor(m / 60)}h${m % 60 ? ` ${m % 60}m` : ""}` : `${m}m`);
const step = "w-8 h-8 grid place-items-center rounded-[10px] border border-stroke text-txt-dim hover:text-shu hover:border-shu/50 transition disabled:opacity-30 disabled:pointer-events-none text-[15px]";

export default function Plan() {
  const { stats, progress } = useStore();
  const cur = currentDayNum();
  const [day, setDay] = useState(cur);
  const [calOpen, setCalOpen] = useState(false);
  const pd = PLAN_BY_DAY[day];
  const isDone = (id: string) => progress[id]?.status === "done";

  const doneCount = pd.items.filter((it) => isDone(it.id)).length;
  const total = pd.items.length;
  const pct = total ? Math.round((doneCount / total) * 100) : 100;
  const wm = SCHEDULE.weekMeta[pd.week - 1];
  const isToday = day === cur;

  const groups = MISSIONS.map((m) => ({ m, items: pd.items.filter((it) => it.mission.id === m.id) })).filter((g) => g.items.length);

  const remaining = stats.total - stats.done;

  return (
    <section className="mt-[18px]">
      <div className="rounded-[20px] border border-stroke bg-panel backdrop-blur-md shadow-panel relative overflow-hidden" style={{ borderLeft: "4px solid #c2543f" }}>
        <span className="kanji pointer-events-none select-none absolute -right-5 -top-9 text-[180px] leading-none text-shu/[.06]" aria-hidden>道</span>

        {/* header */}
        <div className="flex items-center gap-3 flex-wrap px-6 pt-5 relative">
          <span className="kanji text-shu text-[22px] leading-none">今日</span>
          <h2 className="font-display font-extrabold text-[22px] tracking-wide">Today&apos;s Goal</h2>
          <span className="font-mono text-[12px] font-bold px-2.5 py-1 rounded-full text-[#f7f1e4]" style={{ background: "#c2543f" }}>DAY {day} / {PLAN_DAYS}</span>
          <span className="font-mono text-[12px] text-txt-dim">{weekdayName(pd.date)} · {prettyDate(pd.date)}</span>
          {pd.week > 0 && wm ? <span className="text-[12px] text-txt-mute italic">Wk {pd.week} · {wm.title}</span> : pd.week === 0 ? <span className="text-[12px] text-txt-mute italic">Open · future course slot</span> : null}
          <div className="ml-auto flex items-center gap-1.5">
            <button onClick={() => setDay(Math.max(1, day - 1))} disabled={day <= 1} className={step} title="Previous day">‹</button>
            {!isToday && <button onClick={() => setDay(cur)} className="kanji text-[12px] px-2.5 h-8 grid place-items-center rounded-[10px] border border-shu/50 text-shu hover:bg-shu/10 transition" title="Jump to today">今日</button>}
            <button onClick={() => setDay(Math.min(PLAN_DAYS, day + 1))} disabled={day >= PLAN_DAYS} className={step} title="Next day">›</button>
          </div>
        </div>

        {/* day progress */}
        <div className="px-6 mt-3 flex items-center gap-3">
          <div className="flex-1 h-[10px] rounded-full bg-[rgba(236,227,207,.08)] overflow-hidden border border-stroke">
            <div className="h-full rounded-full transition-[width] duration-700" style={{ width: `${pct}%`, background: "linear-gradient(90deg,#8c3a2c,#d0654c)", boxShadow: pct ? "0 0 12px rgba(208,101,76,.5)" : undefined }} />
          </div>
          <span className="font-mono text-[12px] text-txt-dim whitespace-nowrap">{total ? <>{doneCount}/{total} · {pct}% · <span className="text-shu">~{fmtMin(dayMinutes(pd))}</span></> : <span className="text-txt-mute">open</span>}</span>
        </div>

        {/* items grouped by mission */}
        <div className="px-6 py-5 flex flex-col gap-4">
          {groups.length ? groups.map(({ m, items }) => {
            const gd = items.filter((it) => isDone(it.id)).length;
            return (
              <div key={m.id}>
                <div className="font-head font-semibold text-[13px] mb-2 flex items-center gap-2" style={{ color: m.accent }}>
                  <span className="kanji text-[16px]">{m.icon}</span> {m.name}
                  <span className="font-mono text-[10.5px] text-txt-mute">{gd}/{items.length} · ~{fmtMin(items.reduce((a, it) => a + effortMin(it), 0))}</span>
                  <span className="flex-1 h-px ml-1" style={{ background: `linear-gradient(90deg,${m.accent}66,transparent)` }} />
                </div>
                <div className="grid gap-[9px]" style={{ gridTemplateColumns: "repeat(auto-fill,minmax(330px,1fr))" }}>
                  {items.map((it) => <Row key={it.id} item={it} />)}
                </div>
              </div>
            );
          }) : (
            <div className="text-center py-7 text-txt-mute text-[13.5px]">{day <= LAST_CONTENT_DAY ? "A lighter slot — pull something forward or upsolve what didn't click." : "Open day — reserved for a future course. Add one and it flows in here, or pull work forward. 🍵"}</div>
          )}
        </div>

        {/* footer: pace + path toggle */}
        <div className="px-6 py-3.5 border-t border-stroke flex items-center gap-x-3 gap-y-1.5 flex-wrap text-[12px]">
          <span className="text-txt-dim"><b className="text-shu">{stats.todayN}</b> done today</span>
          <span className="text-txt-mute">·</span>
          <span className="text-txt-dim">{remaining > 0 ? <>course finishes <b className="text-shu">Day {LAST_CONTENT_DAY}</b> · <b className="text-easy">{FREE_DAYS} open days</b> held for future courses</> : <b className="text-easy">all {stats.total} done — the path is walked ✓</b>}</span>
          <button onClick={() => setCalOpen((v) => !v)} className="ml-auto font-mono text-[11px] font-bold tracking-wide px-3 py-2 rounded-[10px] border border-stroke text-txt-dim hover:text-shu hover:border-shu/50 transition">{calOpen ? "▾ hide the path" : "▦ the full path"}</button>
        </div>
      </div>

      {/* the full 70-day calendar */}
      {calOpen && (
        <div className="mt-3 rounded-[18px] border border-stroke bg-panel p-5 shadow-panel animate-slideDown">
          <div className="font-mono text-[11px] tracking-[2.5px] text-txt-mute mb-4">武者修行 · THE PATH — course finishes Day {LAST_CONTENT_DAY} ({prettyDate(PLAN[LAST_CONTENT_DAY - 1].date)}) · {FREE_DAYS} open days</div>
          <div className="flex flex-col gap-3.5">
            {Array.from({ length: PLAN_WEEKS }, (_, wi) => {
              const w = wi + 1, wmeta = SCHEDULE.weekMeta[wi];
              const wdays = PLAN.filter((d) => d.week === w);
              if (!wdays.length) return null;
              const wdone = wdays.reduce((a, d) => a + d.items.filter((it) => isDone(it.id)).length, 0);
              const wtot = wdays.reduce((a, d) => a + d.items.length, 0);
              return (
                <div key={w}>
                  <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                    <span className="font-display font-black text-[12px] text-shu">WK {w}</span>
                    <span className="font-head font-semibold text-[13px]">{wmeta?.title}</span>
                    {wmeta?.checkpoint && <span className="text-[11px] text-txt-mute italic">🎯 {wmeta.checkpoint}</span>}
                    <span className="font-mono text-[10.5px] text-txt-mute ml-auto">{wdone}/{wtot}</span>
                    {wmeta?.hard && <span className="font-mono text-[9.5px] text-med border border-med/40 rounded px-1.5 py-px">HARD</span>}
                  </div>
                  <div className="grid gap-1.5" style={{ gridTemplateColumns: "repeat(7,minmax(0,1fr))" }}>
                    {wdays.map((d) => {
                      const dd = d.items.filter((it) => isDone(it.id)).length, dt = d.items.length;
                      const full = dt > 0 && dd === dt;
                      const sel = d.day === day, isCur = d.day === cur;
                      return (
                        <button key={d.day} onClick={() => { setDay(d.day); window.scrollTo({ top: 0, behavior: "smooth" }); }}
                          title={`Day ${d.day} · ${prettyDate(d.date)} · ${dd}/${dt} done`}
                          className="rounded-[10px] border p-2 text-left transition hover:-translate-y-[2px]"
                          style={{
                            borderColor: sel ? "#d0654c" : isCur ? "rgba(208,101,76,.5)" : "rgba(236,227,207,.12)",
                            background: full ? "rgba(208,101,76,.16)" : sel ? "rgba(236,227,207,.06)" : "transparent",
                            boxShadow: sel ? "0 0 0 1px #d0654c" : isCur ? "0 0 0 1px rgba(208,101,76,.4)" : undefined,
                          }}>
                          <div className="flex items-center justify-between">
                            <span className="font-mono text-[9.5px] text-txt-mute">{WD[parseISO(d.date).getDay()]}</span>
                            <span className="font-mono font-bold text-[12px]" style={{ color: full ? "#d0654c" : undefined }}>{d.day}</span>
                          </div>
                          <div className="mt-1.5 h-[5px] rounded bg-[rgba(236,227,207,.08)] overflow-hidden">
                            <div className="h-full rounded transition-[width] duration-500" style={{ width: `${dt ? Math.round((dd / dt) * 100) : 0}%`, background: "#d0654c" }} />
                          </div>
                          <div className="mt-1 font-mono text-[9px] text-txt-mute">{dt ? `${dd}/${dt}` : "—"}</div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
            {(() => {
              const openDays = PLAN.filter((d) => d.week === 0);
              if (!openDays.length) return null;
              return (
                <div>
                  <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                    <span className="font-display font-black text-[12px] text-txt-mute">OPEN</span>
                    <span className="font-head font-semibold text-[13px] text-txt-dim">held for future courses</span>
                    <span className="font-mono text-[10.5px] text-txt-mute ml-auto">{openDays.length} days</span>
                  </div>
                  <div className="grid gap-1.5" style={{ gridTemplateColumns: "repeat(7,minmax(0,1fr))" }}>
                    {openDays.map((d) => {
                      const sel = d.day === day, isCur = d.day === cur;
                      return (
                        <button key={d.day} onClick={() => { setDay(d.day); window.scrollTo({ top: 0, behavior: "smooth" }); }}
                          title={`Day ${d.day} · ${prettyDate(d.date)} · open`}
                          className="rounded-[10px] border border-dashed p-2 text-left transition hover:-translate-y-[2px]"
                          style={{ borderColor: sel ? "#d0654c" : "rgba(236,227,207,.14)", background: sel ? "rgba(236,227,207,.05)" : "transparent", boxShadow: isCur ? "0 0 0 1px rgba(208,101,76,.4)" : undefined }}>
                          <div className="flex items-center justify-between">
                            <span className="font-mono text-[9.5px] text-txt-mute">{WD[parseISO(d.date).getDay()]}</span>
                            <span className="font-mono font-bold text-[12px] text-txt-mute">{d.day}</span>
                          </div>
                          <div className="mt-2.5 font-mono text-[9px] text-txt-mute">open</div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })()}
          </div>
        </div>
      )}
    </section>
  );
}
