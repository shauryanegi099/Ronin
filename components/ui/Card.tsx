import React from "react";

export function Card({ className = "", children, style }: { className?: string; children: React.ReactNode; style?: React.CSSProperties }) {
  return (
    <div className={`rounded-[18px] border border-stroke bg-[rgba(244,238,226,.62)] backdrop-blur-md p-[18px] shadow-panel relative overflow-hidden ${className}`} style={style}>
      {children}
    </div>
  );
}

export function CardHead({ children }: { children: React.ReactNode }) {
  return <div className="font-mono text-[11px] tracking-[2.5px] text-txt-mute mb-3 flex items-center gap-2">{children}</div>;
}
