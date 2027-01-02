"use client";

import { useEffect, useState } from "react";

const NUMS = [1, 1, 1, 2, 2, 3, 4, 4, 4, 4] as const;
const K = 2;

const CODE_LINES = [
  "Map<Integer, Integer> count = new HashMap<>();",
  "for (int num : nums)",
  "    count.put(num, count.getOrDefault(num, 0) + 1);",
  "List<int[]> arr = new ArrayList<>();",
  "for (Map.Entry<Integer, Integer> entry : count.entrySet())",
  "    arr.add(new int[] {entry.getValue(), entry.getKey()});",
  "arr.sort((a, b) -> b[0] - a[0]);",
  "int[] res = new int[k];",
  "for (int i = 0; i < k; i++)",
  "    res[i] = arr.get(i)[1];",
  "return res;",
];

type PairItem = { freq: number; num: number };

type VisualStep = {
  title: string;
  description: string;
  activeLine: number;
  scanIndex: number; // -1 when not scanning nums
  counts: Record<number, number>;
  arr: PairItem[];
  sorted: boolean;
  highlightArrIdx: number[];
  res: Array<number | null>;
  activeResIdx: number;
  badge: string;
};

const STEPS: VisualStep[] = [
  {
    title: "01 • Initialize Empty HashMap count",
    description:
      "Start with nums = [1, 1, 1, 2, 2, 3, 4, 4, 4, 4] and k = 2. We first allocate an empty HashMap to count occurrences.",
    activeLine: 1,
    scanIndex: -1,
    counts: {},
    arr: [],
    sorted: false,
    highlightArrIdx: [],
    res: [],
    activeResIdx: -1,
    badge: "Setup",
  },
  {
    title: "02 • Count 1s & 2s (Indexes 0..4)",
    description:
      "Loop through nums: three 1s give count.put(1, 3), and two 2s give count.put(2, 2) using getOrDefault(num, 0) + 1.",
    activeLine: 3,
    scanIndex: 4,
    counts: { 1: 3, 2: 2 },
    arr: [],
    sorted: false,
    highlightArrIdx: [],
    res: [],
    activeResIdx: -1,
    badge: "count = {1:3, 2:2}",
  },
  {
    title: "03 • Finish Counting 3 & 4 (Indexes 5..9)",
    description:
      "Number 3 appears once, and number 4 appears four times at the end. Notice the highest-frequency element (4) came LAST in nums!",
    activeLine: 3,
    scanIndex: 9,
    counts: { 1: 3, 2: 2, 3: 1, 4: 4 },
    arr: [],
    sorted: false,
    highlightArrIdx: [],
    res: [],
    activeResIdx: -1,
    badge: "Counting Complete ✓",
  },
  {
    title: "04 • Pack [freq, num] Pairs into List<int[]> arr",
    description:
      "We iterate count.entrySet() and convert each map entry into a 2-element int array: index [0] is frequency (entry.getValue()), index [1] is the number (entry.getKey()).",
    activeLine: 6,
    scanIndex: -1,
    counts: { 1: 3, 2: 2, 3: 1, 4: 4 },
    arr: [
      { freq: 3, num: 1 },
      { freq: 2, num: 2 },
      { freq: 1, num: 3 },
      { freq: 4, num: 4 },
    ],
    sorted: false,
    highlightArrIdx: [0, 1, 2, 3],
    res: [],
    activeResIdx: -1,
    badge: "4 pairs packed",
  },
  {
    title: "05 • Sort Descending by Frequency: (a, b) -> b[0] - a[0]",
    description:
      "Comparator compares b[0] - a[0] (index 0 = frequency). [4, 4] rises to index 0, [3, 1] sits at index 1, and lower frequencies drop to the bottom!",
    activeLine: 7,
    scanIndex: -1,
    counts: { 1: 3, 2: 2, 3: 1, 4: 4 },
    arr: [
      { freq: 4, num: 4 },
      { freq: 3, num: 1 },
      { freq: 2, num: 2 },
      { freq: 1, num: 3 },
    ],
    sorted: true,
    highlightArrIdx: [0, 1],
    res: [],
    activeResIdx: -1,
    badge: "Sorted Descending ✓",
  },
  {
    title: "06 • Extract Top k=2 Keys via arr.get(i)[1]",
    description:
      "Allocate int[] res = new int[2]. At i = 0, take arr.get(0)[1] = 4. At i = 1, take arr.get(1)[1] = 1. Watch that we read index [1] (the key), not [0] (the frequency)!",
    activeLine: 10,
    scanIndex: -1,
    counts: { 1: 3, 2: 2, 3: 1, 4: 4 },
    arr: [
      { freq: 4, num: 4 },
      { freq: 3, num: 1 },
      { freq: 2, num: 2 },
      { freq: 1, num: 3 },
    ],
    sorted: true,
    highlightArrIdx: [0, 1],
    res: [4, 1],
    activeResIdx: 1,
    badge: "return [4, 1] ✓",
  },
];

export default function TopKFrequentVisualizer() {
  const [step, setStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [stepDelayMs, setStepDelayMs] = useState(2100);

  const isFinished = step >= STEPS.length - 1;
  const activePlaying = isPlaying && !isFinished;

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
    setStepDelayMs((prev) => (prev === 2700 ? 2100 : prev === 2100 ? 1200 : 2700));
  }

  const speedLabel = stepDelayMs === 2700 ? "0.75x" : stepDelayMs === 2100 ? "1x" : "1.7x";

  return (
    <div className="my-8 rounded-xl border border-(--border) bg-(--bg-2) p-5 md:p-6">
      {/* Header + Controls */}
      <div className="flex flex-col gap-3 border-b border-(--border) pb-4 md:flex-row md:items-center md:justify-between">
        <div>
          <div className="text-[10px] font-mono uppercase tracking-[0.12em] text-(--text-3)">
            LeetCode #347 Visual Trace • Step {step + 1} / {STEPS.length}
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
          >
            {speedLabel}
          </button>
        </div>
      </div>

      {/* Input Array Strip */}
      <div className="mt-4 rounded-xl border border-(--border) bg-(--bg) p-4">
        <div className="flex items-center justify-between text-[11px] font-mono text-(--text-3)">
          <span>INPUT: int[] nums (k = {K})</span>
          <span className="font-bold text-(--text)">{current.badge}</span>
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          {NUMS.map((val, idx) => {
            const isScanned = current.scanIndex >= idx;
            const isCurrentCursor = current.scanIndex === idx;
            return (
              <div
                key={idx}
                className={`flex h-10 w-10 flex-col items-center justify-center rounded-lg border font-mono text-[14px] font-bold transition-all duration-300 ${
                  isCurrentCursor
                    ? "border-blue-600 bg-blue-50 text-blue-700 scale-105 shadow-xs"
                    : isScanned
                      ? "border-emerald-500 bg-emerald-50 text-emerald-800"
                      : "border-(--border) bg-(--bg-2) text-(--text-2)"
                }`}
              >
                {val}
              </div>
            );
          })}
        </div>
      </div>

      {/* Middle Interactive Grid: HashMap + List<int[]> + Code Trace */}
      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* Data Structures View */}
        <div className="lg:col-span-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {/* HashMap count */}
          <div className="rounded-xl border border-(--border) bg-(--bg) p-4">
            <div className="text-[10px] font-mono uppercase tracking-[0.1em] text-(--text-3)">
              Map&lt;Integer, Integer&gt; count
            </div>
            <div className="mt-3 space-y-2.5">
              {Object.keys(current.counts).length === 0 ? (
                <div className="rounded-lg border border-dashed border-(--border) py-6 text-center font-mono text-[11px] text-(--text-3)">
                  Empty &#123;&#125;
                </div>
              ) : (
                Object.entries(current.counts).map(([numKey, freq]) => (
                  <div key={numKey} className="space-y-1">
                    <div className="flex items-center justify-between font-mono text-[12px]">
                      <span className="font-semibold text-(--text)">key: {numKey}</span>
                      <span className="text-blue-600 font-bold">freq: {freq}</span>
                    </div>
                    <div className="h-2.5 w-full overflow-hidden rounded-full bg-(--bg-2)">
                      <div
                        className="h-full rounded-full bg-blue-500 transition-all duration-500"
                        style={{ width: `${(freq / 4) * 100}%` }}
                      />
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* List<int[]> arr + Output res */}
          <div className="flex flex-col justify-between gap-4 rounded-xl border border-(--border) bg-(--bg) p-4">
            <div>
              <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.1em] text-(--text-3)">
                <span>List&lt;int[]&gt; arr ([freq, num])</span>
                {current.sorted && <span className="text-emerald-600 font-bold">SORTED</span>}
              </div>

              <div className="mt-3 space-y-2">
                {current.arr.length === 0 ? (
                  <div className="rounded-lg border border-dashed border-(--border) py-6 text-center font-mono text-[11px] text-(--text-3)">
                    Not created yet
                  </div>
                ) : (
                  current.arr.map((pair, idx) => {
                    const isPicked = current.sorted && idx < K;
                    return (
                      <div
                        key={pair.num}
                        className={`flex items-center justify-between rounded-lg border px-3 py-2 font-mono text-[12px] transition-all duration-500 ${
                          isPicked
                            ? "border-emerald-500 bg-emerald-50 text-emerald-900 font-bold"
                            : "border-(--border) bg-(--bg-2) text-(--text-2)"
                        }`}
                      >
                        <span>
                          [{idx}] → &#123;freq={pair.freq}, num={pair.num}&#125;
                        </span>
                        {isPicked && <span className="text-[10px] text-emerald-700">TOP {idx + 1}</span>}
                      </div>
                    );
                  })
                )}
              </div>
            </div>

            {/* Output int[] res */}
            <div className="border-t border-(--border) pt-3">
              <div className="text-[10px] font-mono uppercase tracking-[0.1em] text-(--text-3)">
                int[] res = new int[{K}]
              </div>
              <div className="mt-2 flex items-center gap-2">
                {current.res.length === 0 ? (
                  <span className="font-mono text-[11px] text-(--text-3)">Waiting for sort...</span>
                ) : (
                  current.res.map((val, idx) => (
                    <div
                      key={idx}
                      className="flex h-10 w-12 items-center justify-center rounded-lg border-2 border-emerald-500 bg-emerald-50 font-mono text-[16px] font-bold text-emerald-800"
                    >
                      {val}
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Exact User Java Code Trace */}
        <div className="lg:col-span-5 rounded-xl border border-(--border) bg-(--bg) p-4">
          <div className="text-[10px] font-mono uppercase tracking-[0.1em] text-(--text-3)">
            Your Java Method (Live Line Trace)
          </div>
          <div className="mt-2 overflow-x-auto rounded-lg bg-[#111111] p-3 font-mono text-[10.5px] leading-[1.75]">
            {CODE_LINES.map((line, i) => {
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
      </div>

      {/* Narration + Progress Dots */}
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
