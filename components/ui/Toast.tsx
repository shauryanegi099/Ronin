"use client";
import { useEffect, useRef, useState } from "react";
import { bus } from "@/lib/bus";

export default function Toast() {
  const [msg, setMsg] = useState("");
  const [show, setShow] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>();
  useEffect(() => {
    const off = bus.on("toast", (m) => {
      setMsg(String(m)); setShow(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setShow(false), 1700);
    });
    return () => { off(); clearTimeout(timer.current); };
  }, []);
  return (
    <div
      className={`fixed left-1/2 bottom-8 z-[130] -translate-x-1/2 pl-3 pr-5 py-3 rounded-lg font-body text-sm font-bold text-[#f4eee2] pointer-events-none transition-transform duration-[450ms] max-w-[90vw] flex items-center gap-3 ${show ? "translate-y-0" : "translate-y-[140px]"}`}
      style={{ background: "#26221b", boxShadow: "0 16px 40px -22px rgba(40,34,26,.6)" }}
      aria-live="polite"
    >
      <span className="w-1.5 h-5 rounded-sm bg-shu flex-none" />
      {msg}
    </div>
  );
}
