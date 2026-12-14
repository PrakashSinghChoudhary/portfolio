"use client";

import { useEffect, useRef, useState } from "react";

type NodeId =
  | "10"
  | "5"
  | "20"
  | "2"
  | "8"
  | "15"
  | "28"
  | "1"
  | "12"
  | "24"
  | "35"
  | "40";

type Point = { x: number; y: number };

const NODE_IDS: NodeId[] = [
  "10",
  "5",
  "20",
  "2",
  "8",
  "15",
  "28",
  "1",
  "12",
  "24",
  "35",
  "40",
];

// Balanced visual coordinates across 5 levels inside viewBox 0 0 760 390
const POSITIONS: Record<NodeId, Point> = {
  "10": { x: 380, y: 42 },
  "5": { x: 185, y: 118 },
  "20": { x: 575, y: 118 },
  "2": { x: 100, y: 196 },
  "8": { x: 270, y: 196 },
  "15": { x: 465, y: 196 },
  "28": { x: 645, y: 196 },
  "1": { x: 56, y: 274 },
  "12": { x: 420, y: 274 },
  "24": { x: 580, y: 274 },
  "35": { x: 695, y: 274 },
  "40": { x: 726, y: 348 },
};

const EDGES: Array<[NodeId, NodeId]> = [
  ["10", "5"],
  ["10", "20"],
  ["5", "2"],
  ["5", "8"],
  ["20", "15"],
  ["20", "28"],
  ["2", "1"],
  ["15", "12"],
  ["28", "24"],
  ["28", "35"],
  ["35", "40"],
];

const WINNING_PATH_NODES = new Set<NodeId>(["10", "20", "28", "35", "40"]);
const WINNING_PATH_EDGES = new Set<string>(["10-20", "20-28", "28-35", "35-40"]);

const JAVA_LINES = [
  "public int maxDepth(TreeNode root) {",
  "    if (root == null) return 0;",
  "    int left  = maxDepth(root.left);",
  "    int right = maxDepth(root.right);",
  "    return 1 + Math.max(left, right);",
  "}",
];

type StepFrame = {
  title: string;
  description: string;
  activeLine: number;
  tracerNode: NodeId;
  activeEdge?: [NodeId, NodeId];
  resolvedDepths: Partial<Record<NodeId, number>>;
  formulaNote?: string;
  highlightWinningPath?: boolean;
  callStack: string[];
};

const STEPS: StepFrame[] = [
  {
    title: "Start at Root 10 • Call maxDepth(10)",
    description:
      "We start at root 10. Before 10 knows its own max depth, it must ask its left child (5) and right child (20) for theirs.",
    activeLine: 1,
    tracerNode: "10",
    resolvedDepths: {},
    callStack: ["maxDepth(10)"],
  },
  {
    title: "Descend Left: 10 → 5 → 2 → 1",
    description:
      "DFS dives all the way down the leftmost branch first: maxDepth(10) calls 5, which calls 2, which calls leaf 1.",
    activeLine: 3,
    tracerNode: "1",
    activeEdge: ["2", "1"],
    resolvedDepths: {},
    callStack: ["maxDepth(10)", "maxDepth(5)", "maxDepth(2)", "maxDepth(1)"],
  },
  {
    title: "Leaf 1 Hits null Base Case → Returns 1",
    description:
      "Leaf 1 checks left=null (0) and right=null (0), computes 1 + max(0, 0) = 1, and returns 1 up to parent node 2.",
    activeLine: 5,
    tracerNode: "1",
    resolvedDepths: { "1": 1 },
    formulaNote: "Node 1: 1 + max(0, 0) = 1",
    callStack: ["maxDepth(10)", "maxDepth(5)", "maxDepth(2)", "maxDepth(1) → 1"],
  },
  {
    title: "Node 2 Finishes (right is null) → Returns 2",
    description:
      "Node 2 receives left=1 from node 1 and right=0 from null, so 1 + max(1, 0) = 2! Returns 2 up to node 5.",
    activeLine: 5,
    tracerNode: "2",
    activeEdge: ["5", "2"],
    resolvedDepths: { "1": 1, "2": 2 },
    formulaNote: "Node 2: 1 + max(1, 0) = 2",
    callStack: ["maxDepth(10)", "maxDepth(5)", "maxDepth(2) → 2"],
  },
  {
    title: "Explore 5.right → Leaf 8 Returns 1",
    description:
      "Now node 5 asks its right child (8). Leaf 8 hits null on both sides and returns 1.",
    activeLine: 4,
    tracerNode: "8",
    activeEdge: ["5", "8"],
    resolvedDepths: { "1": 1, "2": 2, "8": 1 },
    formulaNote: "Node 8: 1 + max(0, 0) = 1",
    callStack: ["maxDepth(10)", "maxDepth(5)", "maxDepth(8) → 1"],
  },
  {
    title: "Left Subtree Root 5 Picks Winner → Returns 3",
    description:
      "Node 5 compares left=2 (from 2) vs. right=1 (from 8). Winner is 2, so node 5 returns 1 + 2 = 3 back to root 10!",
    activeLine: 5,
    tracerNode: "5",
    activeEdge: ["10", "5"],
    resolvedDepths: { "1": 1, "2": 2, "8": 1, "5": 3 },
    formulaNote: "Node 5: 1 + max(2, 1) = 3",
    callStack: ["maxDepth(10) [L=3]", "maxDepth(5) → 3"],
  },
  {
    title: "Descend Right Subtree: 10 → 20 → 15 → 12",
    description:
      "With left=3 saved on 10's stack frame, DFS explores 10.right (20), then 20.left (15), down to leaf 12.",
    activeLine: 4,
    tracerNode: "12",
    activeEdge: ["15", "12"],
    resolvedDepths: { "1": 1, "2": 2, "8": 1, "5": 3 },
    callStack: ["maxDepth(10) [L=3]", "maxDepth(20)", "maxDepth(15)", "maxDepth(12)"],
  },
  {
    title: "Leaf 12 → 1, So Node 15 Returns 2",
    description:
      "Leaf 12 returns 1. Node 15's right child is null (0), so 15 computes 1 + max(1, 0) = 2 and returns 2 to node 20.",
    activeLine: 5,
    tracerNode: "15",
    activeEdge: ["20", "15"],
    resolvedDepths: { "1": 1, "2": 2, "8": 1, "5": 3, "12": 1, "15": 2 },
    formulaNote: "Node 15: 1 + max(1, 0) = 2",
    callStack: ["maxDepth(10) [L=3]", "maxDepth(20) [L=2]", "maxDepth(15) → 2"],
  },
  {
    title: "Explore 28 → Leaf 24 Returns 1",
    description:
      "Node 20 recurses right into 28, which first checks its left child leaf 24 → returns 1.",
    activeLine: 3,
    tracerNode: "24",
    activeEdge: ["28", "24"],
    resolvedDepths: { "1": 1, "2": 2, "8": 1, "5": 3, "12": 1, "15": 2, "24": 1 },
    formulaNote: "Node 24: 1 + max(0, 0) = 1",
    callStack: ["maxDepth(10) [L=3]", "maxDepth(20) [L=2]", "maxDepth(28)", "maxDepth(24) → 1"],
  },
  {
    title: "Deepest Branch! 28 → 35 → Leaf 40",
    description:
      "DFS dives into 28.right (35) and all the way to level-5 leaf 40. Node 40 hits null on both sides and returns 1.",
    activeLine: 5,
    tracerNode: "40",
    activeEdge: ["35", "40"],
    resolvedDepths: { "1": 1, "2": 2, "8": 1, "5": 3, "12": 1, "15": 2, "24": 1, "40": 1 },
    formulaNote: "Node 40 (Level 5!): returns 1",
    callStack: ["maxDepth(10) [L=3]", "maxDepth(20) [L=2]", "maxDepth(28)", "maxDepth(35)", "maxDepth(40) → 1"],
  },
  {
    title: "Bubble Up: 35 → 2, 28 → 3, 20 → 4",
    description:
      "35 gets 1 from 40 (returns 2). 28 picks max(1, 2) + 1 = 3. Node 20 picks max(2, 3) + 1 = 4 and returns 4 up to root 10!",
    activeLine: 5,
    tracerNode: "20",
    activeEdge: ["10", "20"],
    resolvedDepths: {
      "1": 1,
      "2": 2,
      "8": 1,
      "5": 3,
      "12": 1,
      "15": 2,
      "24": 1,
      "40": 1,
      "35": 2,
      "28": 3,
      "20": 4,
    },
    formulaNote: "20: 1 + max(2, 3) = 4",
    callStack: ["maxDepth(10) [L=3, R=4]", "maxDepth(20) → 4"],
  },
  {
    title: "Done! Root 10 Computes 1 + max(3, 4) = 5",
    description:
      "Root 10 compares left=3 vs. right=4 and adds +1 for itself → Maximum Depth = 5! Follow the highlighted emerald path: 10 → 20 → 28 → 35 → 40.",
    activeLine: 5,
    tracerNode: "10",
    resolvedDepths: {
      "1": 1,
      "2": 2,
      "8": 1,
      "5": 3,
      "12": 1,
      "15": 2,
      "24": 1,
      "40": 1,
      "35": 2,
      "28": 3,
      "20": 4,
      "10": 5,
    },
    formulaNote: "Max Depth = 1 + max(3, 4) = 5",
    highlightWinningPath: true,
    callStack: ["return 5  (Stack Empty ✓)"],
  },
];

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

export default function MaxDepthVisualizer() {
  const [step, setStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [stepDelayMs, setStepDelayMs] = useState(1750);
  const [tracerPos, setTracerPos] = useState<Point>(() => POSITIONS[STEPS[0].tracerNode]);

  const liveTracerRef = useRef<Point>(POSITIONS[STEPS[0].tracerNode]);

  const isFinished = step >= STEPS.length - 1;
  const activePlaying = isPlaying && !isFinished;

  // Smooth 60fps tracer ring glide between active nodes
  useEffect(() => {
    const from = { ...liveTracerRef.current };
    const to = POSITIONS[STEPS[step].tracerNode];
    const duration = 560;
    const startTime = performance.now();
    let rafId = 0;

    function tick(now: number) {
      const elapsed = now - startTime;
      const rawT = Math.min(1, elapsed / duration);
      const t = easeInOutCubic(rawT);

      const next: Point = {
        x: from.x + (to.x - from.x) * t,
        y: from.y + (to.y - from.y) * t,
      };
      liveTracerRef.current = next;
      setTracerPos(next);

      if (rawT < 1) {
        rafId = requestAnimationFrame(tick);
      }
    }

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [step]);

  useEffect(() => {
    if (!activePlaying) return;
    const timer = setTimeout(() => {
      setStep((prev) => Math.min(prev + 1, STEPS.length - 1));
    }, stepDelayMs);
    return () => clearTimeout(timer);
  }, [activePlaying, step, stepDelayMs]);

  const current = STEPS[step];

  function handlePlayPause() {
    if (isFinished) {
      setStep(0);
      setIsPlaying(true);
    } else {
      setIsPlaying((prev) => !prev);
    }
  }

  function cycleSpeed() {
    setStepDelayMs((prev) => {
      if (prev === 2300) return 1750;
      if (prev === 1750) return 1100;
      return 2300;
    });
  }

  const speedLabel = stepDelayMs === 2300 ? "0.75x" : stepDelayMs === 1750 ? "1x" : "1.5x";

  return (
    <div className="my-8 rounded-xl border border-(--border) bg-(--bg-2) p-5 md:p-6">
      {/* Header & Controls */}
      <div className="flex flex-col gap-3 border-b border-(--border) pb-4 md:flex-row md:items-center md:justify-between">
        <div>
          <div className="text-[10px] font-mono uppercase tracking-[0.12em] text-(--text-3)">
            Live DFS Height Trace • Step {step + 1} / {STEPS.length} • 12 Nodes
          </div>
          <div className="mt-1 text-[16px] font-semibold tracking-[-0.01em] text-(--text)">
            {current.title}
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
            title="Cycle playback speed"
          >
            {speedLabel}
          </button>
        </div>
      </div>

      {/* Main Split: Tree SVG + Code/Stack */}
      <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="lg:col-span-8 rounded-xl border border-(--border) bg-[#fafafa] p-3">
          <svg
            viewBox="0 0 780 392"
            className="w-full h-auto"
            role="img"
            aria-label="Animated Maximum Depth of Binary Tree DFS recursion"
          >
            {/* Formula / Live Computation Banner */}
            {current.formulaNote && (
              <g>
                <rect
                  x="16"
                  y="14"
                  width="260"
                  height="30"
                  rx="8"
                  fill={current.highlightWinningPath ? "#ecfdf5" : "#eff6ff"}
                  stroke={current.highlightWinningPath ? "#10b981" : "#3b82f6"}
                  strokeWidth="1.5"
                />
                <text
                  x="146"
                  y="33"
                  textAnchor="middle"
                  fontFamily="ui-monospace, Menlo, monospace"
                  fontSize="12"
                  fontWeight="700"
                  fill={current.highlightWinningPath ? "#065f46" : "#1d4ed8"}
                >
                  {current.formulaNote}
                </text>
              </g>
            )}

            {/* Edges */}
            {EDGES.map(([parentId, childId]) => {
              const p = POSITIONS[parentId];
              const c = POSITIONS[childId];
              const midY = (p.y + c.y) / 2;
              const isWin =
                current.highlightWinningPath && WINNING_PATH_EDGES.has(`${parentId}-${childId}`);
              const isActive =
                current.activeEdge &&
                ((current.activeEdge[0] === parentId && current.activeEdge[1] === childId) ||
                  (current.activeEdge[1] === parentId && current.activeEdge[0] === childId));

              return (
                <path
                  key={`${parentId}-${childId}`}
                  d={`M ${p.x} ${p.y} C ${p.x} ${midY}, ${c.x} ${midY}, ${c.x} ${c.y}`}
                  fill="none"
                  stroke={isWin ? "#10b981" : isActive ? "#2563eb" : "#d4d4d8"}
                  strokeWidth={isWin ? 3.5 : isActive ? 3 : 2}
                />
              );
            })}

            {/* Moving 60fps Focus Halo Ring */}
            <circle
              cx={tracerPos.x}
              cy={tracerPos.y}
              r="25"
              fill="none"
              stroke={current.highlightWinningPath ? "#10b981" : "#2563eb"}
              strokeWidth="2.5"
              strokeDasharray="5 3"
              opacity="0.85"
            />

            {/* Nodes + Depth Badges */}
            {NODE_IDS.map((id) => {
              const pos = POSITIONS[id];
              const resolved = current.resolvedDepths[id];
              const isTracer = current.tracerNode === id;
              const isWinNode = current.highlightWinningPath && WINNING_PATH_NODES.has(id);

              let fill = "#ffffff";
              let stroke = "#18181b";
              let textColor = "#18181b";
              let strokeWidth = 2;

              if (isWinNode) {
                fill = "#ecfdf5";
                stroke = "#10b981";
                textColor = "#065f46";
                strokeWidth = 3;
              } else if (isTracer) {
                fill = "#18181b";
                stroke = "#18181b";
                textColor = "#ffffff";
                strokeWidth = 2.5;
              } else if (resolved !== undefined) {
                fill = "#eff6ff";
                stroke = "#3b82f6";
                textColor = "#1e40af";
                strokeWidth = 2;
              }

              return (
                <g key={id} transform={`translate(${pos.x}, ${pos.y})`}>
                  <circle r="18" fill={fill} stroke={stroke} strokeWidth={strokeWidth} />
                  <text
                    textAnchor="middle"
                    dominantBaseline="central"
                    fontFamily="ui-monospace, Menlo, monospace"
                    fontSize="13"
                    fontWeight="700"
                    fill={textColor}
                  >
                    {id}
                  </text>

                  {/* Resolved depth pill badge */}
                  {resolved !== undefined && (
                    <g transform="translate(21, -18)">
                      <rect
                        width="32"
                        height="18"
                        rx="9"
                        fill={isWinNode ? "#10b981" : "#1d4ed8"}
                      />
                      <text
                        x="16"
                        y="12.5"
                        textAnchor="middle"
                        fontFamily="ui-monospace, Menlo, monospace"
                        fontSize="10"
                        fontWeight="700"
                        fill="#ffffff"
                      >
                        d={resolved}
                      </text>
                    </g>
                  )}
                </g>
              );
            })}
          </svg>

          {/* Legend */}
          <div className="mt-2 flex flex-wrap items-center justify-center gap-4 border-t border-zinc-200 pt-2.5 text-[11px] font-mono text-zinc-600">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-zinc-900" /> Current DFS Cursor
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full border-2 border-blue-600 bg-blue-50" /> Subtree Depth Returned (d=x)
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full border-2 border-emerald-500 bg-emerald-50" /> Max Depth Path (5)
            </span>
          </div>
        </div>

        {/* Right Side: Highlighted Java Code + JVM Call Stack */}
        <div className="lg:col-span-4 flex flex-col justify-between gap-4 rounded-xl border border-(--border) bg-(--bg) p-4">
          <div>
            <div className="text-[10px] font-mono uppercase tracking-[0.1em] text-(--text-3)">
              Java Execution Trace
            </div>
            <div className="mt-2 overflow-x-auto rounded-lg bg-[#111111] p-2.5 font-mono text-[11px] leading-[1.7]">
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

      {/* Narration & Progress Dots */}
      <div className="mt-4 space-y-3 rounded-lg border border-(--border) bg-(--bg) px-4 py-3">
        <p className="text-[13px] leading-[1.65] text-(--text-2)">{current.description}</p>
        <div className="flex flex-wrap items-center gap-1.5">
          {STEPS.map((s, idx) => (
            <button
              key={s.title}
              type="button"
              onClick={() => {
                setIsPlaying(false);
                setStep(idx);
              }}
              aria-label={`Jump to step ${idx + 1}: ${s.title}`}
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
