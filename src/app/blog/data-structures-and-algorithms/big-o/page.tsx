"use client";

import Image from "next/image";
import ArticleAside from "@/components/ArticleAside";
import ArticleDescription from "@/components/ArticleDescription";
import ArticleTitle from "@/components/ArticleTitle";
import Aside from "@/components/Aside";
import Author from "@/components/Author";
import BulletList from "@/components/BulletList";
import Pointer from "@/components/Pointer";
import { useEffect, useState, useRef } from "react";
import {
  breadcrumbs,
  calloutBigO,
  calloutWorstCaseMyth,
  date,
  omegaThetaBigOCode,
  spaceTradeOffCode,
  tableOfContent,
  timeComplexityCode,
} from "./data";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleMeta from "@/components/ArticleMeta";
import Checklist from "@/components/Checklist";
import Code from "@/components/Code";
import Note from "@/components/Note";
import Callout from "@/components/Callout";
import CodeBlock from "@/components/CodeBlock";

export default function BigONotationPage() {
  const [activeId, setActiveId] = useState(tableOfContent[0]?.id);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!contentRef.current) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-20% 0px -60% 0px", threshold: 0.1 },
    );

    const headings = contentRef.current.querySelectorAll("h2[id]");
    headings.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-12">
      <section className="border-b pb-10 pt-8 md:pb-14 md:pt-10 lg:pt-12 border-(--border)">
        <Breadcrumb data={breadcrumbs} />
        <div className="mt-8 grid grid-cols-12 gap-0">
          <div className="col-span-12 lg:col-span-8">
            <ArticleMeta
              date={date}
              text="DSA in Java • Complexity Analysis"
              timeToRead="08 MINS"
            />
            <ArticleTitle title="Big O Notation in Java: Time, Space &amp; Bounds" />
            <ArticleDescription
              content="A beginner-friendly introduction to Big O in Java. Learn how to compare two algorithms mathematically using Time and Space Complexity—and master Omega (Ω), Theta (Θ), and Big O (O)."
            />
            <Author date={date} />
          </div>
          <ArticleAside
            tableOfContent={tableOfContent}
            tags={["DSA", "Java", "Big O", "Time Complexity", "Space Complexity", "Interviews"]}
          />
        </div>
      </section>

      <div className="grid grid-cols-12 gap-0">
        <main
          ref={contentRef}
          className="col-span-12 lg:col-span-8 lg:border-r lg:pr-10 pb-16 border-(--border)"
        >
          {/* Intro */}
          <div className="prose max-w-none pt-8">
            <p className="main-content">
              When learning Data Structures and Algorithms (DSA), <strong>Big O Notation</strong> is the single most
              important foundation you will encounter—and you are almost guaranteed to be asked about it in every
              coding interview.
            </p>
            <p className="main-content">
              Suppose you have two pieces of Java code—<strong>Code 1</strong> and <strong>Code 2</strong>—that
              accomplish the exact same task. How do you decide which one is better?
            </p>
          </div>

          <Image
            src="/images/big-o-time-vs-space.svg"
            alt="Big O Notation: Time Complexity vs Space Complexity"
            width={1280}
            height={720}
            sizes="(max-width: 768px) 100vw, 800px"
            className="image"
          />

          {/* Section 01: What is Big O? */}
          <Pointer {...tableOfContent[0]} />
          <p className="content">
            Different metrics tell you different things when comparing Code 1 and Code 2:
          </p>

          <BulletList
            title="Ways to Compare Code 1 vs. Code 2"
            list={[
              <>
                <strong>Readability:</strong> Code 1 might have clearer variable names and formatting—easier for a team
                to maintain.
              </>,
              <>
                <strong>Conciseness:</strong> Code 2 might solve the problem in 3 short lines instead of 20.
              </>,
              <>
                <strong>Efficiency (Big O):</strong> Big O compares Code 1 and Code 2 <strong>mathematically</strong>{" "}
                by how efficiently they run and use memory as the input grows.
              </>,
            ]}
          />

          <Callout data={calloutBigO} />

          {/* Section 02: Time Complexity */}
          <Pointer {...tableOfContent[1]} />
          <p className="content">
            Imagine grabbing a stopwatch. You run <strong>Code 1</strong> and stop the clock at{" "}
            <strong>15 seconds</strong>. You reset the stopwatch, run <strong>Code 2</strong>, and it takes a full{" "}
            <strong>60 seconds</strong>. Naturally, Code 1 seems much better.
          </p>
          <p className="content">
            Now suppose you take the exact same Code 2 and run it on a newer computer that is <strong>2× faster</strong>—now
            Code 2 finishes in 30 seconds (or 10 seconds on a machine 6× faster). Did Code 2 magically become better
            code? No—only the hardware changed!
          </p>

          {/* Visual Blueprint: Stopwatch vs Operations */}
          <div className="my-8 rounded-xl border bg-(--bg-2) p-6 border-(--border)">
            <div className="text-[11px] font-mono tracking-[0.1em] text-(--text-3) uppercase">
              Architecture Blueprint • Why Seconds Lie &amp; Operations Tell the Truth
            </div>
            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="rounded-lg border bg-(--bg) p-4 border-(--border)">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] tracking-[0.08em] text-rose-500 uppercase">
                    Wall-Clock Stopwatch ✘
                  </span>
                  <span className="font-mono text-[10px] text-(--text-3)">Hardware Dependent</span>
                </div>
                <div className="mt-3 space-y-2 font-mono text-[12px] text-(--text-2)">
                  <div className="flex justify-between rounded bg-(--bg-2) px-3 py-1.5">
                    <span>Code 1 (Old Laptop)</span>
                    <span className="font-semibold text-(--text)">15 sec</span>
                  </div>
                  <div className="flex justify-between rounded bg-(--bg-2) px-3 py-1.5">
                    <span>Code 2 (Old Laptop)</span>
                    <span className="font-semibold text-(--text)">60 sec</span>
                  </div>
                  <div className="flex justify-between rounded bg-(--bg-2) px-3 py-1.5">
                    <span>Code 2 (4× Faster CPU)</span>
                    <span className="font-semibold text-(--text)">15 sec!</span>
                  </div>
                </div>
              </div>

              <div className="rounded-lg border-2 border-(--text) bg-(--bg) p-4 shadow-xs">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] tracking-[0.08em] text-emerald-500 uppercase">
                    Operation Counting ✔
                  </span>
                  <span className="font-mono text-[10px] text-(--text-3)">Pure Math</span>
                </div>
                <div className="mt-3 space-y-2 font-mono text-[12px] text-(--text-2)">
                  <div className="flex justify-between rounded bg-(--bg-2) px-3 py-1.5">
                    <span>sumFast(1,000,000)</span>
                    <span className="font-semibold text-(--text)">1 op • O(1)</span>
                  </div>
                  <div className="flex justify-between rounded bg-(--bg-2) px-3 py-1.5">
                    <span>sumLoop(1,000,000)</span>
                    <span className="font-semibold text-(--text)">1,000,000 ops • O(n)</span>
                  </div>
                  <div className="rounded border border-dashed border-(--border-strong) px-3 py-1.5 text-[11px] text-(--text-3) text-center">
                    Same operation count on ANY computer!
                  </div>
                </div>
              </div>
            </div>
          </div>

          <p className="content">
            That is why <strong>Time Complexity is measured in the number of operations</strong> an algorithm takes—not
            seconds on a clock. Look at these two Java methods that both sum numbers from <Code code="1" /> to{" "}
            <Code code="n" />:
          </p>

          <CodeBlock
            filename="SumComparison.java"
            code={timeComplexityCode}
            langLabel="Java"
          />

          {/* Section 03: Space Complexity */}
          <Pointer {...tableOfContent[2]} />
          <p className="content">
            Speed is not the whole story. Alongside time complexity, we also measure{" "}
            <strong>Space Complexity</strong>—how much extra memory (RAM) your code allocates while running.
          </p>
          <p className="content">
            Often, <strong>Code 1</strong> runs super fast because it stores a helper lookup table in memory, while{" "}
            <strong>Code 2</strong> runs slower but uses almost no extra memory. In an interview, after asking for
            time complexity, interviewers very commonly follow up with:{" "}
            <em>&ldquo;What if memory space is our top priority—how would you optimize it then?&rdquo;</em>
          </p>

          <CodeBlock
            filename="DuplicateCheck.java"
            code={spaceTradeOffCode}
            langLabel="Java"
          />

          <BulletList
            title="Understanding the Time vs. Space Trade-Off"
            list={[
              <>
                <strong><Code code="hasDuplicateFast" /> (<Code code="O(n)" /> Time, <Code code="O(n)" /> Space):</strong>{" "}
                Checks duplicates in a single pass, at the cost of storing up to <Code code="n" /> elements inside a{" "}
                <Code code="HashSet" />.
              </>,
              <>
                <strong><Code code="hasDuplicateLowMemory" /> (<Code code="O(n²)" /> Time, <Code code="O(1)" /> Space):</strong>{" "}
                Takes much longer on huge arrays, but allocates zero extra collections in memory.
              </>,
            ]}
          />

          {/* Section 04: Omega, Theta & Big O */}
          <Pointer {...tableOfContent[3]} />
          <p className="content">
            When analyzing algorithms, you will encounter three Greek letters that describe three different scenarios:{" "}
            <strong>Ω (Omega)</strong>, <strong>Θ (Theta)</strong>, and <strong>O (Omicron — better known as Big O)</strong>.
          </p>
          <p className="content">
            Imagine searching through a 7-item Java array <Code code="{1, 2, 3, 4, 5, 6, 7}" /> using a{" "}
            <Code code="for" /> loop from left to right:
          </p>

          {/* Visual Blueprint: Array [1..7] Best/Average/Worst */}
          <div className="my-8 rounded-xl border bg-(--bg-2) p-6 border-(--border)">
            <div className="text-[11px] font-mono tracking-[0.1em] text-(--text-3) uppercase">
              Architecture Blueprint • Searching [1, 2, 3, 4, 5, 6, 7] with a For Loop
            </div>

            <div className="mt-6 grid grid-cols-7 gap-2">
              {[1, 2, 3, 4, 5, 6, 7].map((val) => {
                const isBest = val === 1;
                const isAvg = val === 4;
                const isWorst = val === 7;
                return (
                  <div
                    key={val}
                    className={`rounded-lg border p-2.5 text-center font-mono ${
                      isBest || isAvg || isWorst
                        ? "border-2 border-(--text) bg-(--bg) shadow-xs"
                        : "border-(--border) bg-(--bg)/60 text-(--text-3)"
                    }`}
                  >
                    <div className="text-[16px] font-semibold text-(--text)">
                      {val}
                    </div>
                    <div className="mt-1 text-[9px] text-(--text-3)">
                      idx {val - 1}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-3">
              <div className="rounded-lg border bg-(--bg) p-3.5 border-(--border)">
                <div className="font-mono text-[11px] font-semibold text-emerald-500">
                  Ω (Omega) • Best Case
                </div>
                <div className="mt-1 text-[13px] text-(--text-2)">
                  Searching for <Code code="1" />: found on the very first check (1 step).
                </div>
              </div>
              <div className="rounded-lg border bg-(--bg) p-3.5 border-(--border)">
                <div className="font-mono text-[11px] font-semibold text-amber-500">
                  Θ (Theta) • Average Case
                </div>
                <div className="mt-1 text-[13px] text-(--text-2)">
                  Searching for <Code code="4" />: found right in the middle (4 steps).
                </div>
              </div>
              <div className="rounded-lg border bg-(--bg) p-3.5 border-(--border)">
                <div className="font-mono text-[11px] font-semibold text-rose-500">
                  O (Big O) • Worst Case
                </div>
                <div className="mt-1 text-[13px] text-(--text-2)">
                  Searching for <Code code="7" />: checks every single item (all 7 steps).
                </div>
              </div>
            </div>
          </div>

          <CodeBlock
            filename="LinearSearchBounds.java"
            code={omegaThetaBigOCode}
            langLabel="Java"
          />

          {/* Section 05: Why Big O is Always Worst Case */}
          <Pointer {...tableOfContent[4]} />
          <p className="content">
            In real engineering conversations, you will often hear people ask:{" "}
            <em>&ldquo;Sure, what is your worst-case Big O—and what is your best-case Big O?&rdquo;</em>
          </p>

          <Callout data={calloutWorstCaseMyth} />

          <p className="content">
            Even if someone casually says &ldquo;best-case Big O&rdquo; during a chat, keep the formal truth in mind:
            <strong> Big O is always worst-case</strong>. Best case belongs to <strong>Omega (Ω)</strong>, average
            case belongs to <strong>Theta (Θ)</strong>, and when a coding interview asks for Big O without specifying,
            always give the worst-case bound!
          </p>

          {/* Section 06: Common Growth Curves */}
          <Pointer {...tableOfContent[5]} />
          <p className="content">
            As you practice more Java algorithms, nearly every solution will fall into one of these five Big O growth
            shapes:
          </p>

          <Image
            src="/images/big-o-growth-curves.svg"
            alt="Big O Complexity Growth Curves Chart"
            width={1280}
            height={720}
            sizes="(max-width: 768px) 100vw, 800px"
            className="image"
          />

          <BulletList
            title="Five Common Big O Complexities in Java"
            list={[
              <>
                <strong><Code code="O(1)" /> — Constant:</strong> Same number of steps regardless of size (e.g.,{" "}
                <Code code="arr[0]" /> or <Code code="map.get(key)" />).
              </>,
              <>
                <strong><Code code="O(log n)" /> — Logarithmic:</strong> Cuts the remaining problem in half every step
                (e.g., Binary Search on a sorted array).
              </>,
              <>
                <strong><Code code="O(n)" /> — Linear:</strong> Grows proportionally with input size (e.g., a single{" "}
                <Code code="for" /> loop scanning an array).
              </>,
              <>
                <strong><Code code="O(n log n)" /> — Linearithmic:</strong> The gold standard for fast sorting (e.g.,{" "}
                <Code code="Arrays.sort()" /> / Merge Sort).
              </>,
              <>
                <strong><Code code="O(n²)" /> — Quadratic:</strong> Nested loops over the same data—avoid when{" "}
                <Code code="n" /> gets large.
              </>,
            ]}
          />

          <Note note="In most DSA interviews, you will focus primarily on Time Complexity first, then discuss Space Complexity trade-offs if asked how to save RAM." />

          {/* Section 07: Recap */}
          <Pointer {...tableOfContent[6]} />
          <Checklist
            list={[
              "Big O compares two solutions mathematically by efficiency, independent of readability or line count.",
              "Time Complexity counts operations, not wall-clock seconds, so hardware speed never skews the comparison.",
              "Space Complexity measures extra memory usage—fast solutions often trade extra RAM for fewer steps.",
              "Omega (Ω) = Best Case, Theta (Θ) = Average Case, and Big O (Omicron / O) = Worst Case.",
              "Technically, there is no 'best-case Big O'—Big O strictly describes the worst-case upper bound.",
            ]}
          />
        </main>

        <Aside
          tableOfContent={tableOfContent}
          activeId={activeId}
          setActiveId={setActiveId}
        />
      </div>
    </div>
  );
}
