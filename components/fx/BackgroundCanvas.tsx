"use client";
import { useEffect, useRef } from "react";

export default function BackgroundCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const c = ref.current!;
    const ctx = c.getContext("2d")!;
    let raf = 0;
    type Bird = { x: number; y: number; s: number; a: number; vx: number; phase: number };
    type Petal = { x: number; y: number; s: number; a: number; vy: number; vx: number; rot: number; vr: number };
    let birds: Bird[] = [];
    let petals: Petal[] = [];

    const init = () => {
      c.width = innerWidth; c.height = innerHeight;
      const nb = Math.min(11, Math.floor(innerWidth / 150));
      birds = Array.from({ length: nb }, () => ({ x: Math.random() * c.width, y: Math.random() * c.height * 0.6, s: 7 + Math.random() * 12, a: 0.1 + Math.random() * 0.22, vx: 0.12 + Math.random() * 0.28, phase: Math.random() * 6 }));
      const np = Math.min(9, Math.floor(innerWidth / 200));
      petals = Array.from({ length: np }, () => ({ x: Math.random() * c.width, y: Math.random() * c.height, s: 4 + Math.random() * 4, a: 0.25 + Math.random() * 0.35, vy: 0.25 + Math.random() * 0.5, vx: -0.3 + Math.random() * 0.2, rot: Math.random() * 6, vr: (Math.random() - 0.5) * 0.05 }));
    };
    const bird = (x: number, y: number, s: number, a: number) => {
      ctx.strokeStyle = `rgba(236,227,207,${a})`;
      ctx.lineWidth = Math.max(1, s * 0.1);
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(x - s, y);
      ctx.quadraticCurveTo(x - s * 0.4, y - s * 0.66, x, y - s * 0.06);
      ctx.quadraticCurveTo(x + s * 0.4, y - s * 0.66, x + s, y);
      ctx.stroke();
    };
    const tick = (t: number) => {
      ctx.clearRect(0, 0, c.width, c.height);
      for (const b of birds) {
        b.x += b.vx; b.phase += 0.01;
        if (b.x - b.s > c.width) { b.x = -b.s * 2; b.y = Math.random() * c.height * 0.6; }
        bird(b.x, b.y + Math.sin(b.phase + t * 0.0004) * 6, b.s, b.a);
      }
      for (const p of petals) {
        p.y += p.vy; p.x += p.vx + Math.sin(p.y * 0.02) * 0.3; p.rot += p.vr;
        if (p.y - p.s > c.height) { p.y = -p.s * 2; p.x = Math.random() * c.width; }
        if (p.x < -10) p.x = c.width + 10;
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot);
        ctx.fillStyle = `rgba(201,138,126,${p.a})`;
        ctx.beginPath(); ctx.ellipse(0, 0, p.s, p.s * 0.55, 0, 0, 7); ctx.fill();
        ctx.restore();
      }
      raf = requestAnimationFrame(tick);
    };
    init(); raf = requestAnimationFrame(tick);
    const onR = () => init(); addEventListener("resize", onR);
    return () => { cancelAnimationFrame(raf); removeEventListener("resize", onR); };
  }, []);
  return <canvas ref={ref} aria-hidden className="fixed inset-0 z-0 pointer-events-none" />;
}
