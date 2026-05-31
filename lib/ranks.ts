export const RANK_NAMES = [
  "Brute Forcer", "Looper", "Pointer Wrangler", "Stack Ranger", "Recursion Adept",
  "Graph Walker", "Tree Whisperer", "DP Alchemist", "Segment Sorcerer", "Heap Overlord", "ASCENDED",
];
const RANK_FRAC = [0, 0.03, 0.08, 0.16, 0.25, 0.37, 0.5, 0.64, 0.78, 0.92, 1.0];

export interface Rank { name: string; min: number; }

export function buildRanks(total: number): Rank[] {
  return RANK_NAMES.map((name, i) => ({
    name,
    min: i === RANK_NAMES.length - 1 ? total : Math.round(RANK_FRAC[i] * total),
  }));
}
export function rankOf(done: number, ranks: Rank[]): number {
  let idx = 0;
  for (let i = 0; i < ranks.length; i++) if (done >= ranks[i].min) idx = i;
  return idx;
}

// original Algorithms-only ladder (for the Algorithms mission card)
const ALGO_RANKS: Rank[] = [
  { min: 0, name: "Brute Forcer" }, { min: 8, name: "Looper" }, { min: 22, name: "Pointer Wrangler" },
  { min: 41, name: "Stack Ranger" }, { min: 65, name: "Recursion Adept" }, { min: 95, name: "Graph Walker" },
  { min: 130, name: "Tree Whisperer" }, { min: 165, name: "DP Alchemist" }, { min: 200, name: "Segment Sorcerer" },
  { min: 235, name: "Heap Overlord" }, { min: 255, name: "ASCENDED" },
];
export function algoRankName(done: number): string {
  let n = ALGO_RANKS[0].name;
  ALGO_RANKS.forEach((r) => { if (done >= r.min) n = r.name; });
  return n;
}
