import type { Stats } from "./stats";
import { MISSIONS } from "./assemble";

export interface Ach { id: string; icon: string; name: string; desc: string; test: (s: Stats) => boolean; }

const trackPct = (s: Stats, id: string) => { const t = s.track[id]; return t && t.t ? t.d / t.t : 0; };
const sectionDone = (s: Stats, id: string) => { const x = s.section[id]; return !!(x && x.t > 0 && x.d === x.t); };

export const DAILY_TARGET = 5;

export const ACH: Ach[] = [
  { id: "first", icon: "🩸", name: "First Blood", desc: "Solve your first", test: (s) => s.done >= 1 },
  { id: "f25", icon: "🎯", name: "Quarter Century", desc: "25 done", test: (s) => s.done >= 25 },
  { id: "f100", icon: "💯", name: "Centurion", desc: "100 done", test: (s) => s.done >= 100 },
  { id: "f200", icon: "🏆", name: "Double Century", desc: "200 done", test: (s) => s.done >= 200 },
  { id: "easeall", icon: "🌱", name: "Easy Money", desc: "All Easy cleared", test: (s) => s.eT > 0 && s.eD === s.eT },
  { id: "hard10", icon: "🔥", name: "Hard Mode", desc: "10 Hard solved", test: (s) => s.hD >= 10 },
  { id: "hard30", icon: "☠️", name: "Hard Boiled", desc: "30 Hard solved", test: (s) => s.hD >= 30 },
  { id: "graphs", icon: "🕸️", name: "Graph Lord", desc: "Clear the Graphs phase", test: (s) => !!s.groupDoneById["P3"] },
  { id: "dp", icon: "🧠", name: "DP God", desc: "Clear the DP phase", test: (s) => !!s.groupDoneById["P5"] },
  { id: "s7", icon: "🌟", name: "On Fire", desc: "7-day streak", test: (s) => s.streak >= 7 },
  { id: "s14", icon: "👑", name: "Unstoppable", desc: "14-day streak", test: (s) => s.streak >= 14 },
  { id: "target", icon: "🎖️", name: "Daily Driver", desc: "Hit 5 in a day", test: (s) => s.bestDay >= DAILY_TARGET },
  { id: "polyglot", icon: "🧭", name: "Polyglot", desc: "Progress in every mission", test: (s) => MISSIONS.every((m) => s.mission[m.id] && s.mission[m.id].d >= 1) },
  { id: "backendboss", icon: "🖧", name: "Backend Boss", desc: "Finish Backend Learn", test: (s) => trackPct(s, "be-learn") >= 1 },
  { id: "schemasmith", icon: "🗄️", name: "Schema Smith", desc: "Finish DBMS Practice", test: (s) => trackPct(s, "db-practice") >= 1 },
  { id: "matrixmind", icon: "📐", name: "Matrix Mind", desc: "Finish Math-III Learn", test: (s) => trackPct(s, "ma-learn") >= 1 },
  { id: "shipit", icon: "🚢", name: "Ship It", desc: "First LazyBull milestone", test: (s) => !!(s.section["lb-b-core"] && s.section["lb-b-core"].d >= 1) },
  { id: "backprop", icon: "🤖", name: "Backprop", desc: "Finish Karpathy", test: (s) => sectionDone(s, "by-l-karpathy") },
  { id: "frontrunner", icon: "🏃", name: "Front-Runner", desc: "A course mission >50% before deadline", test: (s) => s.beforeDeadline && ["backend", "dbms", "math", "lazybull", "beyond"].some((id) => { const m = s.mission[id]; return m && m.t > 0 && m.d / m.t > 0.5; }) },
  { id: "all", icon: "🚀", name: "Ascended", desc: "Everything 100%", test: (s) => s.total > 0 && s.done === s.total },
];

export function unlockedSet(s: Stats): Set<string> {
  const set = new Set<string>();
  for (const a of ACH) if (a.test(s)) set.add(a.id);
  return set;
}
