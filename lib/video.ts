import type { FlatItem, Progress } from "./types";

export function isYouTube(u: string): boolean {
  return /(?:youtube\.com|youtu\.be)/i.test(u);
}
export function buildVideoHref(url: string, secs?: number | null): string {
  if (!url) return "";
  if (secs && secs > 0 && isYouTube(url) && !/[?&]t=/.test(url)) {
    return url + (url.indexOf("?") >= 0 ? "&" : "?") + "t=" + Math.round(secs) + "s";
  }
  return url;
}
export function effUrl(item: FlatItem, p: Progress): string {
  const pe = p[item.id];
  return (pe && pe.url) || (item.urls && item.urls.primary) || (item.section && item.section.baseUrl) || "";
}
export function effStart(item: FlatItem, p: Progress): number | null {
  const s = p[item.id]?.startSeconds;
  if (s != null) return s;
  return item.startSeconds != null ? item.startSeconds : null;
}
export function fmtTime(s: number): string {
  s = Math.max(0, Math.round(s));
  const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), x = s % 60;
  const pad = (n: number) => (n < 10 ? "0" : "") + n;
  return h > 0 ? `${h}:${pad(m)}:${pad(x)}` : `${m}:${pad(x)}`;
}
export function parseTime(str: string): number | null {
  str = (str || "").trim();
  if (!str) return null;
  if (/^\d+$/.test(str)) return +str;
  if (!/^\d{1,2}(:\d{1,2}){1,2}$/.test(str)) return null;
  const p = str.split(":").map(Number);
  if (p.some(isNaN)) return null;
  if (p.length === 2) return p[0] * 60 + p[1];
  if (p.length === 3) return p[0] * 3600 + p[1] * 60 + p[2];
  return null;
}
