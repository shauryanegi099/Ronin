"use client";
import React, { createContext, useContext, useState, useEffect, useMemo, useRef, useCallback } from "react";
import type { Progress, Meta, Status, ItemProgress } from "./types";
import { FLAT_ITEMS, TOTAL, SCHEDULE, MISSIONS, missionById, trackById, defaultTrackId } from "./assemble";
import { computeStats, type Stats } from "./stats";
import { ACH, unlockedSet } from "./achievements";
import { buildRanks, rankOf, type Rank } from "./ranks";
import { loadProgress, loadMeta, defaultMeta, save, PK, MK, parseImport } from "./storage";
import { bus } from "./bus";
import { today, prettyDate } from "./dates";

export type DiffFilter = "all" | "E" | "M" | "H";
export type StatusFilter = "all" | "todo" | "doing" | "done" | "revise" | "favorite";
export interface Filters { search: string; diff: DiffFilter; status: StatusFilter; }

interface Store {
  hydrated: boolean;
  progress: Progress;
  meta: Meta;
  stats: Stats;
  ranks: Rank[];
  activeMissionId: string;
  activeTrackId: string;
  filters: Filters;
  thisWeekOpen: boolean;
  rankUp: string | null;
  justUnlocked: string[];
  ip: (id: string) => ItemProgress;
  isGroupOpen: (id: string) => boolean;
  isSectionCollapsed: (id: string) => boolean;
  setMission: (id: string) => void;
  setTrack: (id: string) => void;
  setFilter: (p: Partial<Filters>) => void;
  setThisWeek: (open: boolean) => void;
  clearRankUp: () => void;
  toggleDone: (id: string) => Status;
  cycleStatus: (id: string) => Status;
  setStatus: (id: string, status: Status) => void;
  toggleRevise: (id: string) => void;
  toggleFav: (id: string) => void;
  setUrl: (id: string, url: string) => void;
  setStart: (id: string, secs: number | null) => void;
  toggleSubtask: (id: string, subId: string) => void;
  setOpenGroup: (id: string, open: boolean) => void;
  setCollapsedSection: (id: string, collapsed: boolean) => void;
  expandAll: () => void;
  collapseAll: () => void;
  setTarget: (date: string) => void;
  exportData: () => void;
  importData: (file: File) => void;
  reset: () => void;
}

const Ctx = createContext<Store | null>(null);
export const useStore = (): Store => {
  const v = useContext(Ctx);
  if (!v) throw new Error("useStore must be used within StoreProvider");
  return v;
};

const RANKS = buildRanks(TOTAL);

function keep(rec: ItemProgress): boolean {
  return !!((rec.status && rec.status !== "todo") || rec.revise || rec.favorite || rec.notes || rec.url || rec.startSeconds != null);
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [hydrated, setHydrated] = useState(false);
  const [progress, setProgress] = useState<Progress>({});
  const [meta, setMeta] = useState<Meta>(() => defaultMeta());
  const [activeMissionId, setActiveMissionId] = useState("algo");
  const [activeTrackId, setActiveTrackId] = useState("algo-practice");
  const [filters, setFilters] = useState<Filters>({ search: "", diff: "all", status: "all" });
  const [thisWeekOpen, setThisWeekOpen] = useState(false);
  const [rankUp, setRankUp] = useState<string | null>(null);
  const [justUnlocked, setJustUnlocked] = useState<string[]>([]);

  const progressRef = useRef(progress); progressRef.current = progress;
  const metaRef = useRef(meta); metaRef.current = meta;

  // hydrate from localStorage (client only) — avoids SSR mismatch
  useEffect(() => {
    const p = loadProgress();
    const m = loadMeta();
    setProgress(p);
    setMeta(m);
    const mid = m.ui.activeMission || "algo";
    setActiveMissionId(mid);
    setActiveTrackId(defaultTrackId(missionById(mid), m.ui.trackByMission));
    setHydrated(true);
  }, []);

  // persist
  useEffect(() => { if (hydrated) save(PK, progress); }, [progress, hydrated]);
  useEffect(() => { if (hydrated) save(MK, meta); }, [meta, hydrated]);

  const stats = useMemo(() => computeStats(progress, meta.targetDate), [progress, meta.targetDate]);

  // rank-up + achievement detection (refs avoid feedback loops)
  const baselined = useRef(false);
  const lastRank = useRef(0);
  const lastUnlocked = useRef<Set<string>>(new Set());
  useEffect(() => {
    if (!hydrated) return;
    const ri = rankOf(stats.done, RANKS);
    const u = unlockedSet(stats);
    if (!baselined.current) { baselined.current = true; lastRank.current = ri; lastUnlocked.current = u; return; }
    if (ri > lastRank.current) { setRankUp(RANKS[ri].name); bus.emit("bigConfetti"); }
    lastRank.current = ri;
    const fresh: string[] = [];
    u.forEach((id) => { if (!lastUnlocked.current.has(id)) fresh.push(id); });
    if (fresh.length) {
      fresh.forEach((id) => { const a = ACH.find((x) => x.id === id); if (a) bus.emit("toast", `${a.icon}  ACHIEVEMENT — ${a.name}`); });
      setJustUnlocked(fresh);
      window.setTimeout(() => setJustUnlocked([]), 900);
    }
    lastUnlocked.current = u;
  }, [stats, hydrated]);

  const mutate = useCallback((id: string, fn: (rec: ItemProgress) => void) => {
    setProgress((prev) => {
      const cur: ItemProgress = { ...(prev[id] || {}) };
      fn(cur);
      const next = { ...prev };
      if (keep(cur)) next[id] = cur; else delete next[id];
      return next;
    });
  }, []);

  const ip = useCallback((id: string) => progressRef.current[id] || {}, []);

  const toggleDone = useCallback((id: string): Status => {
    const cur = progressRef.current[id] || {};
    const next: Status = cur.status === "done" ? "todo" : "done";
    mutate(id, (r) => { if (next === "done") { r.status = "done"; r.doneDate = today(); } else { r.status = "todo"; delete r.doneDate; } });
    if (next === "done") { const ph = ["NICE.", "+1", "CLEAN.", "LOCKED IN.", "ONE DOWN.", "KEEP GOING.", "DONE.", "MOMENTUM."]; bus.emit("toast", ph[Math.floor(Math.random() * ph.length)]); }
    return next;
  }, [mutate]);

  const cycleStatus = useCallback((id: string): Status => {
    const cur = progressRef.current[id] || {};
    const order: Status = cur.status === "todo" || !cur.status ? "doing" : cur.status === "doing" ? "done" : "todo";
    mutate(id, (r) => { if (order === "done") { r.status = "done"; r.doneDate = today(); } else if (order === "doing") { r.status = "doing"; delete r.doneDate; } else { r.status = "todo"; delete r.doneDate; } });
    return order;
  }, [mutate]);

  const setStatus = useCallback((id: string, status: Status) => {
    mutate(id, (r) => { if (status === "done") { r.status = "done"; r.doneDate = today(); } else { r.status = status; delete r.doneDate; } });
  }, [mutate]);

  const toggleRevise = useCallback((id: string) => mutate(id, (r) => { r.revise = !r.revise; }), [mutate]);
  const toggleFav = useCallback((id: string) => mutate(id, (r) => { r.favorite = !r.favorite; }), [mutate]);
  const setUrl = useCallback((id: string, url: string) => mutate(id, (r) => { if (url) r.url = url; else delete r.url; }), [mutate]);
  const setStart = useCallback((id: string, secs: number | null) => mutate(id, (r) => { if (secs != null) r.startSeconds = secs; else delete r.startSeconds; }), [mutate]);
  const toggleSubtask = useCallback((id: string, subId: string) => mutate(subId, (r) => { r.status = r.status === "done" ? "todo" : "done"; }), [mutate]);

  const setMission = useCallback((id: string) => {
    setActiveMissionId(id);
    const tid = defaultTrackId(missionById(id), metaRef.current.ui.trackByMission);
    setActiveTrackId(tid);
    setMeta((m) => ({ ...m, ui: { ...m.ui, activeMission: id } }));
  }, []);
  const setTrack = useCallback((id: string) => {
    setActiveTrackId(id);
    setMeta((m) => ({ ...m, ui: { ...m.ui, trackByMission: { ...m.ui.trackByMission, [metaRef.current.ui.activeMission || "algo"]: id } } }));
  }, []);

  const setFilter = useCallback((p: Partial<Filters>) => setFilters((f) => ({ ...f, ...p })), []);
  const setThisWeek = useCallback((open: boolean) => setThisWeekOpen(open), []);
  const clearRankUp = useCallback(() => setRankUp(null), []);

  const isGroupOpen = useCallback((id: string) => { const v = metaRef.current.ui.openGroups?.[id]; return v === undefined ? true : v; }, []);
  const isSectionCollapsed = useCallback((id: string) => !!metaRef.current.ui.collapsedSections?.[id], []);
  const setOpenGroup = useCallback((id: string, open: boolean) => setMeta((m) => ({ ...m, ui: { ...m.ui, openGroups: { ...m.ui.openGroups, [id]: open } } })), []);
  const setCollapsedSection = useCallback((id: string, c: boolean) => setMeta((m) => ({ ...m, ui: { ...m.ui, collapsedSections: { ...m.ui.collapsedSections, [id]: c } } })), []);

  const expandAll = useCallback(() => {
    const m = missionById(metaRef.current.ui.activeMission || activeMissionId);
    const tr = trackById(m, activeTrackId);
    setMeta((mt) => {
      const og = { ...mt.ui.openGroups }; const cs = { ...mt.ui.collapsedSections };
      tr.sections.forEach((s) => { if (s.group) og[s.group.id] = true; cs[s.id] = false; });
      return { ...mt, ui: { ...mt.ui, openGroups: og, collapsedSections: cs } };
    });
  }, [activeMissionId, activeTrackId]);
  const collapseAll = useCallback(() => {
    const m = missionById(metaRef.current.ui.activeMission || activeMissionId);
    const tr = trackById(m, activeTrackId);
    setMeta((mt) => {
      const og = { ...mt.ui.openGroups };
      tr.sections.forEach((s) => { if (s.group) og[s.group.id] = false; });
      return { ...mt, ui: { ...mt.ui, openGroups: og } };
    });
  }, [activeMissionId, activeTrackId]);

  const setTarget = useCallback((date: string) => { if (date) { setMeta((m) => ({ ...m, targetDate: date })); bus.emit("toast", "🎯 deadline set to " + prettyDate(date)); } }, []);

  const exportData = useCallback(() => {
    const payload = { app: "mission-control", version: 2, exported: new Date().toISOString(), progress: progressRef.current, meta: { targetDate: metaRef.current.targetDate } };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob); const a = document.createElement("a");
    a.href = url; a.download = "mission-control-progress-" + today() + ".json";
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    bus.emit("toast", "⬇ progress exported");
  }, []);

  const importData = useCallback((file: File) => {
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const { progress: prog, targetDate } = parseImport(String(ev.target?.result || ""));
        setProgress(prog);
        if (targetDate) setMeta((m) => ({ ...m, targetDate }));
        baselined.current = false;
        bus.emit("toast", "⬆ progress imported");
      } catch { bus.emit("toast", "⚠ invalid file"); }
    };
    reader.readAsText(file);
  }, []);

  const reset = useCallback(() => {
    if (typeof window !== "undefined" && !window.confirm("Wipe ALL progress across every mission? Export first to keep a backup.")) return;
    setProgress({});
    setMeta((m) => ({ ...m, rankIdx: 0, unlocked: [] }));
    lastRank.current = 0; lastUnlocked.current = new Set();
    bus.emit("toast", "progress reset");
  }, []);

  const value: Store = {
    hydrated, progress, meta, stats, ranks: RANKS,
    activeMissionId, activeTrackId, filters, thisWeekOpen, rankUp, justUnlocked,
    ip, isGroupOpen, isSectionCollapsed,
    setMission, setTrack, setFilter, setThisWeek, clearRankUp,
    toggleDone, cycleStatus, setStatus, toggleRevise, toggleFav, setUrl, setStart, toggleSubtask,
    setOpenGroup, setCollapsedSection, expandAll, collapseAll,
    setTarget, exportData, importData, reset,
  };
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
