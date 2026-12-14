"use client";

import { useEffect, useRef, useState } from "react";

type NodeId = "10" | "5" | "15" | "2" | "8" | "12" | "20" | "1";
type Point = { x: number; y: number };

const NODE_IDS: NodeId[] = ["10", "5", "15", "2", "8", "12", "20", "1"];

// Single-tree normalized coordinates inside each 360x295 panel
const POSITIONS: Record<NodeId, Point> = {
  "10": { x: 180, y: 40 },
  "5": { x: 96, y: 112 },
  "15": { x: 264, y: 112 },
  "2": { x: 54, y: 188 },
  "8": { x: 138, y: 188 },
  "12": { x: 222, y: 188 },
  "20": { x: 306, y: 188 },
  "1": { x: 32, y: 262 },
};

const EDGES: Array<[NodeId, NodeId]> = [
  ["10", "5"],
  ["10", "15"],
  ["5", "2"],
  ["5", "8"],
  ["15", "12"],
  ["15", "20"],
  ["2", "1"],
];

const JAVA_LINES = [
  "public boolean isSameTree(TreeNode p, TreeNode q) {",
  "    if (p == null && q == null) return true;",
  "    if (p == null || q == null || p.val != q.val) return false;",
  "    return isSameTree(p.left, q.left)",
  "        && isSameTree(p.right, q.right);",
  "}",
];

type StepFrame = {
  title: string;
  description: string;
  activeLine: number;
  cursorNode: NodeId;
  matchedNodes: NodeId[];
  mismatchNode?: NodeId;
  statusBadge: string;
  callStack: string[];
};

const MATCH_STEPS: StepFrame[] = [
  {
    title: "Step 01 • Compare Roots (10 vs 10)",
    description:
      "Both roots are non-null and hold 10 == 10. Now we must check left subtrees (p.left, q.left) AND right subtrees.",
    activeLine: 4,
    cursorNode: "10",
    matchedNodes: [],
    statusBadge: "10 == 10 ✓",
    callStack: ["isSameTree(10, 10)"],
  },
  {
    title: "Step 02 • Walk Left: (5 vs 5) → (2 vs 2) → (1 vs 1)",
    description:
      "DFS steps down the left edge together in lockstep: 5 == 5, 2 == 2, down to leaf 1 == 1.",
    activeLine: 4,
    cursorNode: "1",
    matchedNodes: [],
    statusBadge: "1 == 1 ✓",
    callStack: ["isSameTree(10, 10)", "isSameTree(5, 5)", "isSameTree(2, 2)", "isSameTree(1, 1)"],
  },
  {
    title: "Step 03 • Leaf 1 Null Checks & Back to (5, 5)",
    description:
      "Leaf 1's left (null == null) and right (null == null) return true, as does 2's right null. Subtree 2 returns true to 5!",
    activeLine: 2,
    cursorNode: "8",
    matchedNodes: ["1", "2"],
    statusBadge: "null == null ✓",
    callStack: ["isSameTree(10, 10) [L=?]", "isSameTree(5, 5) [L=true]", "isSameTree(8, 8)"],
  },
  {
    title: "Step 04 • Left Subtree (5, 5) Verified → true",
    description:
      "Node 8 == 8 passes its null checks and returns true. Now the entire left side under root 10 is confirmed identical!",
    activeLine: 5,
    cursorNode: "5",
    matchedNodes: ["1", "2", "8", "5"],
    statusBadge: "Left Subtree = true ✓",
    callStack: ["isSameTree(10, 10) [L=true]"],
  },
  {
    title: "Step 05 • Now Walk Right Subtree (15 vs 15)",
    description:
      "Because left returned true, Java evaluates && right: stepping into (15, 15), checking left (12 == 12) and right (20 == 20).",
    activeLine: 5,
    cursorNode: "12",
    matchedNodes: ["1", "2", "8", "5"],
    statusBadge: "12 == 12 ✓",
    callStack: ["isSameTree(10, 10) [L=true]", "isSameTree(15, 15)", "isSameTree(12, 12)"],
  },
  {
    title: "Step 06 • Verify (20 vs 20) & Bubble Back Up",
    description:
      "20 == 20 and its null children return true. Node 15 gets true && true = true and returns to root 10.",
    activeLine: 2,
    cursorNode: "20",
    matchedNodes: ["1", "2", "8", "5", "12", "20", "15"],
    statusBadge: "20 == 20 ✓",
    callStack: ["isSameTree(10, 10) [L=true, R=true]"],
  },
  {
    title: "Step 07 • Complete! return true",
    description:
      "Root 10 returns true && true = true. Both trees share identical shape and identical values at every position!",
    activeLine: 2,
    cursorNode: "10",
    matchedNodes: ["1", "2", "8", "5", "12", "20", "15", "10"],
    statusBadge: "SAME TREE: true ✓",
    callStack: ["return true  (Stack Empty ✓)"],
  },
];

const MISMATCH_STEPS: StepFrame[] = [
  {
    title: "Step 01 • Compare Roots (10 vs 10)",
    description:
      "Both roots hold 10 == 10. Nothing looks wrong yet—DFS recurses into (p.left, q.left) to compare the left subtrees.",
    activeLine: 4,
    cursorNode: "10",
    matchedNodes: [],
    statusBadge: "10 == 10 ✓",
    callStack: ["isSameTree(10, 10)"],
  },
  {
    title: "Step 02 • Check (5 vs 5) and (2 vs 2) → (1 vs 1)",
    description:
      "Left side 5 == 5, 2 == 2, and 1 == 1 all match cleanly in lockstep.",
    activeLine: 4,
    cursorNode: "1",
    matchedNodes: ["1", "2"],
    statusBadge: "1 == 1 ✓",
    callStack: ["isSameTree(10, 10)", "isSameTree(5, 5)", "isSameTree(2, 2)"],
  },
  {
    title: "Step 03 • Mismatch Hit at (8 vs 99)!",
    description:
      "At node 5.right, p holds 8 while q holds 99! Condition p.val != q.val triggers immediately and returns false.",
    activeLine: 3,
    cursorNode: "8",
    matchedNodes: ["1", "2"],
    mismatchNode: "8",
    statusBadge: "8 != 99 → false ✕",
    callStack: ["isSameTree(10, 10)", "isSameTree(5, 5)", "isSameTree(8, 99) → false"],
  },
  {
    title: "Step 04 • && Short-Circuits & Returns false Immediately!",
    description:
      "Because the left subtree of 10 returned false, Java skips the entire right subtree (15, 12, 20 are never even visited!) and returns false right away.",
    activeLine: 3,
    cursorNode: "10",
    matchedNodes: ["1", "2"],
    mismatchNode: "8",
    statusBadge: "SHORT-CIRCUIT: false ✕",
    callStack: ["return false  (Skipped right subtree ✓)"],
  },
];

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

export default function SameTreeVisualizer() {
  const [scenario, setScenario] = useState<"match" | "mismatch">("match");
  const [step, setStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [stepDelayMs, setStepDelayMs] = useState(1700);

  const steps = scenario === "match" ? MATCH_STEPS : MISMATCH_STEPS;
  const current = steps[Math.min(step, steps.length - 1)];

  const [tracerPos, setTracerPos] = useState<Point>(() => POSITIONS[current.cursorNode]);
  const liveTracerRef = useRef<Point>(POSITIONS[current.cursorNode]);

  const isFinished = step >= steps.length - 1;
  const activePlaying = isPlaying && !isFinished;

  useEffect(() => {
    const from = { ...liveTracerRef.current };
    const to = POSITIONS[current.cursorNode];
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
  }, [current.cursorNode]);

  useEffect(() => {
    if (!activePlaying) return;
    const timer = setTimeout(() => {
      setStep((prev) => Math.min(prev + 1, steps.length - 1));
    }, stepDelayMs);
    return () => clearTimeout(timer);
  }, [activePlaying, step, steps.length, stepDelayMs]);

  function switchScenario(next: "match" | "mismatch") {
    setScenario(next);
    setStep(0);
    setIsPlaying(true);
  }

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
      if (prev === 2200) return 1700;
      if (prev === 1700) return 1100;
      return 2200;
    });
  }

  const speedLabel = stepDelayMs === 2200 ? "0.75x" : stepDelayMs === 1700 ? "1x" : "1.5x";

  return (
    <div className="my-8 rounded-xl border border-(--border) bg-(--bg-2) p-5 md:p-6">
      {/* Header + Scenario Switcher + Controls */}
      <div className="flex flex-col gap-3 border-b border-(--border) pb-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="text-[10px] font-mono uppercase tracking-[0.12em] text-(--text-3)">
              Lockstep Dual-Tree Trace • Step {step + 1} / {steps.length}
            </div>
            <div className="mt-1 text-[16px] font-semibold tracking-[-0.01em] text-(--text)">
              {current.title}
            </div>
          </div>

          <div className="inline-flex rounded-lg border border-(--border) bg-(--bg) p-1 text-[11px] font-mono">
            <button
              type="button"
              onClick={() => switchScenario("match")}
              className={`rounded-md px-3 py-1 transition-colors cursor-pointer ${
                scenario === "match"
                  ? "bg-(--text) text-(--bg) font-semibold"
                  : "text-(--text-2) hover:text-(--text)"
              }`}
            >
              Case: Match (true)
            </button>
            <button
              type="button"
              onClick={() => switchScenario("mismatch")}
              className={`rounded-md px-3 py-1 transition-colors cursor-pointer ${
                scenario === "mismatch"
                  ? "bg-(--text) text-(--bg) font-semibold"
                  : "text-(--text-2) hover:text-(--text)"
              }`}
            >
              Case: Mismatch (false)
            </button>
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
              setStep((s) => Math.min(steps.length - 1, s + 1));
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

          <span
            className={`ml-auto rounded-md border px-2.5 py-1 text-[11px] font-mono font-bold ${
              current.mismatchNode
                ? "border-red-300 bg-red-50 text-red-700"
                : "border-emerald-300 bg-emerald-50 text-emerald-700"
            }`}
          >
            {current.statusBadge}
          </span>
        </div>
      </div>

      {/* Main Split: Dual Trees (p & q) + Code & Call Stack */}
      <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="lg:col-span-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {(["p", "q"] as const).map((treeLabel) => (
            <div
              key={treeLabel}
              className="rounded-xl border border-(--border) bg-[#fafafa] p-3"
            >
              <div className="mb-1 flex items-center justify-between px-1 font-mono text-[11px] font-bold text-zinc-700">
                <span>Tree {treeLabel}</span>
                {scenario === "mismatch" && treeLabel === "q" && (
                  <span className="text-red-600">node 8 → 99</span>
                )}
              </div>

              <svg viewBox="0 0 360 296" className="w-full h-auto" role="img" aria-label={`Binary Tree ${treeLabel}`}>
                {EDGES.map(([parentId, childId]) => {
                  const p = POSITIONS[parentId];
                  const c = POSITIONS[childId];
                  const midY = (p.y + c.y) / 2;
                  const edgeMatched =
                    current.matchedNodes.includes(parentId) && current.matchedNodes.includes(childId);

                  return (
                    <path
                      key={`${parentId}-${childId}`}
                      d={`M ${p.x} ${p.y} C ${p.x} ${midY}, ${c.x} ${midY}, ${c.x} ${c.y}`}
                      fill="none"
                      stroke={edgeMatched ? "#10b981" : "#d4d4d8"}
                      strokeWidth={edgeMatched ? 2.5 : 2}
                    />
                  );
                })}

                {/* Lockstep Tracer Ring */}
                <circle
                  cx={tracerPos.x}
                  cy={tracerPos.y}
                  r="23"
                  fill="none"
                  stroke={current.mismatchNode ? "#dc2626" : "#2563eb"}
                  strokeWidth="2.5"
                  strokeDasharray="5 3"
                />

                {NODE_IDS.map((id) => {
                  const pos = POSITIONS[id];
                  const displayVal =
                    scenario === "mismatch" && treeLabel === "q" && id === "8" ? "99" : id;
                  const isMismatch = current.mismatchNode === id;
                  const isMatched = current.matchedNodes.includes(id);
                  const isCursor = current.cursorNode === id;

                  let fill = "#ffffff";
                  let stroke = "#18181b";
                  let textColor = "#18181b";
                  let strokeWidth = 2;

                  if (isMismatch) {
                    fill = "#fef2f2";
                    stroke = "#dc2626";
                    textColor = "#991b1b";
                    strokeWidth = 3;
                  } else if (isMatched) {
                    fill = "#ecfdf5";
                    stroke = "#10b981";
                    textColor = "#065f46";
                    strokeWidth = 2.5;
                  } else if (isCursor) {
                    fill = "#18181b";
                    stroke = "#18181b";
                    textColor = "#ffffff";
                    strokeWidth = 2.5;
                  }

                  return (
                    <g key={id} transform={`translate(${pos.x}, ${pos.y})`}>
                      <circle r="17" fill={fill} stroke={stroke} strokeWidth={strokeWidth} />
                      <text
                        textAnchor="middle"
                        dominantBaseline="central"
                        fontFamily="ui-monospace, Menlo, monospace"
                        fontSize="13"
                        fontWeight="700"
                        fill={textColor}
                      >
                        {displayVal}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          ))}
        </div>

        {/* Right Side: Highlighted Java Code + JVM Call Stack */}
        <div className="lg:col-span-4 flex flex-col justify-between gap-4 rounded-xl border border-(--border) bg-(--bg) p-4">
          <div>
            <div className="text-[10px] font-mono uppercase tracking-[0.1em] text-(--text-3)">
              Java Execution Trace
            </div>
            <div className="mt-2 overflow-x-auto rounded-lg bg-[#111111] p-2.5 font-mono text-[10.5px] leading-[1.7]">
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
          {steps.map((s, idx) => (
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
