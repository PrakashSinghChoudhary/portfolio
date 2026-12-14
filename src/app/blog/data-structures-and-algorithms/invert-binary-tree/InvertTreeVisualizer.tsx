"use client";

import { useEffect, useRef, useState } from "react";

type NodeId =
  | "10"
  | "5"
  | "15"
  | "2"
  | "7"
  | "12"
  | "20"
  | "1"
  | "3"
  | "9"
  | "11"
  | "18"
  | "25";

type Point = { x: number; y: number };
type TreeNodeData = {
  id: NodeId;
  left: NodeId | null;
  right: NodeId | null;
};

type StepFrame = {
  title: string;
  description: string;
  activeLine: number; // 1-based line inside JAVA_LINES
  nodes: Record<NodeId, TreeNodeData>;
  positions: Record<NodeId, Point>;
  activeNode?: NodeId;
  swappingPair?: [NodeId | null, NodeId | null];
  nullGhost?: { parentId: NodeId; x: number; y: number; side: "L" | "R" };
  doneNodes: NodeId[];
  swapArc?: { x1: number; x2: number; y: number };
  callStack: string[];
};

const NODE_IDS: NodeId[] = [
  "10",
  "5",
  "15",
  "2",
  "7",
  "12",
  "20",
  "1",
  "3",
  "9",
  "11",
  "18",
  "25",
];

// Clean 4-level coordinates inside viewBox 0 0 760 368
const LEVEL_Y = [50, 134, 222, 314] as const;

const JAVA_LINES = [
  "public TreeNode invertTree(TreeNode root) {",
  "    if (root == null) return null;",
  "    TreeNode temp = root.left;",
  "    root.left = root.right;",
  "    root.right = temp;",
  "    invertTree(root.left);",
  "    invertTree(root.right);",
  "    return root;",
  "}",
];

type SimNode = { id: NodeId; left: SimNode | null; right: SimNode | null };

function cloneSimTree(node: SimNode | null): SimNode | null {
  if (!node) return null;
  return {
    id: node.id,
    left: cloneSimTree(node.left),
    right: cloneSimTree(node.right),
  };
}

function snapshotNodesAndPositions(root: SimNode): {
  nodes: Record<NodeId, TreeNodeData>;
  positions: Record<NodeId, Point>;
  nullSlots: Record<string, Point>;
} {
  const nodes = {} as Record<NodeId, TreeNodeData>;
  const positions = {} as Record<NodeId, Point>;
  const nullSlots: Record<string, Point> = {};

  function walk(node: SimNode | null, depth: number, minX: number, maxX: number, keyHint: string) {
    const x = (minX + maxX) / 2;
    const y = LEVEL_Y[depth];
    if (!node) {
      nullSlots[keyHint] = { x, y };
      return;
    }
    nodes[node.id] = {
      id: node.id,
      left: node.left ? node.left.id : null,
      right: node.right ? node.right.id : null,
    };
    positions[node.id] = { x, y };

    if (depth < 3) {
      walk(node.left, depth + 1, minX, x, `${node.id}-L`);
      walk(node.right, depth + 1, x, maxX, `${node.id}-R`);
    }
  }

  walk(root, 0, 18, 742, "root");
  return { nodes, positions, nullSlots };
}

function buildAnimationSteps(): StepFrame[] {
  const n1: SimNode = { id: "1", left: null, right: null };
  const n3: SimNode = { id: "3", left: null, right: null };
  const n9: SimNode = { id: "9", left: null, right: null };
  const n11: SimNode = { id: "11", left: null, right: null };
  const n18: SimNode = { id: "18", left: null, right: null };
  const n25: SimNode = { id: "25", left: null, right: null };

  const n2: SimNode = { id: "2", left: n1, right: n3 };
  const n7: SimNode = { id: "7", left: null, right: n9 };
  const n12: SimNode = { id: "12", left: n11, right: null };
  const n20: SimNode = { id: "20", left: n18, right: n25 };

  const n5: SimNode = { id: "5", left: n2, right: n7 };
  const n15: SimNode = { id: "15", left: n12, right: n20 };
  const root: SimNode = { id: "10", left: n5, right: n15 };

  const frames: StepFrame[] = [];
  const doneSet = new Set<NodeId>();
  const stack: string[] = [];

  // Frame 0: Initial Tree
  {
    const snap = snapshotNodesAndPositions(root);
    frames.push({
      title: "Initial 13-Node Tree • Call invertTree(10)",
      description:
        "We start at root 10. Notice the tree is asymmetric (7 has only a right child 9, and 12 has only a left child 11) so every mirrored branch will stand out clearly.",
      activeLine: 1,
      nodes: snap.nodes,
      positions: snap.positions,
      activeNode: "10",
      doneNodes: [],
      callStack: ["invertTree(10)"],
    });
  }

  function swapNodes(node: SimNode) {
    const tmp = node.left;
    node.left = node.right;
    node.right = tmp;
  }

  function runTrace(node: SimNode) {
    stack.push(`invertTree(${node.id})`);
    const isLeaf = !node.left && !node.right;

    if (isLeaf) {
      doneSet.add(node.id);
      stack.pop();
      return;
    }

    const oldLeft = node.left ? node.left.id : null;
    const oldRight = node.right ? node.right.id : null;

    swapNodes(node);

    const snapAfterSwap = snapshotNodesAndPositions(root);
    const pLeft = node.left ? snapAfterSwap.positions[node.left.id] : snapAfterSwap.nullSlots[`${node.id}-L`];
    const pRight = node.right ? snapAfterSwap.positions[node.right.id] : snapAfterSwap.nullSlots[`${node.id}-R`];

    let nullGhost: StepFrame["nullGhost"];
    if (!node.left && pLeft) {
      nullGhost = { parentId: node.id, x: pLeft.x, y: pLeft.y, side: "L" };
    } else if (!node.right && pRight) {
      nullGhost = { parentId: node.id, x: pRight.x, y: pRight.y, side: "R" };
    }

    frames.push({
      title: `Node ${node.id}: Swap Children (${oldLeft ?? "null"} ↔ ${oldRight ?? "null"})`,
      description:
        oldLeft && oldRight
          ? `Node ${node.id} swaps its left (${oldLeft}) and right (${oldRight}) references—carrying entire subtrees smoothly across with them.`
          : `Asymmetric swap! Node ${node.id} flips its single child (${oldLeft ?? oldRight}) to the opposite side while the empty null branch flips cleanly too.`,
      activeLine: 4,
      nodes: snapAfterSwap.nodes,
      positions: snapAfterSwap.positions,
      activeNode: node.id,
      swappingPair: [node.left ? node.left.id : null, node.right ? node.right.id : null],
      nullGhost,
      doneNodes: Array.from(doneSet),
      swapArc:
        pLeft && pRight
          ? { x1: pLeft.x, x2: pRight.x, y: pLeft.y }
          : undefined,
      callStack: [...stack],
    });

    if (node.left) {
      runTrace(node.left);
    }
    if (node.right) {
      runTrace(node.right);
    }

    doneSet.add(node.id);
    const snapDone = snapshotNodesAndPositions(root);

    if (node.id !== "10") {
      frames.push({
        title: `Subtree ${node.id} Inverted • Pop Stack`,
        description: `Both children of ${node.id} (plus any null leaves) have finished returning from recursion. Subtree ${node.id} is completely mirrored!`,
        activeLine: 8,
        nodes: snapDone.nodes,
        positions: snapDone.positions,
        activeNode: node.id,
        doneNodes: Array.from(doneSet),
        callStack: [...stack],
      });
    }

    stack.pop();
  }

  runTrace(root);

  // Final Frame
  const finalSnap = snapshotNodesAndPositions(cloneSimTree(root)!);
  frames.push({
    title: "Complete! return root (10)",
    description:
      "Every single node has swapped its left and right children once. Notice how leaf 9 moved to the inside-right of 7 and leaf 11 flipped to the right of 12—an exact left-to-right mirror.",
    activeLine: 8,
    nodes: finalSnap.nodes,
    positions: finalSnap.positions,
    doneNodes: [...NODE_IDS],
    callStack: ["return 10  (Stack Empty ✓)"],
  });

  return frames;
}

const STEPS = buildAnimationSteps();

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

export default function InvertTreeVisualizer() {
  const [step, setStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [stepDelayMs, setStepDelayMs] = useState(1700);
  const [renderPos, setRenderPos] = useState<Record<NodeId, Point>>(() => STEPS[0].positions);

  const livePosRef = useRef<Record<NodeId, Point>>(STEPS[0].positions);

  const isFinished = step >= STEPS.length - 1;
  const activePlaying = isPlaying && !isFinished;

  // Smooth 60fps interpolation between steps so nodes AND Bezier edges travel together
  useEffect(() => {
    const fromPos = { ...livePosRef.current };
    const toPos = STEPS[step].positions;
    const duration = 680;
    const startTime = performance.now();
    let rafId = 0;

    function tick(now: number) {
      const elapsed = now - startTime;
      const rawT = Math.min(1, elapsed / duration);
      const t = easeInOutCubic(rawT);

      const nextPos = {} as Record<NodeId, Point>;
      for (const id of NODE_IDS) {
        const a = fromPos[id];
        const b = toPos[id];
        nextPos[id] = {
          x: a.x + (b.x - a.x) * t,
          y: a.y + (b.y - a.y) * t,
        };
      }

      livePosRef.current = nextPos;
      setRenderPos(nextPos);

      if (rawT < 1) {
        rafId = requestAnimationFrame(tick);
      }
    }

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [step]);

  // Auto-advance timer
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
      if (prev === 2200) return 1700;
      if (prev === 1700) return 1100;
      return 2200;
    });
  }

  const speedLabel = stepDelayMs === 2200 ? "0.75x" : stepDelayMs === 1700 ? "1x" : "1.5x";

  return (
    <div className="my-8 rounded-xl border border-(--border) bg-(--bg-2) p-5 md:p-6">
      {/* Header + Controls */}
      <div className="flex flex-col gap-3 border-b border-(--border) pb-4 md:flex-row md:items-center md:justify-between">
        <div>
          <div className="text-[10px] font-mono uppercase tracking-[0.12em] text-(--text-3)">
            Live Recursive Trace • Step {step + 1} / {STEPS.length} • 13 Nodes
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

      {/* Main Split View: Animated 60fps Tree + Code & Stack */}
      <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="lg:col-span-8 rounded-xl border border-(--border) bg-[#fafafa] p-3">
          <svg
            viewBox="0 0 760 368"
            className="w-full h-auto"
            role="img"
            aria-label="Animated 13-node Invert Binary Tree recursion visualizer"
          >
            {/* Moving Curved Edges Following Real Node Coordinates */}
            {NODE_IDS.map((parentId) => {
              const parentData = current.nodes[parentId];
              const p = renderPos[parentId];
              return [parentData.left, parentData.right].map((childId, sideIdx) => {
                if (!childId) return null;
                const c = renderPos[childId];
                const midY = (p.y + c.y) / 2;
                const isSwappedEdge =
                  current.activeNode === parentId && current.swappingPair !== undefined;

                return (
                  <path
                    key={`${parentId}-${sideIdx}-${childId}`}
                    d={`M ${p.x} ${p.y} C ${p.x} ${midY}, ${c.x} ${midY}, ${c.x} ${c.y}`}
                    fill="none"
                    stroke={isSwappedEdge ? "#3b82f6" : "#d4d4d8"}
                    strokeWidth={isSwappedEdge ? 2.5 : 2}
                    opacity={isSwappedEdge ? 0.9 : 1}
                  />
                );
              });
            })}

            {/* Ghost null edge & badge on asymmetric swaps (e.g. node 7 or node 12) */}
            {current.nullGhost && (
              <g>
                <line
                  x1={renderPos[current.nullGhost.parentId].x}
                  y1={renderPos[current.nullGhost.parentId].y}
                  x2={current.nullGhost.x}
                  y2={current.nullGhost.y}
                  stroke="#93c5fd"
                  strokeWidth="1.75"
                  strokeDasharray="4 4"
                />
                <rect
                  x={current.nullGhost.x - 22}
                  y={current.nullGhost.y - 13}
                  width="44"
                  height="26"
                  rx="13"
                  fill="#ffffff"
                  stroke="#93c5fd"
                  strokeWidth="1.5"
                  strokeDasharray="4 3"
                />
                <text
                  x={current.nullGhost.x}
                  y={current.nullGhost.y + 4}
                  textAnchor="middle"
                  fontFamily="ui-monospace, Menlo, monospace"
                  fontSize="11"
                  fontWeight="600"
                  fill="#2563eb"
                >
                  null
                </text>
              </g>
            )}

            {/* Swap Arc Indicator */}
            {current.swapArc && (
              <g>
                <path
                  d={`M ${current.swapArc.x1} ${current.swapArc.y - 28} Q ${
                    (current.swapArc.x1 + current.swapArc.x2) / 2
                  } ${current.swapArc.y - 62} ${current.swapArc.x2} ${current.swapArc.y - 28}`}
                  fill="none"
                  stroke="#2563eb"
                  strokeWidth="2"
                  strokeDasharray="5 4"
                />
                <rect
                  x={(current.swapArc.x1 + current.swapArc.x2) / 2 - 28}
                  y={current.swapArc.y - 56}
                  width="56"
                  height="20"
                  rx="10"
                  fill="#eff6ff"
                  stroke="#3b82f6"
                />
                <text
                  x={(current.swapArc.x1 + current.swapArc.x2) / 2}
                  y={current.swapArc.y - 42}
                  textAnchor="middle"
                  fontFamily="ui-monospace, Menlo, monospace"
                  fontSize="10"
                  fontWeight="700"
                  fill="#1d4ed8"
                >
                  SWAP ↔
                </text>
              </g>
            )}

            {/* Animated Tree Nodes */}
            {NODE_IDS.map((id) => {
              const pos = renderPos[id];
              const isActive = current.activeNode === id;
              const isSwapping = current.swappingPair?.includes(id) ?? false;
              const isDone = current.doneNodes.includes(id);

              let fill = "#ffffff";
              let stroke = "#18181b";
              let textColor = "#18181b";
              let strokeWidth = 2;

              if (isDone) {
                fill = "#ecfdf5";
                stroke = "#10b981";
                textColor = "#065f46";
                strokeWidth = 2.5;
              } else if (isSwapping) {
                fill = "#eff6ff";
                stroke = "#2563eb";
                textColor = "#1d4ed8";
                strokeWidth = 3;
              } else if (isActive) {
                fill = "#18181b";
                stroke = "#18181b";
                textColor = "#ffffff";
                strokeWidth = 3;
              }

              return (
                <g key={id} transform={`translate(${pos.x}, ${pos.y})`}>
                  {isActive && (
                    <circle
                      r="27"
                      fill="none"
                      stroke="#18181b"
                      strokeOpacity="0.22"
                      strokeWidth="3"
                    />
                  )}
                  <circle r="20" fill={fill} stroke={stroke} strokeWidth={strokeWidth} />
                  <text
                    textAnchor="middle"
                    dominantBaseline="central"
                    fontFamily="ui-monospace, Menlo, monospace"
                    fontSize="14"
                    fontWeight="700"
                    fill={textColor}
                  >
                    {id}
                  </text>
                </g>
              );
            })}
          </svg>

          {/* Legend */}
          <div className="mt-2 flex flex-wrap items-center justify-center gap-4 border-t border-zinc-200 pt-2.5 text-[11px] font-mono text-zinc-600">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-zinc-900" /> Active Node
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full border-2 border-blue-600 bg-blue-50" /> Swapping Branches
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full border-2 border-emerald-500 bg-emerald-50" /> Inverted Done
            </span>
          </div>
        </div>

        {/* Right Side: Live Highlighted Java Code + JVM Call Stack */}
        <div className="lg:col-span-4 flex flex-col justify-between gap-4 rounded-xl border border-(--border) bg-(--bg) p-4">
          {/* Code Trace */}
          <div>
            <div className="text-[10px] font-mono uppercase tracking-[0.1em] text-(--text-3)">
              Java Execution Trace
            </div>
            <div className="mt-2 overflow-x-auto rounded-lg bg-[#111111] p-2.5 font-mono text-[11px] leading-[1.65]">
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

          {/* Call Stack */}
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

      {/* Narration + Progress Bar + Clickable Step Pills */}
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
