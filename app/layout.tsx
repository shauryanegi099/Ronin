import type { Metadata } from "next";
import { Shippori_Mincho, Zen_Kaku_Gothic_New } from "next/font/google";
import "./globals.css";

const mincho = Shippori_Mincho({ subsets: ["latin"], weight: ["500", "700", "800"], variable: "--font-display", display: "swap" });
const gothic = Zen_Kaku_Gothic_New({ subsets: ["latin"], weight: ["400", "500", "700"], variable: "--font-body", display: "swap" });

export const metadata: Metadata = {
  title: "武者修行 — Mission Control",
  description: "A wandering scholar's summer — DSA, Backend, DBMS, Math III, LazyBull & beyond. Ink on paper.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${mincho.variable} ${gothic.variable}`}>
      <body>{children}</body>
    </html>
  );
}
