"use client";

import { useEffect, useRef } from "react";

// A thin tangerine line under the header that fills as the page is scrolled.
const ScrollProgress = () => {
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = bar.current;
    if (!el) return;
    let frame = 0;

    const update = () => {
      frame = 0;
      const header = document.querySelector("header");
      el.style.top = `${header ? Math.round(header.getBoundingClientRect().bottom) : 0}px`;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      el.style.transform = `scaleX(${p})`;
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      ref={bar}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 z-30 h-[3px] w-full origin-left bg-accent"
      style={{ transform: "scaleX(0)" }}
    />
  );
};

export default ScrollProgress;
