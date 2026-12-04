"use client";

import { useEffect } from "react";

// Fades the page's sections up as they scroll into view.
// - Skips the hero and anything already on screen, so nothing flashes on load.
// - Does nothing for visitors who prefer reduced motion, or without IntersectionObserver.
const ScrollReveal = () => {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) return;

    const targets: { el: HTMLElement; index: number }[] = [];

    document.querySelectorAll<HTMLElement>("section:not(#top)").forEach((section) => {
      const first = section.firstElementChild as HTMLElement | null;
      const container =
        section.children.length === 1 && first && first.tagName === "DIV" ? first : section;
      Array.from(container.children).forEach((child, index) => {
        targets.push({ el: child as HTMLElement, index });
      });
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target as HTMLElement;
          el.classList.add("reveal-in");
          observer.unobserve(el);
          // Once it has faded in, drop the helper classes so the element's own
          // hover transitions work normally again.
          window.setTimeout(() => {
            el.classList.remove("reveal", "reveal-in");
            el.style.transitionDelay = "";
          }, 1100);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0 }
    );

    targets.forEach(({ el, index }) => {
      // Only hide what is below the visible area right now.
      if (el.getBoundingClientRect().top < window.innerHeight * 0.92) return;
      el.style.transitionDelay = `${Math.min(index, 3) * 50}ms`;
      el.classList.add("reveal");
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return null;
};

export default ScrollReveal;
