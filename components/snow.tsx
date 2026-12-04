"use client";

import { useEffect, useRef, useState } from "react";

// Gentle falling snow for the holiday season (December and January).
// - Off for visitors who prefer reduced motion.
// - Pauses when the tab is hidden, and can be switched off from the Cmd+K palette.
// - Add ?snow=on to the URL to preview it outside the season.
const STORAGE_KEY = "snow";

type Flake = { x: number; y: number; r: number; v: number; phase: number; sway: number; a: number };

const inSeason = () => {
  const m = new Date().getMonth();
  return m === 11 || m === 0;
};

const Snow = () => {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [enabled, setEnabled] = useState(false);

  // Decide whether snow should run.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let saved: string | null = null;
    try {
      saved = window.localStorage.getItem(STORAGE_KEY);
    } catch {
      saved = null;
    }
    const forced = new URLSearchParams(window.location.search).get("snow") === "on";
    setEnabled(forced || (inSeason() && saved !== "off"));

    const toggle = () =>
      setEnabled((on) => {
        const next = !on;
        try {
          window.localStorage.setItem(STORAGE_KEY, next ? "on" : "off");
        } catch {
          /* storage unavailable: the choice just won't be remembered */
        }
        return next;
      });
    window.addEventListener("toggle-snow", toggle);
    return () => window.removeEventListener("toggle-snow", toggle);
  }, []);

  // Draw the snow.
  useEffect(() => {
    const el = canvas.current;
    if (!enabled || !el) return;
    const ctx = el.getContext("2d");
    if (!ctx) return;

    let w = 0;
    let h = 0;
    let flakes: Flake[] = [];
    let frame = 0;
    let last = 0;
    let wind = 0;
    let windTarget = 0;

    const make = (spread: boolean): Flake => ({
      x: Math.random() * w,
      y: spread ? Math.random() * h : -10,
      r: 1 + Math.random() * 2.4,
      v: 0.35 + Math.random() * 0.9,
      phase: Math.random() * Math.PI * 2,
      sway: 0.2 + Math.random() * 0.6,
      a: 0.45 + Math.random() * 0.45,
    });

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = window.innerWidth;
      h = window.innerHeight;
      el.width = Math.round(w * dpr);
      el.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.max(35, Math.min(130, Math.round((w * h) / 16000)));
      flakes = Array.from({ length: count }, () => make(true));
    };

    const tick = (now: number) => {
      const dt = Math.min(2.5, (now - (last || now)) / 16.67);
      last = now;
      wind += (windTarget - wind) * 0.02 * dt;
      ctx.clearRect(0, 0, w, h);
      for (const f of flakes) {
        f.phase += 0.015 * dt;
        f.y += f.v * dt;
        f.x += (Math.sin(f.phase) * f.sway + wind) * dt;
        if (f.y > h + 10 || f.x < -20 || f.x > w + 20) {
          Object.assign(f, make(false));
        }
        ctx.globalAlpha = f.a;
        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();
      }
      frame = requestAnimationFrame(tick);
    };

    const start = () => {
      if (!frame) {
        last = 0;
        frame = requestAnimationFrame(tick);
      }
    };
    const stop = () => {
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
    };
    const onVisibility = () => (document.hidden ? stop() : start());
    // The wind leans gently the way the cursor sits on the page.
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "mouse") windTarget = (e.clientX / window.innerWidth - 0.5) * 0.9;
    };

    resize();
    start();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      stop();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [enabled]);

  if (!enabled) return null;
  return <canvas ref={canvas} aria-hidden="true" className="pointer-events-none fixed inset-0 z-10 h-full w-full" />;
};

export default Snow;
