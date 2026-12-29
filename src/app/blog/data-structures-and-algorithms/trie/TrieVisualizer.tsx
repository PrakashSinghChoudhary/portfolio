"use client";

import { useEffect, useRef, useState } from "react";

type Point = { x: number; y: number };

type VisualTrieNode = {
  id: string;
  label: string;
  x: number;
  y: number;
  isEnd: boolean;
  wordLabel?: string;
};

type VisualTrieEdge = {
  from: string;
  to: string;
};

// Fixed spacious layout for the 10-node Guided Trace Trie ("car", "card", "care", "cat", "dog")
const GUIDED_NODES: Record<string, { label: string; x: number; y: number; wordLabel?: string }> = {
  root: { label: "root", x: 350, y: 42 },
  c: { label: "c", x: 215, y: 120 },
  d_root: { label: "d", x: 520, y: 120 },
  ca: { label: "a", x: 215, y: 198 },
  do: { label: "o", x: 520, y: 198 },
  cat: { label: "t", x: 115, y: 280, wordLabel: "cat" },
  car: { label: "r", x: 315, y: 280, wordLabel: "car" },
  dog: { label: "g", x: 520, y: 280, wordLabel: "dog" },
  card: { label: "d", x: 245, y: 354, wordLabel: "card" },
  care: { label: "e", x: 385, y: 354, wordLabel: "care" },
};

const GUIDED_EDGES: Array<[string, string]> = [
  ["root", "c"],
  ["root", "d_root"],
  ["c", "ca"],
  ["ca", "cat"],
  ["ca", "car"],
  ["car", "card"],
  ["car", "care"],
  ["d_root", "do"],
  ["do", "dog"],
];

const JAVA_TRACE_LINES = [
  "// Trie Operations",
  "TrieNode curr = root;",
  "for (char ch : word.toCharArray()) {",
  "    int idx = ch - 'a';",
  "    if (curr.children[idx] == null)",
  "        curr.children[idx] = new TrieNode();",
  "    curr = curr.children[idx];",
  "}",
  "curr.isEndOfWord = true; // or return curr.isEndOfWord",
];

type GuidedStep = {
  title: string;
  description: string;
  activeLine: number;
  visibleNodes: string[];
  endNodes: string[];
  highlightPath: string[];
  cursorNode: string;
  statusBadge: string;
  statusTone: "emerald" | "blue" | "amber";
};

const GUIDED_STEPS: GuidedStep[] = [
  {
    title: "01 • Empty Trie Starts With root",
    description:
      "Every Trie starts with an empty root node holding 26 null child slots ('a'–'z') and isEndOfWord = false.",
    activeLine: 2,
    visibleNodes: ["root"],
    endNodes: [],
    highlightPath: ["root"],
    cursorNode: "root",
    statusBadge: "Trie Initialized",
    statusTone: "blue",
  },
  {
    title: "02 • insert(\"car\") Creates c → a → r",
    description:
      "Starting at root, we create nodes for 'c', 'a', and 'r' (slots 2, 0, 17) and mark 'r' with isEndOfWord = true.",
    activeLine: 9,
    visibleNodes: ["root", "c", "ca", "car"],
    endNodes: ["car"],
    highlightPath: ["root", "c", "ca", "car"],
    cursorNode: "car",
    statusBadge: "insert(\"car\") ✓",
    statusTone: "emerald",
  },
  {
    title: "03 • insert(\"card\") Reuses c → a → r!",
    description:
      "Instead of storing \"card\" separately, we follow the existing c → a → r branch and only allocate one new node: 'd'!",
    activeLine: 6,
    visibleNodes: ["root", "c", "ca", "car", "card"],
    endNodes: ["car", "card"],
    highlightPath: ["root", "c", "ca", "car", "card"],
    cursorNode: "card",
    statusBadge: "Shared 3 nodes • +1 new node",
    statusTone: "emerald",
  },
  {
    title: "04 • insert(\"cat\") & insert(\"care\") Branch Out",
    description:
      "\"cat\" forks left at 'a' to 't', and \"care\" forks right at 'r' to 'e'. Four words now share the \"ca\" prefix cleanly!",
    activeLine: 9,
    visibleNodes: ["root", "c", "ca", "car", "card", "cat", "care"],
    endNodes: ["car", "card", "cat", "care"],
    highlightPath: ["root", "c", "ca", "cat"],
    cursorNode: "cat",
    statusBadge: "4 words, 7 nodes total",
    statusTone: "emerald",
  },
  {
    title: "05 • insert(\"dog\") Starts a New Branch From root",
    description:
      "'d' doesn't exist under root yet, so root creates slot [3] ('d') → 'o' → 'g' and marks 'g' as a word ending.",
    activeLine: 6,
    visibleNodes: ["root", "c", "ca", "car", "card", "cat", "care", "d_root", "do", "dog"],
    endNodes: ["car", "card", "cat", "care", "dog"],
    highlightPath: ["root", "d_root", "do", "dog"],
    cursorNode: "dog",
    statusBadge: "insert(\"dog\") ✓",
    statusTone: "emerald",
  },
  {
    title: "06 • search(\"ca\") → false (Prefix Only!)",
    description:
      "Walking root → 'c' → 'a' succeeds, BUT node 'a' has isEndOfWord == false! Because \"ca\" was never inserted, search() returns false.",
    activeLine: 9,
    visibleNodes: ["root", "c", "ca", "car", "card", "cat", "care", "d_root", "do", "dog"],
    endNodes: ["car", "card", "cat", "care", "dog"],
    highlightPath: ["root", "c", "ca"],
    cursorNode: "ca",
    statusBadge: "search(\"ca\") → false",
    statusTone: "amber",
  },
  {
    title: "07 • startsWith(\"ca\") → true!",
    description:
      "Unlike search(), startsWith(\"ca\") only checks whether the path root → 'c' → 'a' exists—ignoring isEndOfWord—so it returns true in O(2)!",
    activeLine: 7,
    visibleNodes: ["root", "c", "ca", "car", "card", "cat", "care", "d_root", "do", "dog"],
    endNodes: ["car", "card", "cat", "care", "dog"],
    highlightPath: ["root", "c", "ca"],
    cursorNode: "ca",
    statusBadge: "startsWith(\"ca\") → true ✓",
    statusTone: "blue",
  },
  {
    title: "08 • autocomplete(\"car\") Collects Subtree Matches",
    description:
      "Walk 3 steps to 'r' (car), then DFS only under 'r' to return every completion instantly: [\"car\", \"card\", \"care\"]!",
    activeLine: 7,
    visibleNodes: ["root", "c", "ca", "car", "card", "cat", "care", "d_root", "do", "dog"],
    endNodes: ["car", "card", "cat", "care", "dog"],
    highlightPath: ["root", "c", "ca", "car", "card", "care"],
    cursorNode: "car",
    statusBadge: "Matches: car, card, care",
    statusTone: "emerald",
  },
];

// ---- Live Playground Trie Data Structure ----
type PlayNode = {
  char: string;
  children: Map<string, PlayNode>;
  isEndOfWord: boolean;
};

function createPlayNode(char: string): PlayNode {
  return { char, children: new Map(), isEndOfWord: false };
}

function clonePlayTrie(node: PlayNode): PlayNode {
  const copy = createPlayNode(node.char);
  copy.isEndOfWord = node.isEndOfWord;
  for (const [k, child] of node.children.entries()) {
    copy.children.set(k, clonePlayTrie(child));
  }
  return copy;
}

function insertIntoPlayTrie(root: PlayNode, word: string) {
  let curr = root;
  for (const ch of word) {
    let next = curr.children.get(ch);
    if (!next) {
      next = createPlayNode(ch);
      curr.children.set(ch, next);
    }
    curr = next;
  }
  curr.isEndOfWord = true;
}

function deleteFromPlayTrie(node: PlayNode, word: string, idx: number): boolean {
  if (idx === word.length) {
    if (!node.isEndOfWord) return false;
    node.isEndOfWord = false;
    return node.children.size === 0;
  }
  const ch = word[idx];
  const child = node.children.get(ch);
  if (!child) return false;

  const shouldPruneChild = deleteFromPlayTrie(child, word, idx + 1);
  if (shouldPruneChild) {
    node.children.delete(ch);
    return !node.isEndOfWord && node.children.size === 0;
  }
  return false;
}

function buildInitialPlayTrie(): PlayNode {
  const root = createPlayNode("root");
  for (const w of ["car", "card", "care", "cat", "dog", "dot"]) {
    insertIntoPlayTrie(root, w);
  }
  return root;
}

function collectWords(node: PlayNode, prefix: string, out: string[]) {
  if (node.isEndOfWord) out.push(prefix);
  const keys = Array.from(node.children.keys()).sort();
  for (const k of keys) {
    collectWords(node.children.get(k)!, prefix + k, out);
  }
}

function layoutPlayTrie(root: PlayNode): {
  nodes: VisualTrieNode[];
  edges: VisualTrieEdge[];
  width: number;
  height: number;
} {
  type Measured = {
    id: string;
    label: string;
    isEnd: boolean;
    wordLabel?: string;
    depth: number;
    children: Measured[];
    leafUnits: number;
  };

  function measure(node: PlayNode, pathId: string, prefix: string, depth: number): Measured {
    const keys = Array.from(node.children.keys()).sort();
    const children = keys.map((k) =>
      measure(node.children.get(k)!, `${pathId}-${k}`, prefix + k, depth + 1),
    );
    const leafUnits =
      children.length === 0 ? 1 : children.reduce((acc, c) => acc + c.leafUnits, 0);
    return {
      id: pathId,
      label: node.char,
      isEnd: node.isEndOfWord,
      wordLabel: node.isEndOfWord ? prefix : undefined,
      depth,
      children,
      leafUnits,
    };
  }

  const tree = measure(root, "root", "", 0);
  const unitW = 68;
  const levelH = 74;
  const totalWidth = Math.max(560, tree.leafUnits * unitW + 40);
  let maxDepth = 0;

  const nodes: VisualTrieNode[] = [];
  const edges: VisualTrieEdge[] = [];

  function assign(m: Measured, leftX: number, rightX: number) {
    maxDepth = Math.max(maxDepth, m.depth);
    const x = (leftX + rightX) / 2;
    const y = 38 + m.depth * levelH;
    nodes.push({
      id: m.id,
      label: m.label,
      x,
      y,
      isEnd: m.isEnd,
      wordLabel: m.wordLabel,
    });

    let cursorX = leftX;
    for (const child of m.children) {
      const childSpan = ((rightX - leftX) * child.leafUnits) / m.leafUnits;
      edges.push({ from: m.id, to: child.id });
      assign(child, cursorX, cursorX + childSpan);
      cursorX += childSpan;
    }
  }

  assign(tree, 20, totalWidth - 20);
  return {
    nodes,
    edges,
    width: totalWidth,
    height: Math.max(260, (maxDepth + 1) * levelH + 26),
  };
}

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

export default function TrieVisualizer() {
  const [mode, setMode] = useState<"guided" | "playground">("guided");

  // Guided animation state
  const [step, setStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [stepDelayMs, setStepDelayMs] = useState(1900);
  const current = GUIDED_STEPS[step];

  const [cursorPos, setCursorPos] = useState<Point>(() => ({
    x: GUIDED_NODES[GUIDED_STEPS[0].cursorNode].x,
    y: GUIDED_NODES[GUIDED_STEPS[0].cursorNode].y,
  }));
  const liveCursorRef = useRef<Point>({
    x: GUIDED_NODES[GUIDED_STEPS[0].cursorNode].x,
    y: GUIDED_NODES[GUIDED_STEPS[0].cursorNode].y,
  });

  const isFinished = step >= GUIDED_STEPS.length - 1;
  const activePlaying = mode === "guided" && isPlaying && !isFinished;

  useEffect(() => {
    if (mode !== "guided") return;
    const from = { ...liveCursorRef.current };
    const targetNode = GUIDED_NODES[current.cursorNode];
    const to = { x: targetNode.x, y: targetNode.y };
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
  }, [mode, current.cursorNode]);

  useEffect(() => {
    if (!activePlaying) return;
    const timer = setTimeout(() => {
      setStep((prev) => Math.min(prev + 1, GUIDED_STEPS.length - 1));
    }, stepDelayMs);
    return () => clearTimeout(timer);
  }, [activePlaying, step, stepDelayMs]);

  // Interactive Playground state
  const [playRoot, setPlayRoot] = useState<PlayNode>(() => buildInitialPlayTrie());
  const [inputWord, setInputWord] = useState("ca");
  const [playPathIds, setPlayPathIds] = useState<string[]>(["root", "root-c", "root-c-a"]);
  const [playFeedback, setPlayFeedback] = useState<string>(
    'Prefix "ca" exists — autocomplete suggestions: car, card, care, cat',
  );
  const [playTone, setPlayTone] = useState<"emerald" | "blue" | "amber">("blue");

  const playLayout = layoutPlayTrie(playRoot);
  const playNodeMap = new Map(playLayout.nodes.map((n) => [n.id, n]));

  const allWords: string[] = [];
  collectWords(playRoot, "", allWords);

  function sanitizeInput(val: string): string {
    return val.toLowerCase().replace(/[^a-z]/g, "").slice(0, 10);
  }

  function traceInputPath(root: PlayNode, word: string): { pathIds: string[]; lastNode: PlayNode | null } {
    const pathIds = ["root"];
    let curr: PlayNode = root;
    let id = "root";
    for (const ch of word) {
      const next = curr.children.get(ch);
      if (!next) return { pathIds, lastNode: null };
      id = `${id}-${ch}`;
      pathIds.push(id);
      curr = next;
    }
    return { pathIds, lastNode: curr };
  }

  function handlePlayAction(action: "insert" | "search" | "prefix" | "delete") {
    const clean = sanitizeInput(inputWord);
    if (!clean) {
      setPlayFeedback("Enter 1–10 lowercase letters (a–z).");
      setPlayTone("amber");
      return;
    }

    if (action === "insert") {
      const nextRoot = clonePlayTrie(playRoot);
      insertIntoPlayTrie(nextRoot, clean);
      const { pathIds } = traceInputPath(nextRoot, clean);
      setPlayRoot(nextRoot);
      setPlayPathIds(pathIds);
      setPlayFeedback(`Inserted "${clean}" (${clean.length} steps, marked isEndOfWord = true).`);
      setPlayTone("emerald");
      return;
    }

    if (action === "delete") {
      const nextRoot = clonePlayTrie(playRoot);
      const { lastNode } = traceInputPath(nextRoot, clean);
      if (!lastNode || !lastNode.isEndOfWord) {
        setPlayPathIds(["root"]);
        setPlayFeedback(`Cannot delete "${clean}" — not stored as a complete word.`);
        setPlayTone("amber");
        return;
      }
      deleteFromPlayTrie(nextRoot, clean, 0);
      setPlayRoot(nextRoot);
      setPlayPathIds(["root"]);
      setPlayFeedback(`Deleted "${clean}" and pruned any unused child nodes!`);
      setPlayTone("blue");
      return;
    }

    const { pathIds, lastNode } = traceInputPath(playRoot, clean);
    setPlayPathIds(pathIds);

    if (action === "search") {
      if (lastNode && lastNode.isEndOfWord) {
        setPlayFeedback(`search("${clean}") → true (exact word exists!).`);
        setPlayTone("emerald");
      } else if (lastNode) {
        setPlayFeedback(
          `search("${clean}") → false ("${clean}" exists only as a prefix, isEndOfWord = false).`,
        );
        setPlayTone("amber");
      } else {
        setPlayFeedback(`search("${clean}") → false (branch broke before finishing "${clean}").`);
        setPlayTone("amber");
      }
      return;
    }

    // prefix / autocomplete
    if (!lastNode) {
      setPlayFeedback(`startsWith("${clean}") → false (0 matching words).`);
      setPlayTone("amber");
    } else {
      const matches: string[] = [];
      collectWords(lastNode, clean, matches);
      setPlayFeedback(
        `startsWith("${clean}") → true • Autocomplete (${matches.length}): ${matches.join(", ")}`,
      );
      setPlayTone("blue");
    }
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
    setStepDelayMs((prev) => (prev === 2400 ? 1900 : prev === 1900 ? 1150 : 2400));
  }

  const speedLabel = stepDelayMs === 2400 ? "0.75x" : stepDelayMs === 1900 ? "1x" : "1.6x";

  return (
    <div className="my-8 rounded-xl border border-(--border) bg-(--bg-2) p-5 md:p-6">
      {/* Mode Switcher + Header */}
      <div className="flex flex-col gap-3 border-b border-(--border) pb-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="text-[10px] font-mono uppercase tracking-[0.12em] text-(--text-3)">
            {mode === "guided"
              ? `Animated Trie Trace • Step ${step + 1} / ${GUIDED_STEPS.length}`
              : `Interactive Trie Playground • ${allWords.length} Words Stored`}
          </div>
          <div className="mt-1 text-[16px] font-semibold tracking-[-0.01em] text-(--text)">
            {mode === "guided" ? current.title : "Insert, Search & Autocomplete Live"}
          </div>
        </div>

        <div className="inline-flex rounded-lg border border-(--border) bg-(--bg) p-1 text-[11px] font-mono">
          <button
            type="button"
            onClick={() => setMode("guided")}
            className={`rounded-md px-3 py-1 transition-colors cursor-pointer ${
              mode === "guided"
                ? "bg-(--text) text-(--bg) font-semibold"
                : "text-(--text-2) hover:text-(--text)"
            }`}
          >
            Guided Animation
          </button>
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setMode("playground");
            }}
            className={`rounded-md px-3 py-1 transition-colors cursor-pointer ${
              mode === "playground"
                ? "bg-(--text) text-(--bg) font-semibold"
                : "text-(--text-2) hover:text-(--text)"
            }`}
          >
            Live Playground
          </button>
        </div>
      </div>

      {mode === "guided" ? (
        <>
          {/* Guided Playback Controls */}
          <div className="mt-4 flex flex-wrap items-center gap-2">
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
                setStep((s) => Math.min(GUIDED_STEPS.length - 1, s + 1));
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
                current.statusTone === "emerald"
                  ? "border-emerald-300 bg-emerald-50 text-emerald-700"
                  : current.statusTone === "amber"
                    ? "border-amber-300 bg-amber-50 text-amber-800"
                    : "border-blue-300 bg-blue-50 text-blue-700"
              }`}
            >
              {current.statusBadge}
            </span>
          </div>

          {/* Guided Split View */}
          <div className="mt-4 grid grid-cols-1 gap-5 lg:grid-cols-12">
            <div className="lg:col-span-8 rounded-xl border border-(--border) bg-[#fafafa] p-3">
              <svg viewBox="0 0 680 396" className="w-full h-auto" role="img" aria-label="Animated Trie visualization">
                {/* Edges */}
                {GUIDED_EDGES.map(([fromId, toId]) => {
                  if (!current.visibleNodes.includes(fromId) || !current.visibleNodes.includes(toId)) {
                    return null;
                  }
                  const a = GUIDED_NODES[fromId];
                  const b = GUIDED_NODES[toId];
                  const inPath =
                    current.highlightPath.includes(fromId) && current.highlightPath.includes(toId);
                  return (
                    <line
                      key={`${fromId}-${toId}`}
                      x1={a.x}
                      y1={a.y}
                      x2={b.x}
                      y2={b.y}
                      stroke={
                        inPath
                          ? current.statusTone === "amber"
                            ? "#d97706"
                            : "#2563eb"
                          : "#d4d4d8"
                      }
                      strokeWidth={inPath ? 3 : 2}
                    />
                  );
                })}

                {/* Smooth Gliding Focus Ring */}
                <circle
                  cx={cursorPos.x}
                  cy={cursorPos.y}
                  r="27"
                  fill="none"
                  stroke={current.statusTone === "amber" ? "#d97706" : "#2563eb"}
                  strokeWidth="2.5"
                  strokeDasharray="5 3"
                />

                {/* Nodes */}
                {current.visibleNodes.map((id) => {
                  const n = GUIDED_NODES[id];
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
                    stroke = current.statusTone === "amber" ? "#d97706" : "#2563eb";
                    textColor = current.statusTone === "amber" ? "#92400e" : "#1e40af";
                  } else if (id === "root") {
                    fill = "#18181b";
                    stroke = "#18181b";
                    textColor = "#ffffff";
                  }

                  return (
                    <g key={id} transform={`translate(${n.x}, ${n.y})`}>
                      {isEnd && (
                        <circle
                          r="23"
                          fill="none"
                          stroke="#10b981"
                          strokeWidth="1.75"
                        />
                      )}
                      <circle
                        r={id === "root" ? 21 : 18}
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
                      {isEnd && n.wordLabel && (
                        <text
                          y="34"
                          textAnchor="middle"
                          fontFamily="ui-monospace, Menlo, monospace"
                          fontSize="11"
                          fontWeight="700"
                          fill="#047857"
                        >
                          &quot;{n.wordLabel}&quot;
                        </text>
                      )}
                    </g>
                  );
                })}
              </svg>

              <div className="mt-2 flex flex-wrap items-center justify-center gap-4 border-t border-zinc-200 pt-2.5 text-[11px] font-mono text-zinc-600">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full border-2 border-blue-600 bg-blue-50" /> Traversed Prefix
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full border-2 border-emerald-500 bg-emerald-50" /> isEndOfWord = true
                </span>
              </div>
            </div>

            {/* Code Trace Side Panel */}
            <div className="lg:col-span-4 flex flex-col justify-between gap-4 rounded-xl border border-(--border) bg-(--bg) p-4">
              <div>
                <div className="text-[10px] font-mono uppercase tracking-[0.1em] text-(--text-3)">
                  Java Trie Loop
                </div>
                <div className="mt-2 overflow-x-auto rounded-lg bg-[#111111] p-2.5 font-mono text-[10.5px] leading-[1.7]">
                  {JAVA_TRACE_LINES.map((line, i) => {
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

              <div className="border-t border-(--border) pt-3 text-[12px] leading-[1.6] text-(--text-2)">
                {current.description}
              </div>
            </div>
          </div>

          {/* Step Dots */}
          <div className="mt-4 flex flex-wrap items-center gap-1.5">
            {GUIDED_STEPS.map((s, idx) => (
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
        </>
      ) : (
        /* Live Interactive Playground */
        <div className="mt-4 space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <input
              type="text"
              value={inputWord}
              onChange={(e) => setInputWord(sanitizeInput(e.target.value))}
              placeholder="e.g. cart, ca, dog"
              aria-label="Word or prefix for Trie playground"
              className="w-44 rounded-lg border border-(--border-strong) bg-(--bg) px-3 py-1.5 font-mono text-[13px] text-(--text) focus:outline-none focus:ring-2 focus:ring-(--text)"
            />
            <button
              type="button"
              onClick={() => handlePlayAction("insert")}
              className="rounded-lg bg-(--text) px-3 py-1.5 font-mono text-[11px] font-medium text-(--bg) hover:opacity-90 cursor-pointer"
            >
              Insert
            </button>
            <button
              type="button"
              onClick={() => handlePlayAction("search")}
              className="rounded-lg border border-(--border) bg-(--bg) px-3 py-1.5 font-mono text-[11px] text-(--text-2) hover:border-(--border-strong) hover:text-(--text) cursor-pointer"
            >
              Search Exact
            </button>
            <button
              type="button"
              onClick={() => handlePlayAction("prefix")}
              className="rounded-lg border border-(--border) bg-(--bg) px-3 py-1.5 font-mono text-[11px] text-(--text-2) hover:border-(--border-strong) hover:text-(--text) cursor-pointer"
            >
              Autocomplete
            </button>
            <button
              type="button"
              onClick={() => handlePlayAction("delete")}
              className="rounded-lg border border-(--border) bg-(--bg) px-3 py-1.5 font-mono text-[11px] text-(--text-2) hover:border-red-400 hover:text-red-600 cursor-pointer"
            >
              Delete
            </button>
            <button
              type="button"
              onClick={() => {
                setPlayRoot(buildInitialPlayTrie());
                setInputWord("ca");
                setPlayPathIds(["root", "root-c", "root-c-a"]);
                setPlayFeedback('Reset Trie to ["car", "card", "care", "cat", "dog", "dot"].');
                setPlayTone("blue");
              }}
              className="ml-auto rounded-lg border border-(--border) bg-(--bg) px-2.5 py-1.5 font-mono text-[11px] text-(--text-3) hover:text-(--text) cursor-pointer"
            >
              Reset Words
            </button>
          </div>

          {/* Feedback Banner */}
          <div
            className={`rounded-lg border px-3.5 py-2.5 font-mono text-[12px] ${
              playTone === "emerald"
                ? "border-emerald-300 bg-emerald-50 text-emerald-800"
                : playTone === "amber"
                  ? "border-amber-300 bg-amber-50 text-amber-900"
                  : "border-blue-300 bg-blue-50 text-blue-800"
            }`}
          >
            {playFeedback}
          </div>

          {/* Dynamic Trie SVG */}
          <div className="overflow-x-auto rounded-xl border border-(--border) bg-[#fafafa] p-3">
            <svg
              viewBox={`0 0 ${playLayout.width} ${playLayout.height}`}
              className="mx-auto w-full max-w-[760px] h-auto"
              role="img"
              aria-label="Live Interactive Trie Canvas"
            >
              {playLayout.edges.map(({ from, to }) => {
                const a = playNodeMap.get(from);
                const b = playNodeMap.get(to);
                if (!a || !b) return null;
                const active = playPathIds.includes(from) && playPathIds.includes(to);
                return (
                  <line
                    key={`${from}->${to}`}
                    x1={a.x}
                    y1={a.y}
                    x2={b.x}
                    y2={b.y}
                    stroke={active ? "#2563eb" : "#d4d4d8"}
                    strokeWidth={active ? 3 : 2}
                  />
                );
              })}

              {playLayout.nodes.map((node) => {
                const inPath = playPathIds.includes(node.id);
                const isRoot = node.id === "root";
                let fill = "#ffffff";
                let stroke = "#18181b";
                let textColor = "#18181b";

                if (node.isEnd) {
                  fill = "#ecfdf5";
                  stroke = "#10b981";
                  textColor = "#065f46";
                } else if (inPath && !isRoot) {
                  fill = "#eff6ff";
                  stroke = "#2563eb";
                  textColor = "#1e40af";
                } else if (isRoot) {
                  fill = "#18181b";
                  stroke = "#18181b";
                  textColor = "#ffffff";
                }

                return (
                  <g key={node.id} transform={`translate(${node.x}, ${node.y})`}>
                    {node.isEnd && <circle r="21" fill="none" stroke="#10b981" strokeWidth="1.5" />}
                    <circle
                      r={isRoot ? 19 : 16}
                      fill={fill}
                      stroke={stroke}
                      strokeWidth={inPath ? 2.75 : 1.75}
                    />
                    <text
                      textAnchor="middle"
                      dominantBaseline="central"
                      fontFamily="ui-monospace, Menlo, monospace"
                      fontSize={isRoot ? "10" : "14"}
                      fontWeight="700"
                      fill={textColor}
                    >
                      {node.label}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono text-(--text-3)">
            <span>STORED WORDS:</span>
            {allWords.map((w) => (
              <button
                key={w}
                type="button"
                onClick={() => setInputWord(w)}
                className="rounded border border-(--border) bg-(--bg) px-2 py-0.5 text-(--text-2) hover:border-(--border-strong) hover:text-(--text) cursor-pointer"
              >
                {w}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
