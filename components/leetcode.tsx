"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

type LeetCodeData = {
  total: number;
  easy: number;
  medium: number;
  hard: number;
  recent: { title: string; titleSlug: string; timestamp: string }[];
};

const Ring = ({ easy, medium, hard, total }: { easy: number; medium: number; hard: number; total: number }) => {
  const C = 2 * Math.PI * 68;
  const solved = easy + medium + hard;
  const seg = (n: number) => (solved === 0 ? 0 : (n / solved) * C);

  const easyLen = seg(easy);
  const medLen = seg(medium);
  const hardLen = seg(hard);

  // p goes from 0 to 1 the first time the ring is on screen: the arcs draw in
  // order (easy, medium, hard) and the number counts up with them.
  const ref = useRef<HTMLDivElement>(null);
  const [p, setP] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
      setP(1);
      return;
    }

    let frame = 0;
    const play = () => {
      const t0 = performance.now();
      const duration = 1400;
      const tick = (now: number) => {
        const t = Math.min(1, (now - t0) / duration);
        setP(1 - Math.pow(1 - t, 3)); // ease-out
        if (t < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          io.disconnect();
          play();
        }
      },
      { threshold: 0.4 }
    );
    io.observe(el);

    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  const drawn = C * p;
  const easyDrawn = Math.min(easyLen, drawn);
  const medDrawn = Math.min(medLen, Math.max(0, drawn - easyLen));
  const hardDrawn = Math.min(hardLen, Math.max(0, drawn - easyLen - medLen));

  return (
    <div ref={ref} className="relative w-[160px] h-[160px] shrink-0">
      <svg width="160" height="160" viewBox="0 0 160 160">
        <circle cx="80" cy="80" r="68" fill="none" stroke="rgba(169,179,201,0.2)" strokeWidth="14" />
        <circle
          cx="80" cy="80" r="68" fill="none" stroke="#A9B3C9" strokeWidth="14"
          strokeDasharray={`${easyDrawn} ${C - easyDrawn}`}
          strokeDashoffset={0}
          transform="rotate(-90 80 80)"
        />
        <circle
          cx="80" cy="80" r="68" fill="none" style={{ stroke: "rgb(var(--accent))" }} strokeWidth="14"
          strokeDasharray={`${medDrawn} ${C - medDrawn}`}
          strokeDashoffset={-easyLen}
          transform="rotate(-90 80 80)"
        />
        <circle
          cx="80" cy="80" r="68" fill="none" stroke="#F5F7FA" strokeWidth="14"
          strokeDasharray={`${hardDrawn} ${C - hardDrawn}`}
          strokeDashoffset={-(easyLen + medLen)}
          transform="rotate(-90 80 80)"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-display text-3xl font-medium text-paper">{Math.round(total * p)}</span>
        <span className="text-xs text-mute">solved</span>
      </div>
    </div>
  );
};

// NeetCode has no public API, so these numbers are copied by hand from neetcode.io.
// Update the counts and the date whenever you want the card to catch up.
// solved150: your "x / 150" from the NeetCode 150 page (null hides the progress bar).
const NEETCODE = { easy: 6, medium: 11, hard: 1, solved150: 18 as number | null, updated: "Dec 30, 2026" };
const NEETCODE_TOTAL = NEETCODE.easy + NEETCODE.medium + NEETCODE.hard;

const Legend = ({ easy, medium, hard }: { easy: number; medium: number; hard: number }) => (
  <div className="flex gap-4 font-mono text-sm">
    <span className="flex items-center gap-1.5">
      <i className="w-2.5 h-2.5 rounded-sm bg-mute inline-block" />
      {easy} easy
    </span>
    <span className="flex items-center gap-1.5">
      <i className="w-2.5 h-2.5 rounded-sm bg-accent inline-block" />
      {medium} med
    </span>
    <span className="flex items-center gap-1.5">
      <i className="w-2.5 h-2.5 rounded-sm bg-paper inline-block" />
      {hard} hard
    </span>
  </div>
);

const LeetCode = () => {
  const [data, setData] = useState<LeetCodeData | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    fetch("/api/leetcode")
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then(setData)
      .catch(() => setFailed(true));
  }, []);

  const loading = !data && !failed;
  // If LeetCode is down, the card still shows the NeetCode numbers.
  const easy = NEETCODE.easy + (data?.easy ?? 0);
  const medium = NEETCODE.medium + (data?.medium ?? 0);
  const hard = NEETCODE.hard + (data?.hard ?? 0);
  const total = NEETCODE_TOTAL + (data?.total ?? 0);

  return (
    <section id="leetcode" className="mx-auto max-w-[1440px] px-5 py-20 lg:px-14">
      <div className="label text-accent">05 / Practice</div>
      <h2 className="h-sec mb-10 mt-3">DSA Practice</h2>

      <div className="rounded-[20px] border border-line bg-surface p-8">
        {loading ? (
          <div className="py-10 text-center text-mute">Loading…</div>
        ) : (
          <div className="flex flex-col sm:flex-row items-center gap-10">
            <div className="flex flex-col items-center gap-3">
              <Ring easy={easy} medium={medium} hard={hard} total={total} />
              <Legend easy={easy} medium={medium} hard={hard} />
            </div>

            <div className="flex-1 w-full">
              <div className="label mb-3 text-mute">LeetCode + NeetCode</div>
              <p className="text-sm text-mute">
                {data ? `${data.total} on LeetCode · ` : ""}
                {NEETCODE_TOTAL} on NeetCode
              </p>

              {NEETCODE.solved150 !== null && (
                <div className="mt-5">
                  <div className="mb-2 flex items-center justify-between text-sm">
                    <span className="font-medium">NeetCode 150</span>
                    <span className="font-mono text-mute">{NEETCODE.solved150} / 150</span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-ink-deep">
                    <div
                      className="h-full rounded-full bg-accent"
                      style={{ width: `${(NEETCODE.solved150 / 150) * 100}%` }}
                    />
                  </div>
                </div>
              )}

              {data && (
                <>
                  <div className="label mb-3 mt-6 text-mute">Recently solved on LeetCode</div>
                  <ul className="flex flex-col gap-2">
                    {data.recent.map((p) => (
                      <li key={p.titleSlug}>
                        <Link
                          href={`https://leetcode.com/problems/${p.titleSlug}/`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-between rounded-xl bg-ink-deep px-4 py-2.5 transition-colors hover:text-accent"
                        >
                          <span className="text-sm font-medium">{p.title}</span>
                          <span className="text-xs text-mute">
                            {new Date(Number(p.timestamp) * 1000).toLocaleDateString("en-US", {
                              month: "short",
                              day: "numeric",
                            })}
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </>
              )}
              <p className="mt-4 text-xs text-mute">NeetCode counts updated {NEETCODE.updated}</p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default LeetCode;
