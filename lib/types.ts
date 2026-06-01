// ---- core enums ----
export type Difficulty = "E" | "M" | "H";
export type ItemType = "problem" | "video" | "lab" | "milestone";
export type TrackKind = "learn" | "practice" | "build";
export type Status = "todo" | "doing" | "done";

// ---- Roadmap (verified DSA source, legacy shape) ----
export interface RoadmapProblem { n: number; t: string; d: Difficulty; s: string; h?: string; p?: boolean; }
export interface RoadmapTopic { id: string; name: string; note: string; problems: RoadmapProblem[]; }
export interface RoadmapPhase { id: string; name: string; tag: string; accent: string; blurb: string; topics: RoadmapTopic[]; }
export interface Roadmap { title: string; subtitle: string; phases: RoadmapPhase[]; }

// ---- generic mission model ----
export interface PhaseGroup { id: string; name: string; tag?: string; accent: string; blurb?: string; }
export interface Subtask { id: string; title: string; }
export interface ItemUrls { primary?: string; alt?: string; }
export interface Item {
  id: string;
  title: string;
  type: ItemType;
  difficulty?: Difficulty;
  duration?: string;
  source?: string;
  urls?: ItemUrls;
  num?: number;
  hint?: string;
  premium?: boolean;
  targetWeek?: number | null;
  startSeconds?: number;
  durationMin?: number; // realistic watch/work minutes (overrides the type/default estimate)
  subtasks?: Subtask[];
}
export interface Section {
  id: string;
  shortId?: string;
  name: string;
  note?: string;
  targetWeek?: number | null;
  baseUrl?: string;
  group?: PhaseGroup;
  items: Item[];
}
export interface Track { id: string; kind: TrackKind; name: string; sections: Section[]; }
export interface Mission { id: string; name: string; tagline: string; icon: string; accent: string; weekRange: string; tracks: Track[]; }

// ---- schedule ----
export interface ScheduleDay {
  dsa?: { topic: string; count: number };
  math?: string; build?: string; dbms?: string; stretch?: string;
  rest?: boolean; note?: string;
}
export interface WeekMeta { week: number; range: string; title: string; checkpoint: string; hard?: boolean; }
export interface Schedule {
  summerStart: string;
  targetDate: string;
  weeks: number;
  dailyBudget: { dsa: string; math: string; build: string; dbms: string };
  note: string;
  releaseValve: { order: string[]; never: string };
  weekMeta: WeekMeta[];
  days: Record<string, ScheduleDay>;
}
export interface MissionData {
  meta: { appName: string; summerStart: string; targetDate: string; weeks: number };
  algoWeekMap: Record<string, number>;
  schedule: Schedule;
  algoLearn: { sections: Section[] };
  missions: Mission[];
}

// ---- runtime / progress ----
export interface ItemProgress {
  status?: Status;
  doneDate?: string;
  revise?: boolean;
  favorite?: boolean;
  notes?: string;
  url?: string;
  startSeconds?: number;
}
export type Progress = Record<string, ItemProgress>;
export interface Meta {
  rankIdx: number;
  unlocked: string[];
  targetDate: string;
  ui: {
    activeMission?: string;
    trackByMission?: Record<string, string>;
    openGroups?: Record<string, boolean>;
    collapsedSections?: Record<string, boolean>;
  };
}

// ---- assembled (item carries back-refs to its place in the tree) ----
export interface FlatItem extends Item {
  mission: Mission;
  track: Track;
  section: Section;
  group: PhaseGroup | null;
}
