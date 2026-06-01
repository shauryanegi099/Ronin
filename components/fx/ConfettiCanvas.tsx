"use client";
import { useEffect, useRef } from "react";
import { bus, type ConfettiPayload } from "@/lib/bus";

type P = { x: number; y: number; vx: number; vy: number; g: number; life: number; dl: number; size: number; rot: number; vr: number; kind: number };
// kind: 0 ink droplet · 1 vermilion droplet · 2 sakura petal

export default function ConfettiCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current!;
    const ctx = c.getContext("2d")!;
    let parts: P[] = [];
    let raf = 0;
    const size = () => { c.width = innerWidth; c.height = innerHeight; };
    size(); addEventListener("resize", size);
    const reduce = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
    const tick = () => {
      ctx.clearRect(0, 0, c.width, c.height);
      for (let i = parts.length - 1; i >= 0; i--) {
        const p = parts[i];
        p.vy += p.g; p.x += p.vx; p.y += p.vy; p.vx *= 0.99; p.rot += p.vr; p.life -= p.dl;
        if (p.life <= 0 || p.y > c.height + 40) { parts.splice(i, 1); continue; }
        ctx.save(); ctx.globalAlpha = Math.max(p.life, 0); ctx.translate(p.x, p.y); ctx.rotate(p.rot);
        if (p.kind === 2) { ctx.fillStyle = "#cb8a7e"; ctx.beginPath(); ctx.ellipse(0, 0, p.size, p.size * 0.5, 0, 0, 7); ctx.fill(); }
        else { ctx.fillStyle = p.kind === 1 ? "#d0654c" : "#d8cdb4"; ctx.beginPath(); ctx.arc(0, 0, p.size * 0.55, 0, 7); ctx.fill(); }
        ctx.restore();
      }
      if (parts.length) raf = requestAnimationFrame(tick); else { raf = 0; ctx.clearRect(0, 0, c.width, c.height); }
    };
    const add = (x: number, y: number, n: number, power: number, kinds: number[]) => {
      for (let i = 0; i < n; i++) {
        const ang = Math.random() * Math.PI * 2, sp = Math.random() * power + 1.5;
        parts.push({ x, y, vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp - 2.5, g: 0.16 + Math.random() * 0.12, life: 1, dl: 0.012 + Math.random() * 0.02, size: 2.5 + Math.random() * 4.5, rot: Math.random() * 6, vr: (Math.random() - 0.5) * 0.4, kind: kinds[(Math.random() * kinds.length) | 0] });
      }
      if (!raf) raf = requestAnimationFrame(tick);
    };
    // small ink-splash + a petal or two on a solve
    const off1 = bus.on("confetti", (p) => { if (reduce()) return; const { x, y } = p as ConfettiPayload; add(x, y, 20, 6, [0, 0, 0, 1, 2]); });
    // a shower of petals + ink on rank-up
    const off2 = bus.on("bigConfetti", () => { if (reduce()) return; add(innerWidth / 2, innerHeight * 0.32, 130, 12, [0, 1, 2, 2, 2]); });
    return () => { cancelAnimationFrame(raf); removeEventListener("resize", size); off1(); off2(); };
  }, []);
  return <canvas ref={ref} aria-hidden className="fixed inset-0 z-[90] pointer-events-none" />;
}
