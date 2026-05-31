import type { Progress, Meta, ItemProgress } from "./types";
import { META_DEFAULTS } from "./assemble";

export const PK = "mc-progress-v1";
export const MK = "mc-meta-v1";
export const SK_OLD = "dsa-ascent-v1";
export const MK_OLD = "dsa-ascent-meta-v1";

function ls(): Storage | null {
  return typeof window !== "undefined" ? window.localStorage : null;
}
export function save(key: string, val: unknown): void {
  const s = ls(); if (!s) return;
  try { s.setItem(key, JSON.stringify(val)); } catch { /* ignore */ }
}
function read<T>(key: string): T | null {
  const s = ls(); if (!s) return null;
  try { const v = s.getItem(key); return v ? (JSON.parse(v) as T) : null; } catch { return null; }
}

function mapLegacy(old: Record<string, { done?: boolean; date?: string; review?: boolean }>): Progress {
  const p: Progress = {};
  for (const n of Object.keys(old)) {
    const o = old[n] || {}; const rec: ItemProgress = {};
    if (o.done) { rec.status = "done"; if (o.date) rec.doneDate = o.date; }
    if (o.review) rec.revise = true;
    if (Object.keys(rec).length) p["algo-pr-" + n] = rec;
  }
  return p;
}

export function loadProgress(): Progress {
  const p = read<Progress>(PK);
  if (p) return p;
  const old = read<Record<string, { done?: boolean; date?: string; review?: boolean }>>(SK_OLD);
  const migrated = old ? mapLegacy(old) : {};
  if (Object.keys(migrated).length) save(PK, migrated); // leave legacy key as backup
  return migrated;
}

export function defaultMeta(): Meta {
  return { rankIdx: 0, unlocked: [], targetDate: META_DEFAULTS.targetDate, ui: { openGroups: {}, collapsedSections: {}, trackByMission: {} } };
}

export function loadMeta(): Meta {
  const m = read<Meta>(MK);
  if (m) {
    m.ui = m.ui || {};
    m.ui.openGroups = m.ui.openGroups || {};
    m.ui.collapsedSections = m.ui.collapsedSections || {};
    m.ui.trackByMission = m.ui.trackByMission || {};
    m.targetDate = m.targetDate || META_DEFAULTS.targetDate;
    return m;
  }
  return defaultMeta();
}

function isLegacyShape(obj: Record<string, unknown>): boolean {
  const k = Object.keys(obj);
  return k.length > 0 && k.every((x) => /^\d+$/.test(x));
}

export function parseImport(raw: string): { progress: Progress; targetDate?: string } {
  const data = JSON.parse(raw);
  const prog = data.progress || data;
  if (typeof prog !== "object" || prog === null) throw new Error("bad payload");
  const legacy = data.app === "dsa-ascent" || isLegacyShape(prog);
  const progress = legacy ? mapLegacy(prog) : (prog as Progress);
  return { progress, targetDate: data.meta?.targetDate };
}
