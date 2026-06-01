import { FLAT_ITEMS, SCHEDULE } from "./assemble";
import { parseISO, dstr, dayDiff, today } from "./dates";
import type { FlatItem } from "./types";

// The whole syllabus, packed into FULL days (finish-first), continuous — no rest days.
// Content finishes as early as it can; the rest of the window stays open for future courses.
export const PLAN_START = SCHEDULE.summerStart; // "2026-06-01"
export const PLAN_WEEKS = SCHEDULE.weeks;       // 10
export const PLAN_DAYS = PLAN_WEEKS * 7;        // 70-day window
export const DAILY_TARGET_MIN = 330;            // aim a full day at ~5.5–6h of focused work

export interface PlanDay { day: number; week: number; date: string; items: FlatItem[]; }

// ---------- effort model (minutes) ----------
const VIDEO_DEFAULT: Record<string, number> = {
  MIT: 48, "3B1B": 20, Karpathy: 110, StatQuest: 18, CS50: 35, CS109: 50,
  Stanford: 50, Neso: 12, freeCodeCamp: 16, Docs: 20, "Prisma docs": 22, Build: 25,
};

// real per-chapter durations: gap to the next timestamp inside the same video
function buildDurations(): Record<string, number> {
  const groups: Record<string, { id: string; s: number }[]> = {};
  for (const it of FLAT_ITEMS) {
    if (it.type !== "video" || typeof it.startSeconds !== "number") continue;
    const url = (it.urls && it.urls.primary) || (it.section && it.section.baseUrl) || "";
    if (!url) continue;
    (groups[url] = groups[url] || []).push({ id: it.id, s: it.startSeconds });
  }
  const dur: Record<string, number> = {};
  for (const url in groups) {
    const arr = groups[url].sort((a, b) => a.s - b.s);
    for (let i = 0; i < arr.length; i++) dur[arr[i].id] = i < arr.length - 1 ? Math.max(60, arr[i + 1].s - arr[i].s) : 600;
  }
  return dur;
}
const DUR = buildDurations();

export function effortMin(it: FlatItem): number {
  if (typeof it.durationMin === "number") return it.durationMin; // explicit realistic estimate wins
  if (it.type === "problem") return it.difficulty === "H" ? 55 : it.difficulty === "M" ? 38 : 22;
  if (it.type === "lab") return 70;
  if (it.type === "milestone") return 80 + ((it.subtasks && it.subtasks.length) || 0) * 15;
  const d = DUR[it.id];
  if (d) return Math.min(95, Math.max(5, Math.round(d / 60)));
  return VIDEO_DEFAULT[it.source || ""] || 22;
}

// target minutes for one sitting of a discipline — items pack into sittings this size so a
// discipline always lands as a meaningful block on a day (never a 4-minute sliver)
const SESSION: Record<string, number> = { algo: 110, math: 80, backend: 45, dbms: 50, lazybull: 80, beyond: 45 };

function effWeek(it: FlatItem): number | null {
  const w = it.targetWeek;
  return typeof w === "number" && w >= 1 && w <= PLAN_WEEKS ? w : null;
}

interface Sit { items: FlatItem[]; min: number; week: number; }

// for one curriculum week: chunk each discipline into sittings, then interleave them proportionally
function weekSittings(items: FlatItem[], week: number): Sit[] {
  const byM: Record<string, FlatItem[]> = {};
  const order: string[] = [];
  for (const it of items) { const m = it.mission.id; if (!byM[m]) { byM[m] = []; order.push(m); } byM[m].push(it); }
  const tagged: { items: FlatItem[]; min: number; pos: number; mi: number }[] = [];
  order.forEach((m, mi) => {
    const arr = byM[m];
    const total = arr.reduce((a, it) => a + effortMin(it), 0);
    const nSit = Math.max(1, Math.round(total / (SESSION[m] || 60)));
    const tgt = total / nSit;
    const packs: FlatItem[][] = Array.from({ length: nSit }, () => []);
    let bi = 0, acc = 0;
    for (const it of arr) { packs[bi].push(it); acc += effortMin(it); if (acc >= tgt && bi < nSit - 1) { bi++; acc = 0; } }
    packs.forEach((pi, k) => { if (pi.length) tagged.push({ items: pi, min: pi.reduce((a, it) => a + effortMin(it), 0), pos: (k + 0.5) / nSit, mi }); });
  });
  tagged.sort((a, b) => a.pos - b.pos || a.mi - b.mi);
  return tagged.map((t) => ({ items: t.items, min: t.min, week }));
}

function build(): PlanDay[] {
  const buckets: FlatItem[][] = Array.from({ length: PLAN_WEEKS + 1 }, () => []);
  const orphans: FlatItem[] = [];
  for (const it of FLAT_ITEMS) { const w = effWeek(it); if (w) buckets[w].push(it); else orphans.push(it); }
  orphans.forEach((it, i) => buckets[(i % PLAN_WEEKS) + 1].push(it));

  // one continuous, curriculum-ordered stream of sittings
  const stream: Sit[] = [];
  for (let w = 1; w <= PLAN_WEEKS; w++) stream.push(...weekSittings(buckets[w], w));

  // pack densely into full days; whatever runs out, runs out — the tail stays open
  const start = parseISO(PLAN_START);
  const days: PlanDay[] = [];
  const push = (items: FlatItem[], week: number) => {
    const day = days.length + 1;
    const dt = new Date(start); dt.setDate(start.getDate() + day - 1);
    days.push({ day, week, date: dstr(dt), items });
  };
  let cur: FlatItem[] = [], curMin = 0, curWeek = 1;
  for (const s of stream) {
    cur.push(...s.items); curMin += s.min; curWeek = Math.max(curWeek, s.week);
    if (curMin >= DAILY_TARGET_MIN) { push(cur, curWeek); cur = []; curMin = 0; }
  }
  if (cur.length) push(cur, curWeek);
  while (days.length < PLAN_DAYS) push([], 0); // open days for future courses
  return days;
}

export const PLAN: PlanDay[] = build();
export const PLAN_BY_DAY: Record<number, PlanDay> = {};
PLAN.forEach((d) => (PLAN_BY_DAY[d.day] = d));
export const ITEM_DAY: Record<string, number> = {};
PLAN.forEach((d) => d.items.forEach((it) => (ITEM_DAY[it.id] = d.day)));

export function dayMinutes(d: PlanDay): number { return d.items.reduce((a, it) => a + effortMin(it), 0); }
export const LAST_CONTENT_DAY = PLAN.reduce((mx, d) => (d.items.length ? d.day : mx), 0);
export const FREE_DAYS = PLAN_DAYS - LAST_CONTENT_DAY;

// today's index in the march, clamped to [1, 70]
export function currentDayNum(): number {
  return Math.max(1, Math.min(PLAN_DAYS, dayDiff(today(), PLAN_START) + 1));
}
