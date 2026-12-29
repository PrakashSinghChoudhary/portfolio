"use client";

import { useEffect, useRef, useState } from "react";

type Point = { x: number; y: number };

// Trie holding "bad", "box", "dad", "mad"
const NODES: Record<string, { label: string; x: number; y: number; word?: string }> = {
  root: { label: "root", x: 340, y: 40 },
  b: { label: "b", x: 165, y: 122 },
  d: { label: "d", x: 340, y: 122 },
  m: { label: "m", x: 515, y: 122 },
  ba: { label: "a", x: 105, y: 214 },
  bo: { label: "o", x: 225, y: 214 },
  da: { label: "a", x: 340, y: 214 },
  ma: { label: "a", x: 515, y: 214 },
  bad: { label: "d", x: 105, y: 310, word: "bad" },
  box: { label: "x", x: 225, y: 310, word: "box" },
  dad: { label: "d", x: 340, y: 310, word: "dad" },
  mad: { label: "d", x: 515, y: 310, word: "mad" },
};

const EDGES: Array<[string, string]> = [
  ["root", "b"],
  ["root", "d"],
  ["root", "m"],
  ["b", "ba"],
  ["b", "bo"],
  ["ba", "bad"],
  ["bo", "box"],
  ["d", "da"],
  ["da", "dad"],
  ["m", "ma"],
  ["ma", "mad"],
];

const JAVA_LINES = [
  "boolean dfs(String w, int idx, Node node) {",
  "    if (idx == w.length()) return node.isEnd;",
  "    char ch = w.charAt(idx);",
  "    if (ch == '.') {",
  "        for (Node c : node.children)",
  "            if (c != null && dfs(w, idx+1, c)) return true;",
  "        return false;",
  "    }",
  "    Node next = node.children[ch - 'a'];",
  "    return next != null && dfs(w, idx+1, next);",
  "}",
];

type TraceStep = {
  call: string;
  returnVal: string;
  tone: "emerald" | "blue" | "amber" | "red";
  description: string;
  activeLine: number;
  visibleNodes: string[];
  endNodes: string[];
  highlightPath: string[];
  failedNodes?: string[];
  cursorNode: string;
  callStack: string[];
};

const ALL_NODES = ["root", "b", "d", "m", "ba", "bo", "da", "ma", "bad", "box", "dad", "mad"];
const ALL_ENDS = ["bad", "box", "dad", "mad"];

const STEPS: TraceStep[] = [
  {
    call: 'addWord("bad"), "dad", "mad", "box"',
    returnVal: "Trie built",
    tone: "blue",
    description:
      "We insert \"bad\", \"dad\", \"mad\", and \"box\". Notice node 'b' splits into two branches: b→a→d and b→o→x.",
    activeLine: 1,
    visibleNodes: ALL_NODES,
    endNodes: ALL_ENDS,
    highlightPath: ["root"],
    cursorNode: "root",
    callStack: ["WordDictionary ready (4 words)"],
  },
  {
    call: 'search("pad")',
    returnVal: "false",
    tone: "red",
    description:
      "Exact character 'p' checks root.children['p' - 'a'], which is null! Fails immediately in 1 step and returns false.",
    activeLine: 10,
    visibleNodes: ALL_NODES,
    endNodes: ALL_ENDS,
    highlightPath: ["root"],
    cursorNode: "root",
    callStack: ['dfs("pad", idx=0, root) → false'],
  },
  {
    call: 'search("bad")',
    returnVal: "true",
    tone: "emerald",
    description:
      "Exact lookup walks root → b → a → d cleanly without branching, reaches idx == 3 with isEnd == true → returns true!",
    activeLine: 2,
    visibleNodes: ALL_NODES,
    endNodes: ALL_ENDS,
    highlightPath: ["root", "b", "ba", "bad"],
    cursorNode: "bad",
    callStack: ['dfs("bad", 0)', 'dfs("bad", 1, b)', 'dfs("bad", 2, a)', 'dfs("bad", 3, d) → true'],
  },
  {
    call: 'search(".ad")',
    returnVal: "true",
    tone: "emerald",
    description:
      "Index 0 is '.': DFS tries the first non-null child of root ('b'), then follows exact 'a' → 'd' (isEnd=true) → returns true!",
    activeLine: 6,
    visibleNodes: ALL_NODES,
    endNodes: ALL_ENDS,
    highlightPath: ["root", "b", "ba", "bad"],
    cursorNode: "bad",
    callStack: ['dfs(".ad", 0, root) [try b]', 'dfs(".ad", 1, b)', 'dfs(".ad", 2, a)', 'dfs(".ad", 3, d) → true'],
  },
  {
    call: 'search("b..")',
    returnVal: "true",
    tone: "emerald",
    description:
      "Matches 'b', then '.' picks 'a', then second '.' picks 'd' (isEnd=true) → returns true! Both wildcards succeed on the first match.",
    activeLine: 6,
    visibleNodes: ALL_NODES,
    endNodes: ALL_ENDS,
    highlightPath: ["root", "b", "ba", "bad"],
    cursorNode: "bad",
    callStack: ['dfs("b..", 0)', 'dfs("b..", 1, b) [.]', 'dfs("b..", 2, a) [.]', 'dfs("b..", 3, d) → true'],
  },
  {
    call: 'search("b.x") — Wildcard Tries "a" First (Dead End!)',
    returnVal: "backtracks",
    tone: "amber",
    description:
      "Now watch real backtracking! At 'b', wildcard '.' tries child 'a' first, looks for 'x' under 'a' → null! Branch 'a' fails and backtracks to 'b'.",
    activeLine: 6,
    visibleNodes: ALL_NODES,
    endNodes: ALL_ENDS,
    highlightPath: ["root", "b", "ba"],
    failedNodes: ["ba"],
    cursorNode: "ba",
    callStack: ['dfs("b.x", 0, root)', 'dfs("b.x", 1, b) [loop children]', 'dfs("b.x", 2, a) [x=null ✕]'],
  },
  {
    call: 'search("b.x") — Switches to "o" → Finds "box"!',
    returnVal: "true",
    tone: "emerald",
    description:
      "Back in 'b's loop, DFS moves to the next non-null child 'o', matches exact 'x' (isEnd=true) → returns true!",
    activeLine: 2,
    visibleNodes: ALL_NODES,
    endNodes: ALL_ENDS,
    highlightPath: ["root", "b", "bo", "box"],
    failedNodes: ["ba"],
    cursorNode: "box",
    callStack: ['dfs("b.x", 1, b) [try o]', 'dfs("b.x", 2, o)', 'dfs("b.x", 3, x) → true ✓'],
  },
];

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

export default function WordDictionaryVisualizer() {
  const [step, setStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [stepDelayMs, setStepDelayMs] = useState(2000);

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
    setStepDelayMs((prev) => (prev === 2500 ? 2000 : prev === 2000 ? 1150 : 2500));
  }

  const speedLabel = stepDelayMs === 2500 ? "0.75x" : stepDelayMs === 2000 ? "1x" : "1.6x";

  return (
    <div className="my-8 rounded-xl border border-(--border) bg-(--bg-2) p-5 md:p-6">
      {/* Header + Controls */}
      <div className="flex flex-col gap-3 border-b border-(--border) pb-4 md:flex-row md:items-center md:justify-between">
        <div>
          <div className="text-[10px] font-mono uppercase tracking-[0.12em] text-(--text-3)">
            LeetCode #211 Wildcard DFS Trace • Step {step + 1} / {STEPS.length}
          </div>
          <div className="mt-1 font-mono text-[14px] font-semibold text-(--text)">
            {current.call} <span className="text-(--text-3)">→</span>{" "}
            <span
              className={
                current.tone === "emerald"
                  ? "text-emerald-600"
                  : current.tone === "red"
                    ? "text-red-600"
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

      {/* Main Split View */}
      <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="lg:col-span-7 rounded-xl border border-(--border) bg-[#fafafa] p-3">
          <svg viewBox="0 0 640 364" className="w-full h-auto" role="img" aria-label="Animated WordDictionary Trie DFS">
            {EDGES.map(([fromId, toId]) => {
              const a = NODES[fromId];
              const b = NODES[toId];
              const inPath =
                current.highlightPath.includes(fromId) && current.highlightPath.includes(toId);
              const isDeadEdge = current.failedNodes?.includes(toId);
              return (
                <line
                  key={`${fromId}-${toId}`}
                  x1={a.x}
                  y1={a.y}
                  x2={b.x}
                  y2={b.y}
                  stroke={
                    isDeadEdge
                      ? "#ef4444"
                      : inPath
                        ? current.tone === "emerald"
                          ? "#10b981"
                          : "#2563eb"
                        : "#d4d4d8"
                  }
                  strokeWidth={inPath || isDeadEdge ? 3 : 2}
                  strokeDasharray={isDeadEdge ? "5 4" : undefined}
                />
              );
            })}

            {/* Gliding Focus Ring */}
            <circle
              cx={cursorPos.x}
              cy={cursorPos.y}
              r="26"
              fill="none"
              stroke={
                current.tone === "red"
                  ? "#dc2626"
                  : current.tone === "amber"
                    ? "#d97706"
                    : current.tone === "emerald"
                      ? "#10b981"
                      : "#2563eb"
              }
              strokeWidth="2.5"
              strokeDasharray="5 3"
            />

            {current.visibleNodes.map((id) => {
              const n = NODES[id];
              const isEnd = current.endNodes.includes(id);
              const isFailed = current.failedNodes?.includes(id);
              const inPath = current.highlightPath.includes(id);
              const isCursor = current.cursorNode === id;

              let fill = "#ffffff";
              let stroke = "#18181b";
              let textColor = "#18181b";

              if (isFailed) {
                fill = "#fef2f2";
                stroke = "#ef4444";
                textColor = "#991b1b";
              } else if (isEnd) {
                fill = "#ecfdf5";
                stroke = "#10b981";
                textColor = "#065f46";
              } else if (inPath && id !== "root") {
                fill = "#eff6ff";
                stroke = "#2563eb";
                textColor = "#1e40af";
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
                      y="33"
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

        {/* Code + Live Call Stack */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-4 rounded-xl border border-(--border) bg-(--bg) p-4">
          <div>
            <div className="text-[10px] font-mono uppercase tracking-[0.1em] text-(--text-3)">
              Java Recursive DFS Trace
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
              JVM Call Stack ({current.callStack.length})
            </div>
            <div className="mt-2 flex flex-col-reverse gap-1.5">
              {current.callStack.map((frame, i) => (
                <div
                  key={`${frame}-${i}`}
                  className={`rounded-md border px-2.5 py-1.5 font-mono text-[11px] ${
                    i === current.callStack.length - 1
                      ? "border-(--text) bg-(--bg-2) font-semibold text-(--text)"
                      : "border-(--border) bg-(--bg) text-(--text-2)"
                  }`}
                >
                  {frame}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Narration & Progress */}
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
