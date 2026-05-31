export function dstr(d: Date): string {
  const z = new Date(d.getTime() - d.getTimezoneOffset() * 60000);
  return z.toISOString().slice(0, 10);
}
export function today(): string {
  return dstr(new Date());
}
export function parseISO(s: string): Date {
  const p = s.split("-").map(Number);
  return new Date(p[0], p[1] - 1, p[2]);
}
export function prettyDate(s: string): string {
  return parseISO(s).toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" });
}
export function weekdayName(s: string): string {
  return parseISO(s).toLocaleDateString(undefined, { weekday: "long" });
}
export function dayDiff(a: string, b: string): number {
  return Math.round((parseISO(a).getTime() - parseISO(b).getTime()) / 86400000);
}
export function currentWeek(summerStart: string, weeks: number): number {
  const d = dayDiff(today(), summerStart);
  return Math.max(1, Math.min(weeks, Math.floor(d / 7) + 1));
}
