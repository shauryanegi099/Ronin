import { FLAT_ITEMS } from "./assemble";
import { today, dstr } from "./dates";
import type { Progress } from "./types";

export interface CountTD { d: number; t: number; }
export interface Stats {
  total: number; done: number; doing: number; revise: number; favorite: number;
  eD: number; eT: number; mD: number; mT: number; hD: number; hT: number;
  group: Record<string, CountTD>;
  section: Record<string, CountTD>;
  mission: Record<string, CountTD>;
  track: Record<string, CountTD>;
  groupDoneById: Record<string, boolean>;
  groupsDone: number;
  streak: number; todayN: number; weekN: number; bestDay: number;
  dates: Record<string, number>;
  pace: number;
  beforeDeadline: boolean;
}

export function computeStats(progress: Progress, targetDate?: string): Stats {
  const s: Stats = {
    total: 0, done: 0, doing: 0, revise: 0, favorite: 0,
    eD: 0, eT: 0, mD: 0, mT: 0, hD: 0, hT: 0,
    group: {}, section: {}, mission: {}, track: {},
    groupDoneById: {}, groupsDone: 0,
    streak: 0, todayN: 0, weekN: 0, bestDay: 0, dates: {}, pace: 0, beforeDeadline: true,
  };
  const perDay: Record<string, number> = {};
  const tday = today();
  const wa = new Date(); wa.setDate(wa.getDate() - 6);
  const waS = dstr(wa);
  const ip = (id: string) => progress[id] || {};

  for (const it of FLAT_ITEMS) {
    s.total++;
    const gId = it.group ? it.group.id : null;
    const secId = it.section.id, mId = it.mission.id, tId = it.track.id;
    if (gId) (s.group[gId] = s.group[gId] || { d: 0, t: 0 }).t++;
    (s.section[secId] = s.section[secId] || { d: 0, t: 0 }).t++;
    (s.mission[mId] = s.mission[mId] || { d: 0, t: 0 }).t++;
    (s.track[tId] = s.track[tId] || { d: 0, t: 0 }).t++;
    if (it.difficulty === "E") s.eT++; else if (it.difficulty === "M") s.mT++; else if (it.difficulty === "H") s.hT++;

    const st = ip(it.id);
    if (st.revise) s.revise++;
    if (st.favorite) s.favorite++;
    if (st.status === "doing") s.doing++;
    if (st.status === "done") {
      s.done++;
      if (gId) s.group[gId].d++;
      s.section[secId].d++; s.mission[mId].d++; s.track[tId].d++;
      if (it.difficulty === "E") s.eD++; else if (it.difficulty === "M") s.mD++; else if (it.difficulty === "H") s.hD++;
      if (st.doneDate) {
        perDay[st.doneDate] = (perDay[st.doneDate] || 0) + 1;
        s.dates[st.doneDate] = (s.dates[st.doneDate] || 0) + 1;
        if (st.doneDate === tday) s.todayN++;
        if (st.doneDate >= waS) s.weekN++;
      }
    }
  }
  for (const g in s.group) {
    const x = s.group[g]; const done = x.t > 0 && x.d === x.t;
    s.groupDoneById[g] = done; if (done) s.groupsDone++;
  }
  for (const k in perDay) if (perDay[k] > s.bestDay) s.bestDay = perDay[k];
  const cur = new Date(); if (!perDay[today()]) cur.setDate(cur.getDate() - 1);
  while (perDay[dstr(cur)]) { s.streak++; cur.setDate(cur.getDate() - 1); }
  s.pace = s.weekN / 7;
  s.beforeDeadline = targetDate ? today() <= targetDate : true;
  return s;
}
