"use client";

import { useEffect, useRef, useState } from "react";

type Point = { x: number; y: number };

const NODES: Record<string, { label: string; x: number; y: number; word?: string }> = {
  root: { label: "root", x: 340, y: 40 },
  a: { label: "a", x: 220, y: 112 },
  b: { label: "b", x: 500, y: 112 },
  ap: { label: "p", x: 220, y: 184 },
  ba: { label: "a", x: 500, y: 184 },
  app: { label: "p", x: 220, y: 256, word: "app" },
  bat: { label: "t", x: 500, y: 256, word: "bat" },
  appl: { label: "l", x: 145, y: 328 },
  apply: { label: "y", x: 300, y: 328, word: "apply" },
  apple: { label: "e", x: 145, y: 396, word: "apple" },
};

const EDGES: Array<[string, string]> = [
  ["root", "a"],
  ["root", "b"],
  ["a", "ap"],
  ["ap", "app"],
  ["app", "appl"],
  ["appl", "apple"],
  ["app", "apply"],
  ["b", "ba"],
  ["ba", "bat"],
];

const JAVA_LINES = [
  "public void insert(String word) {",
  "    TrieNode curr = root;",
  "    for (char ch : word.toCharArray()) {",
  "        int i = ch - 'a';",
  "        if (curr.children[i] == null)",
  "            curr.children[i] = new TrieNode();",
  "        curr = curr.children[i];",
  "    }",
  "    curr.isEnd = true;",
  "}",
  "// search:     Node n = find(w); return n != null && n.isEnd;",
  "// startsWith: return find(prefix) != null;",
];

type TraceStep = {
  call: string;
  returnVal: string;
  tone: "emerald" | "blue" | "amber";
  description: string;
  activeLine: number;
  visibleNodes: string[];
  endNodes: string[];
  highlightPath: string[];
  cursorNode: string;
};

const STEPS: TraceStep[] = [
  {
    call: "new Trie()",
    returnVal: "null",
    tone: "blue",
    description:
      "Constructor creates an empty root TrieNode holding 26 null slots ('a'–'z') and isEnd = false.",
    activeLine: 2,
    visibleNodes: ["root"],
    endNodes: [],
    highlightPath: ["root"],
    cursorNode: "root",
  },
  {
    call: 'trie.insert("apple")',
    returnVal: "null",
    tone: "emerald",
    description:
      "Creates 5 nodes down the chain root → a → p → p → l → e and sets node 'e'.isEnd = true.",
    activeLine: 9,
    visibleNodes: ["root", "a", "ap", "app", "appl", "apple"],
    endNodes: ["apple"],
    highlightPath: ["root", "a", "ap", "app", "appl", "apple"],
    cursorNode: "apple",
  },
  {
    call: 'trie.search("apple")',
    returnVal: "true",
    tone: "emerald",
    description:
      "find(\"apple\") walks root → a → p → p → l → e in 5 steps. Node 'e' exists AND 'e'.isEnd is true → returns true!",
    activeLine: 11,
    visibleNodes: ["root", "a", "ap", "app", "appl", "apple"],
    endNodes: ["apple"],
    highlightPath: ["root", "a", "ap", "app", "appl", "apple"],
    cursorNode: "apple",
  },
  {
    call: 'trie.search("app")',
    returnVal: "false",
    tone: "amber",
    description:
      "find(\"app\") walks a → p → p and lands on the second 'p', but 'p'.isEnd is STILL false! Exact search returns false.",
    activeLine: 11,
    visibleNodes: ["root", "a", "ap", "app", "appl", "apple"],
    endNodes: ["apple"],
    highlightPath: ["root", "a", "ap", "app"],
    cursorNode: "app",
  },
  {
    call: 'trie.startsWith("app")',
    returnVal: "true",
    tone: "blue",
    description:
      "find(\"app\") reaches the second 'p' (non-null). Because startsWith only checks prefix existence and ignores isEnd, it returns true!",
    activeLine: 12,
    visibleNodes: ["root", "a", "ap", "app", "appl", "apple"],
    endNodes: ["apple"],
    highlightPath: ["root", "a", "ap", "app"],
    cursorNode: "app",
  },
  {
    call: 'trie.insert("app")',
    returnVal: "null",
    tone: "emerald",
    description:
      "Reuses existing nodes a → p → p (allocating 0 new nodes!) and flips the second 'p'.isEnd = true.",
    activeLine: 9,
    visibleNodes: ["root", "a", "ap", "app", "appl", "apple"],
    endNodes: ["apple", "app"],
    highlightPath: ["root", "a", "ap", "app"],
    cursorNode: "app",
  },
  {
    call: 'trie.search("app")',
    returnVal: "true",
    tone: "emerald",
    description:
      "Exact same walk a → p → p now finds 'p'.isEnd == true → returns true! All LeetCode #208 sample assertions pass.",
    activeLine: 11,
    visibleNodes: ["root", "a", "ap", "app", "appl", "apple"],
    endNodes: ["apple", "app"],
    highlightPath: ["root", "a", "ap", "app"],
    cursorNode: "app",
  },
  {
    call: 'insert("apply") & insert("bat")',
    returnVal: "null",
    tone: "emerald",
    description:
      "Extra test: \"apply\" forks 'y' right off \"app\", while \"bat\" starts a separate 'b' → 'a' → 't' branch from root.",
    activeLine: 6,
    visibleNodes: ["root", "a", "ap", "app", "appl", "apple", "apply", "b", "ba", "bat"],
    endNodes: ["apple", "app", "apply", "bat"],
    highlightPath: ["root", "a", "ap", "app", "apply"],
    cursorNode: "apply",
  },
];

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

export default function ImplementTrieVisualizer() {
  const [step, setStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [stepDelayMs, setStepDelayMs] = useState(1850);

  const current = STEPS[step];
  const [cursorPos, setCursorPos] = useState<Point>(() => ({
    x: NODES[STEPS[0].cursorNode].x,
    y: NODES[STEPS[0].cursorNode].y,
  }));
  const liveCursorRef = useRef<Point>({
    x: NODES[STEPS[0].cursorNode].x,
    y: NODES[STEPS[0].cursorNode].y,
  });

  const isFinished = step >= STEPS.length - 1;
  const activePlaying = isPlaying && !isFinished;

  useEffect(() => {
    const from = { ...liveCursorRef.current };
    const toNode = NODES[current.cursorNode];
    const to = { x: toNode.x, y: toNode.y };
    const duration = 560;
    const startTime = performance.now();
    let rafId = 0;

    function tick(now: number) {
      const elapsed = now - startTime;
      const rawT = Math.min(1, elapsed / duration);
      const t = easeInOutCubic(rawT);
      const next = {
        x: from.x + (to.x - from.x) * t,
        y: from.y + (to.y - from.y) * t,
      };
      liveCursorRef.current = next;
      setCursorPos(next);
      if (rawT < 1) {
        rafId = requestAnimationFrame(tick);
      }
    }

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [current.cursorNode]);

  useEffect(() => {
    if (!activePlaying) return;
    const timer = setTimeout(() => {
      setStep((prev) => Math.min(prev + 1, STEPS.length - 1));
    }, stepDelayMs);
    return () => clearTimeout(timer);
  }, [activePlaying, step, stepDelayMs]);

  function handlePlayPause() {
    if (isFinished) {
      setStep(0);
      setIsPlaying(true);
    } else {
      setIsPlaying((prev) => !prev);
    }
  }

  function cycleSpeed() {
    setStepDelayMs((prev) => (prev === 2400 ? 1850 : prev === 1850 ? 1100 : 2400));
  }

  const speedLabel = stepDelayMs === 2400 ? "0.75x" : stepDelayMs === 1850 ? "1x" : "1.6x";

  return (
    <div className="my-8 rounded-xl border border-(--border) bg-(--bg-2) p-5 md:p-6">
      {/* Header + Controls */}
      <div className="flex flex-col gap-3 border-b border-(--border) pb-4 md:flex-row md:items-center md:justify-between">
        <div>
          <div className="text-[10px] font-mono uppercase tracking-[0.12em] text-(--text-3)">
            LeetCode #208 Trace • Step {step + 1} / {STEPS.length}
          </div>
          <div className="mt-1 font-mono text-[15px] font-semibold text-(--text)">
            {current.call} <span className="text-(--text-3)">→</span>{" "}
            <span
              className={
                current.tone === "emerald"
                  ? "text-emerald-600"
                  : current.tone === "amber"
                    ? "text-amber-600"
                    : "text-blue-600"
              }
            >
              {current.returnVal}
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setStep(0);
            }}
            disabled={step === 0}
            className="rounded-lg border border-(--border) bg-(--bg) px-2.5 py-1.5 text-[11px] font-mono text-(--text-2) hover:border-(--border-strong) hover:text-(--text) disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
          >
            Reset
          </button>
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setStep((s) => Math.max(0, s - 1));
            }}
            disabled={step === 0}
            className="rounded-lg border border-(--border) bg-(--bg) px-2.5 py-1.5 text-[11px] font-mono text-(--text-2) hover:border-(--border-strong) hover:text-(--text) disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
          >
            ← Prev
          </button>
          <button
            type="button"
            onClick={handlePlayPause}
            className="rounded-lg bg-(--text) px-3.5 py-1.5 text-[11px] font-mono font-medium text-(--bg) hover:opacity-90 cursor-pointer"
          >
            {isFinished ? "Replay ↻" : activePlaying ? "Pause ❚❚" : "Play ▶"}
          </button>
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setStep((s) => Math.min(STEPS.length - 1, s + 1));
            }}
            disabled={isFinished}
            className="rounded-lg border border-(--border) bg-(--bg) px-2.5 py-1.5 text-[11px] font-mono text-(--text-2) hover:border-(--border-strong) hover:text-(--text) disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
          >
            Next →
          </button>
          <button
            type="button"
            onClick={cycleSpeed}
            className="rounded-lg border border-(--border) bg-(--bg) px-2.5 py-1.5 text-[11px] font-mono text-(--text-3) hover:text-(--text) cursor-pointer"
          >
            {speedLabel}
          </button>
        </div>
      </div>

      {/* Main Split: Animated Trie + Java Code Trace */}
      <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="lg:col-span-7 rounded-xl border border-(--border) bg-[#fafafa] p-3">
          <svg
            viewBox="0 0 640 436"
            className="w-full h-auto"
            role="img"
            aria-label="Animated LeetCode 208 Implement Trie trace"
          >
            {EDGES.map(([fromId, toId]) => {
              if (!current.visibleNodes.includes(fromId) || !current.visibleNodes.includes(toId)) {
                return null;
              }
              const a = NODES[fromId];
              const b = NODES[toId];
              const inPath =
                current.highlightPath.includes(fromId) && current.highlightPath.includes(toId);
              return (
                <line
                  key={`${fromId}-${toId}`}
                  x1={a.x}
                  y1={a.y}
                  x2={b.x}
                  y2={b.y}
                  stroke={inPath ? (current.tone === "amber" ? "#d97706" : "#2563eb") : "#d4d4d8"}
                  strokeWidth={inPath ? 3 : 2}
                />
              );
            })}

            {/* Gliding Focus Ring */}
            <circle
              cx={cursorPos.x}
              cy={cursorPos.y}
              r="26"
              fill="none"
              stroke={current.tone === "amber" ? "#d97706" : "#2563eb"}
              strokeWidth="2.5"
              strokeDasharray="5 3"
            />

            {current.visibleNodes.map((id) => {
              const n = NODES[id];
              const isEnd = current.endNodes.includes(id);
              const inPath = current.highlightPath.includes(id);
              const isCursor = current.cursorNode === id;

              let fill = "#ffffff";
              let stroke = "#18181b";
              let textColor = "#18181b";

              if (isEnd) {
                fill = "#ecfdf5";
                stroke = "#10b981";
                textColor = "#065f46";
              } else if (inPath && id !== "root") {
                fill = "#eff6ff";
                stroke = current.tone === "amber" ? "#d97706" : "#2563eb";
                textColor = current.tone === "amber" ? "#92400e" : "#1e40af";
              } else if (id === "root") {
                fill = "#18181b";
                stroke = "#18181b";
                textColor = "#ffffff";
              }

              return (
                <g key={id} transform={`translate(${n.x}, ${n.y})`}>
                  {isEnd && <circle r="22" fill="none" stroke="#10b981" strokeWidth="1.75" />}
                  <circle
                    r={id === "root" ? 20 : 17}
                    fill={fill}
                    stroke={stroke}
                    strokeWidth={isCursor ? 3 : 2}
                  />
                  <text
                    textAnchor="middle"
                    dominantBaseline="central"
                    fontFamily="ui-monospace, Menlo, monospace"
                    fontSize={id === "root" ? "11" : "15"}
                    fontWeight="700"
                    fill={textColor}
                  >
                    {n.label}
                  </text>
                  {isEnd && n.word && (
                    <text
                      x={id === "app" ? -38 : 0}
                      y={id === "app" ? 4 : 33}
                      textAnchor="middle"
                      fontFamily="ui-monospace, Menlo, monospace"
                      fontSize="11"
                      fontWeight="700"
                      fill="#047857"
                    >
                      &quot;{n.word}&quot;
                    </text>
                  )}
                </g>
              );
            })}
          </svg>
        </div>

        {/* Highlighted Java Code + Expected Array Output */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-4 rounded-xl border border-(--border) bg-(--bg) p-4">
          <div>
            <div className="text-[10px] font-mono uppercase tracking-[0.1em] text-(--text-3)">
              Java Implementation Trace
            </div>
            <div className="mt-2 overflow-x-auto rounded-lg bg-[#111111] p-2.5 font-mono text-[10.5px] leading-[1.65]">
              {JAVA_LINES.map((line, i) => {
                const lineNum = i + 1;
                const isCurr = lineNum === current.activeLine;
                return (
                  <div
                    key={lineNum}
                    className={`whitespace-pre rounded px-1.5 ${
                      isCurr ? "bg-[#c2d94c]/20 text-[#e6edf3] font-semibold" : "text-[#8b949e]"
                    }`}
                  >
                    {line}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="border-t border-(--border) pt-3">
            <div className="text-[10px] font-mono uppercase tracking-[0.1em] text-(--text-3)">
              Operation Log
            </div>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {STEPS.slice(0, step + 1).map((s, idx) => (
                <span
                  key={s.call}
                  className={`rounded border px-2 py-0.5 font-mono text-[10px] ${
                    idx === step
                      ? "border-(--text) bg-(--bg-2) font-bold text-(--text)"
                      : "border-(--border) bg-(--bg) text-(--text-3)"
                  }`}
                >
                  {s.returnVal}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Narration + Clickable Dots */}
      <div className="mt-4 space-y-3 rounded-lg border border-(--border) bg-(--bg) px-4 py-3">
        <p className="text-[13px] leading-[1.65] text-(--text-2)">{current.description}</p>
        <div className="flex flex-wrap items-center gap-1.5">
          {STEPS.map((s, idx) => (
            <button
              key={s.call}
              type="button"
              onClick={() => {
                setIsPlaying(false);
                setStep(idx);
              }}
              aria-label={`Jump to step ${idx + 1}: ${s.call}`}
              className={`h-2 rounded-full transition-all cursor-pointer ${
                idx === step ? "w-6 bg-(--text)" : idx < step ? "w-2.5 bg-(--text-3)" : "w-2 bg-(--border-strong)"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
