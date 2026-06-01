"use client";
import { useStore } from "@/lib/store";
import { MISSIONS } from "@/lib/assemble";
import { ACH, DAILY_TARGET } from "@/lib/achievements";
import { useCountUp } from "@/lib/hooks";
import { Card, CardHead } from "./ui/Card";
import Heatmap from "./Heatmap";
import Badges from "./Badges";

function Big({ n }: { n: number }) {
  const v = useCountUp(n);
  return <div className="font-mono font-bold text-[46px] leading-none -tracking-[2px]" style={{ background: "linear-gradient(176deg,#f4ead4,#bdb094)", WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" }}>{v}</div>;
}

function DiffRow({ label, d, t, color }: { label: string; d: number; t: number; color: string }) {
  const pct = t ? (d / t) * 100 : 0;
  return (
    <div className="grid grid-cols-[64px_1fr_auto] items-center gap-3">
      <span className="font-mono text-[11px] font-bold tracking-wide" style={{ color }}>{label}</span>
      <div className="h-[11px] rounded-lg bg-[rgba(236,227,207,.08)] overflow-hidden">
        <div className="h-full rounded-lg transition-[width] duration-[900ms]" style={{ width: `${pct}%`, background: color, boxShadow: `0 0 12px ${color}80` }} />
      </div>
      <span className="font-mono text-[12px] text-txt-dim whitespace-nowrap">{d} / {t}</span>
    </div>
  );
}

export default function StatsDashboard() {
  const { stats, setMission } = useStore();
  const unlocked = ACH.filter((a) => a.test(stats)).length;
  const todayPct = Math.min(Math.round((stats.todayN / DAILY_TARGET) * 100), 100);
  return (
    <section className="grid md:grid-cols-4 gap-4 mt-5">
      <Card className="md:col-span-2">
        <CardHead>DIFFICULTY SPLIT <span className="text-txt-mute normal-case">· problems</span></CardHead>
        <div className="flex flex-col gap-2.5">
          <DiffRow label="EASY" d={stats.eD} t={stats.eT} color="#85a87c" />
          <DiffRow label="MED" d={stats.mD} t={stats.mT} color="#c6a452" />
          <DiffRow label="HARD" d={stats.hD} t={stats.hT} color="#b1402f" />
        </div>
      </Card>
      <Card><CardHead>STREAK</CardHead><Big n={stats.streak} /><div className="text-[11.5px] text-txt-mute mt-1.5"><span style={{ filter: "none" }}>🔥</span> days in a row</div></Card>
      <Card><CardHead>DONE TODAY</CardHead><Big n={stats.todayN} /><div className="text-[11.5px] text-txt-mute mt-1.5">target {DAILY_TARGET} · {todayPct}%</div></Card>
      <Card><CardHead>THIS WEEK</CardHead><Big n={stats.weekN} /><div className="text-[11.5px] text-txt-mute mt-1.5">last 7 days</div></Card>
      <Card className="md:col-span-2">
        <CardHead>MISSION PROGRESS</CardHead>
        <div className="flex flex-col gap-2.5">
          {MISSIONS.map((m) => {
            const ms = stats.mission[m.id] || { d: 0, t: 0 };
            const pct = ms.t ? (ms.d / ms.t) * 100 : 0;
            return (
              <button key={m.id} onClick={() => { setMission(m.id); document.getElementById("mission-band")?.scrollIntoView({ behavior: "smooth", block: "start" }); }} className="grid grid-cols-[128px_1fr_52px] items-center gap-2.5 text-left group">
                <span className="text-[11.5px] whitespace-nowrap overflow-hidden text-ellipsis" style={{ color: m.accent }}><span className="kanji">{m.icon}</span> {m.name}</span>
                <div className="h-[9px] rounded-lg bg-[rgba(236,227,207,.08)] overflow-hidden"><div className="h-full rounded-lg transition-[width] duration-[900ms]" style={{ width: `${pct}%`, background: m.accent, boxShadow: `0 0 10px ${m.accent}` }} /></div>
                <span className="font-mono text-[11px] text-txt-mute text-right">{ms.d}/{ms.t}</span>
              </button>
            );
          })}
        </div>
      </Card>
      <Card className="md:col-span-4"><CardHead>ACTIVITY — last 18 weeks</CardHead><Heatmap /></Card>
      <Card className="md:col-span-4"><CardHead>ACHIEVEMENTS <span className="text-txt-mute normal-case">{unlocked} / {ACH.length}</span></CardHead><Badges /></Card>
    </section>
  );
}
