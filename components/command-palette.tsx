"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";

type Command = {
  id: string;
  group: "Go to" | "Links" | "Page";
  label: string;
  hint: string;
  keywords?: string;
  run: () => void;
};

const goTo = (selector: string) => () => {
  document.querySelector(selector)?.scrollIntoView();
};

const openUrl = (url: string) => () => {
  window.open(url, "_blank", "noopener,noreferrer");
};

const download = (url: string) => () => {
  const a = document.createElement("a");
  a.href = url;
  a.download = "";
  document.body.appendChild(a);
  a.click();
  a.remove();
};

const COMMANDS: Command[] = [
  { id: "top", group: "Go to", label: "Top", hint: "Home", keywords: "hero start home", run: () => window.scrollTo({ top: 0 }) },
  { id: "experience", group: "Go to", label: "Experience", hint: "Where I've worked", keywords: "work jobs co-op urbn nuuly phoenixteam", run: goTo("#experience") },
  { id: "projects", group: "Go to", label: "Projects", hint: "Things I've built", keywords: "portfolio brodie nomiyo coopcompass", run: goTo("#projects") },
  { id: "skills", group: "Go to", label: "About & Skills", hint: "Who I am, education, tools", keywords: "about education drexel gpa stack languages", run: goTo("#skills") },
  { id: "reading", group: "Go to", label: "Reading", hint: "What I'm reading", keywords: "books", run: goTo("#reading") },
  { id: "practice", group: "Go to", label: "Practice", hint: "LeetCode", keywords: "leetcode neetcode algorithms", run: goTo("#leetcode") },
  { id: "contact", group: "Go to", label: "Contact", hint: "Send me a message", keywords: "email message hire reach", run: goTo("#contact") },
  { id: "snow", group: "Page", label: "Toggle snow", hint: "Holiday snow on or off", keywords: "christmas winter animation", run: () => window.dispatchEvent(new Event("toggle-snow")) },
  { id: "cv", group: "Links", label: "Download CV", hint: "PDF", keywords: "resume cv pdf", run: download("/docs/BulatGareevResumeDec_26/BulatGareevResume.pdf") },
  { id: "github", group: "Links", label: "GitHub", hint: "github.com/gareev-bulat", keywords: "code repos", run: openUrl("https://github.com/gareev-bulat") },
  { id: "linkedin", group: "Links", label: "LinkedIn", hint: "Connect with me", keywords: "network", run: openUrl("https://www.linkedin.com/in/bulat-gareev-295a95338/") },
  { id: "brodie", group: "Links", label: "Brodie Dance repository", hint: "IvyHacks 2026, 2nd place", keywords: "hackathon dance ai coach", run: openUrl("https://github.com/zxpeng2007/ivyhacks-brodie-dance") },
];

const CommandPalette = () => {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const [isMac, setIsMac] = useState(true);
  const [hintHost, setHintHost] = useState<Element | null>(null);
  const input = useRef<HTMLInputElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return COMMANDS;
    return COMMANDS.filter((c) => `${c.label} ${c.hint} ${c.keywords ?? ""}`.toLowerCase().includes(q));
  }, [query]);

  const close = () => setOpen(false);

  const run = (c: Command | undefined) => {
    if (!c) return;
    close();
    // Let the dialog unmount (and the page unlock) before scrolling or opening.
    window.setTimeout(c.run, 0);
  };

  useEffect(() => {
    setIsMac(/Mac|iPhone|iPad/.test(navigator.platform));
    // The hint sits under the hero buttons, without touching the hero markup.
    setHintHost(document.querySelector("#top .btn")?.parentElement ?? null);
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (!open) return;
    lastFocus.current = document.activeElement as HTMLElement | null;
    setQuery("");
    setActive(0);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    input.current?.focus();
    return () => {
      document.body.style.overflow = prev;
      lastFocus.current?.focus?.();
    };
  }, [open]);

  useEffect(() => setActive(0), [query]);

  const onInputKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => (results.length ? (a + 1) % results.length : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => (results.length ? (a - 1 + results.length) % results.length : 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      run(results[active]);
    } else if (e.key === "Escape") {
      e.preventDefault();
      close();
    }
  };

  const key = isMac ? "⌘" : "Ctrl";

  return (
    <>
      {hintHost &&
        createPortal(
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="mt-1 hidden basis-full text-left font-mono text-xs text-mute transition hover:text-accent sm:block"
          >
            Press <kbd className="rounded border border-edge px-1.5 py-0.5 text-[11px] text-paper">{key} K</kbd> to jump around
          </button>,
          hintHost
        )}
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open command palette"
        className="fixed bottom-6 right-6 z-40 hidden items-center gap-2 rounded-full border border-edge bg-ink/90 px-4 py-2 font-mono text-xs text-mute backdrop-blur transition hover:border-accent hover:text-accent sm:flex"
      >
        Jump to
        <kbd className="rounded border border-edge px-1.5 py-0.5 text-[11px] text-paper">{key} K</kbd>
      </button>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center bg-ink-deep/70 px-4 pt-[14vh] backdrop-blur-sm"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) close();
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
            className="w-full max-w-[560px] overflow-hidden rounded-[20px] border border-line bg-surface text-paper shadow-soft"
          >
            <input
              ref={input}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={onInputKey}
              placeholder="Jump to a section or link…"
              role="combobox"
              aria-expanded="true"
              aria-controls="palette-list"
              aria-activedescendant={results[active] ? `palette-${results[active].id}` : undefined}
              className="w-full border-b border-line bg-transparent px-5 py-4 font-mono text-sm text-paper outline-none placeholder:text-mute"
            />

            <ul id="palette-list" role="listbox" className="max-h-[50vh] overflow-y-auto p-2">
              {results.length === 0 && <li className="px-4 py-6 text-center text-sm text-mute">Nothing matches “{query}”</li>}
              {results.map((c, i) => (
                <li
                  key={c.id}
                  id={`palette-${c.id}`}
                  role="option"
                  aria-selected={i === active}
                  onMouseMove={() => setActive(i)}
                  onClick={() => run(c)}
                  className={`flex cursor-pointer items-center justify-between rounded-xl px-4 py-3 ${
                    i === active ? "bg-ink-deep text-accent" : ""
                  }`}
                >
                  <span className="font-display text-[17px] font-medium">{c.label}</span>
                  <span className="label text-mute">
                    {c.group === "Links" ? "↗ " : ""}
                    {c.hint}
                  </span>
                </li>
              ))}
            </ul>

            <div className="label flex justify-between border-t border-line px-5 py-3 text-[11px] text-mute">
              <span>↑ ↓ to move · Enter to open</span>
              <span>Esc to close</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default CommandPalette;
