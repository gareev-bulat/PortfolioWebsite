"use client";

import { useEffect, useRef, useState } from "react";

// Easter egg: click the "BG." logo five times in a row and the accent colour
// moves on to the next palette. It resets when the page is reloaded.
const PALETTES = [
  { name: "Tangerine", accent: "249 129 40", burnt: "168 70 8" },
  { name: "Mint", accent: "52 211 153", burnt: "4 120 87" },
  { name: "Sky", accent: "56 189 248", burnt: "3 105 161" },
  { name: "Rose", accent: "251 113 133", burnt: "190 18 60" },
  { name: "Lemon", accent: "250 204 21", burnt: "161 98 7" },
];

const CLICKS = 3;
const WINDOW_MS = 3500;

const AccentCycle = () => {
  const [toast, setToast] = useState<string | null>(null);
  const index = useRef(0);
  const clicks = useRef<number[]>([]);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const logo = (e.target as Element | null)?.closest?.('a[aria-label="Back to top"]');
      if (!logo) return;

      const now = Date.now();
      clicks.current = [...clicks.current.filter((t) => now - t < WINDOW_MS), now];
      if (clicks.current.length < CLICKS) return;

      clicks.current = [];
      index.current = (index.current + 1) % PALETTES.length;
      const next = PALETTES[index.current];
      const root = document.documentElement;
      root.style.setProperty("--accent", next.accent);
      root.style.setProperty("--burnt", next.burnt);

      setToast(`Accent: ${next.name}`);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setToast(null), 1800);
    };

    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("click", onClick);
      window.clearTimeout(timer.current);
    };
  }, []);

  if (!toast) return null;
  return (
    <div
      role="status"
      className="pointer-events-none fixed bottom-6 left-1/2 z-[60] -translate-x-1/2 rounded-full border border-edge bg-surface px-5 py-2.5 font-mono text-xs text-paper shadow-soft"
    >
      {toast} <span className="text-accent">●</span>
    </div>
  );
};

export default AccentCycle;
