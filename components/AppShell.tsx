"use client";
import { useEffect, useState } from "react";
import { StoreProvider, useStore } from "@/lib/store";
import BackgroundCanvas from "./fx/BackgroundCanvas";
import ConfettiCanvas from "./fx/ConfettiCanvas";
import Toast from "./ui/Toast";
import RankModal from "./ui/RankModal";
import MusashiIntro from "./MusashiIntro";
import Deck from "./Deck";
import Agenda from "./Agenda";
import MissionGrid from "./MissionGrid";
import StatsDashboard from "./StatsDashboard";
import MissionBand from "./MissionBand";
import Controls from "./Controls";
import ThisWeek from "./ThisWeek";
import Roadmap from "./Roadmap";

function Boot() {
  return (
    <main className="min-h-screen grid place-items-center">
      <div className="text-center">
        <svg viewBox="0 0 64 64" className="w-16 h-16 mx-auto animate-pulse2" aria-hidden>
          <path d="M50 18 A24 24 0 1 0 54 34" fill="none" stroke="#b1402f" strokeWidth="5" strokeLinecap="round" />
        </svg>
        <h1 className="font-display font-extrabold text-3xl ink-title mt-4 tracking-wide">Mission Control</h1>
        <p className="kanji text-shu text-sm tracking-[0.4em] mt-2">武者修行</p>
      </div>
    </main>
  );
}

function Inner() {
  const { hydrated } = useStore();
  const [intro, setIntro] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const seen = sessionStorage.getItem("mc-intro");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!seen && !reduce) setIntro(true);
  }, []);

  if (!hydrated) return <Boot />;

  return (
    <>
      <BackgroundCanvas />
      <div className="fx-edge" aria-hidden />
      <div className="fx-grain" aria-hidden />
      <ConfettiCanvas />
      <main className="relative z-[2] max-w-[1280px] mx-auto px-[22px] pt-[34px] pb-[90px]">
        <Deck />
        <Agenda />
        <MissionGrid />
        <StatsDashboard />
        <MissionBand />
        <Controls />
        <ThisWeek />
        <div className="mt-3.5"><Roadmap /></div>
        <footer className="mt-14 pt-6 border-t border-stroke text-center text-txt-mute text-[13px] leading-relaxed">
          <p className="kanji text-shu text-base mb-2">天下無双</p>
          <p>Progress lives in this browser (<code className="font-body text-ai bg-ai/[.08] px-1.5 rounded">localStorage</code>) — use <strong className="text-txt-dim">⬇ Export</strong> to back it up. Old DSA progress migrates automatically.</p>
          <p className="mt-2 max-w-[70ch] mx-auto">Release valve, in order: drop Karpathy → drop DBMS depth → trim DSA count. <em>Never cut Math-III or exam-critical topics.</em></p>
          <button onClick={() => setIntro(true)} className="mt-4 font-body text-[11px] tracking-[2px] uppercase text-txt-mute hover:text-shu transition border border-stroke hover:border-shu/50 rounded-full px-4 py-1.5">再 · replay intro</button>
        </footer>
      </main>
      <Toast />
      <RankModal />
      {intro && <MusashiIntro onDone={() => { sessionStorage.setItem("mc-intro", "1"); setIntro(false); }} />}
    </>
  );
}

export default function AppShell() {
  return (
    <StoreProvider>
      <Inner />
    </StoreProvider>
  );
}
