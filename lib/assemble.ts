import { ROADMAP } from "@/data/roadmap";
import { MISSION_DATA } from "@/data/missions";
import type { Mission, Track, Section, FlatItem, PhaseGroup } from "./types";

export interface AlgoGroup extends PhaseGroup { sections: Section[]; }

// 墨 sumi-e accent palette — overrides the legacy neon hexes at the source
const MISSION_ACCENTS: Record<string, string> = { algo: "#2f4a6b", backend: "#6e5a78", dbms: "#5f7a5a", math: "#9c7a36", lazybull: "#b1402f", beyond: "#5b6b7a" };
const PHASE_ACCENTS: Record<string, string> = { P1: "#3a352c", P2: "#6e5a78", P3: "#5f7a5a", P4: "#9c7a36", P5: "#b1402f", P6: "#2f4a6b" };
const MISSION_ICONS: Record<string, string> = { algo: "剣", backend: "機", dbms: "蔵", math: "数", lazybull: "牛", beyond: "究" };

function build() {
  const missions: Mission[] = [];
  const algoGroups: AlgoGroup[] = [];

  // ALGORITHMS — practice from ROADMAP
  const practiceSections: Section[] = [];
  for (const ph of ROADMAP.phases) {
    const pa = PHASE_ACCENTS[ph.id] || ph.accent;
    const grp: PhaseGroup = { id: ph.id, name: ph.name, tag: ph.tag, accent: pa, blurb: ph.blurb };
    const groupRec: AlgoGroup = { id: ph.id, name: ph.name, accent: pa, sections: [] };
    for (const tp of ph.topics) {
      const wk = MISSION_DATA.algoWeekMap[tp.id] ?? null;
      const sec: Section = {
        id: "algo-" + tp.id, shortId: tp.id, name: tp.name, note: tp.note, group: grp, targetWeek: wk,
        items: tp.problems.map((p) => ({
          id: "algo-pr-" + p.n, title: p.t, type: "problem" as const, difficulty: p.d,
          source: "LeetCode", urls: { primary: "https://leetcode.com/problems/" + p.s + "/" },
          num: p.n, hint: p.h, premium: p.p, targetWeek: wk,
        })),
      };
      practiceSections.push(sec);
      groupRec.sections.push(sec);
    }
    algoGroups.push(groupRec);
  }
  const learn: Track = { id: "algo-learn", kind: "learn", name: "Learn", sections: MISSION_DATA.algoLearn.sections };
  const practice: Track = { id: "algo-practice", kind: "practice", name: "Practice", sections: practiceSections };
  missions.push({ id: "algo", name: "Algorithms", tagline: "The 255-problem climb", icon: MISSION_ICONS.algo, accent: MISSION_ACCENTS.algo, weekRange: "Wk 1–10", tracks: [learn, practice] });

  for (const m of MISSION_DATA.missions) missions.push({ ...m, accent: MISSION_ACCENTS[m.id] || m.accent, icon: MISSION_ICONS[m.id] || m.icon });

  // flatten + index
  const flat: FlatItem[] = [];
  const byId: Record<string, FlatItem> = {};
  for (const m of missions) {
    for (const tr of m.tracks) {
      for (const sec of tr.sections) {
        for (const it of sec.items) {
          const fi: FlatItem = {
            ...it,
            targetWeek: it.targetWeek != null ? it.targetWeek : (sec.targetWeek ?? null),
            mission: m, track: tr, section: sec, group: sec.group || null,
          };
          flat.push(fi);
          byId[fi.id] = fi;
        }
      }
    }
  }
  return { missions, flat, byId, algoGroups };
}

const built = build();
export const MISSIONS = built.missions;
export const FLAT_ITEMS = built.flat;
export const ITEM_BY_ID = built.byId;
export const ALGO_GROUPS = built.algoGroups;
export const TOTAL = built.flat.length;
export const SCHEDULE = MISSION_DATA.schedule;
export const META_DEFAULTS = MISSION_DATA.meta;

export function missionById(id: string): Mission {
  return MISSIONS.find((m) => m.id === id) || MISSIONS[0];
}
export function trackById(m: Mission, id: string): Track {
  return m.tracks.find((t) => t.id === id) || m.tracks[0];
}
export function defaultTrackId(m: Mission, saved?: Record<string, string>): string {
  if (saved && saved[m.id]) return saved[m.id];
  if (m.id === "algo") return "algo-practice";
  return m.tracks[0].id;
}
