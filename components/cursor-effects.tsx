"use client";

import { useEffect, useRef } from "react";

// Two small cursor effects, for mouse users only (no touch, no "reduce motion"):
// 1. A soft tangerine glow that trails the cursor.
// 2. Buttons (.btn) that lean slightly toward the cursor as it gets close.
const CursorEffects = () => {
  const glow = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const el = glow.current;
    if (!fine || reduced || !el) return;

    const buttons = Array.from(document.querySelectorAll<HTMLElement>(".btn"));
    buttons.forEach((b) => b.classList.add("magnet"));

    const target = { x: -1000, y: -1000 };
    const pos = { x: -1000, y: -1000 };
    let frame = 0;
    let started = false;

    const loop = () => {
      pos.x += (target.x - pos.x) * 0.14;
      pos.y += (target.y - pos.y) * 0.14;
      el.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
      if (Math.abs(target.x - pos.x) > 0.5 || Math.abs(target.y - pos.y) > 0.5) {
        frame = requestAnimationFrame(loop);
      } else {
        frame = 0;
      }
    };

    // Only the closest button within reach leans toward the cursor, so
    // neighbouring buttons never crowd each other.
    const pull = (x: number, y: number) => {
      let best: HTMLElement | null = null;
      let bestDist = 36;
      buttons.forEach((b) => {
        const r = b.getBoundingClientRect();
        const dx = Math.max(r.left - x, 0, x - r.right);
        const dy = Math.max(r.top - y, 0, y - r.bottom);
        const d = Math.hypot(dx, dy);
        if (d < bestDist) {
          bestDist = d;
          best = b;
        }
      });
      buttons.forEach((b) => {
        if (b === best) {
          const r = b.getBoundingClientRect();
          const dx = Math.max(-6, Math.min(6, (x - (r.left + r.width / 2)) * 0.18));
          const dy = Math.max(-5, Math.min(5, (y - (r.top + r.height / 2)) * 0.18));
          b.style.translate = `${dx}px ${dy}px`;
        } else if (b.style.translate) {
          b.style.translate = "";
        }
      });
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      target.x = e.clientX;
      target.y = e.clientY;
      if (!started) {
        // First move: start at the cursor instead of sliding in from off-screen.
        pos.x = target.x;
        pos.y = target.y;
        started = true;
      }
      el.classList.add("on");
      if (!frame) frame = requestAnimationFrame(loop);
      pull(e.clientX, e.clientY);
    };

    const onLeave = () => {
      el.classList.remove("on");
      buttons.forEach((b) => (b.style.translate = ""));
    };

    window.addEventListener("pointermove", onMove);
    document.documentElement.addEventListener("pointerleave", onLeave);

    return () => {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      if (frame) cancelAnimationFrame(frame);
      buttons.forEach((b) => {
        b.classList.remove("magnet");
        b.style.translate = "";
      });
    };
  }, []);

  return <div ref={glow} aria-hidden="true" className="cursor-glow" />;
};

export default CursorEffects;
