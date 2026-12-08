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
  addItemsOneOpCode,
  addItemsTwoOpsCode,
  breadcrumbs,
  calloutConstantTime,
  date,
  everydayO1Code,
  tableOfContent,
} from "./data";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleMeta from "@/components/ArticleMeta";
import Checklist from "@/components/Checklist";
import Code from "@/components/Code";
import Note from "@/components/Note";
import Callout from "@/components/Callout";
import CodeBlock from "@/components/CodeBlock";

export default function BigOConstantTimePage() {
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
              text="DSA in Java • Big O Series"
              timeToRead="04 MINS"
            />
            <ArticleTitle title="Big O: O(1) Constant Time Explained Simply" />
            <ArticleDescription
              content="Discover O(1)—the fastest, most efficient Big O complexity. See how addItems(n) stays constant from 10 to 1 billion inputs, why O(2) simplifies to O(1), and how O(1) looks on a graph."
            />
            <Author date={date} />
          </div>
          <ArticleAside
            tableOfContent={tableOfContent}
            tags={["DSA", "Java", "Big O", "O(1)", "Constant Time"]}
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
              So far we have seen <Code code="O(n)" /> and <Code code="O(n²)" />, where the number of operations grows
              as the input <Code code="n" /> grows. Now let&apos;s look at the gold standard of algorithm speed:{" "}
              <strong>O(1)</strong>—also called <strong>Constant Time</strong>.
            </p>
          </div>

          <Callout data={calloutConstantTime} />

          {/* Section 01: addItems(n) */}
          <Pointer {...tableOfContent[0]} />
          <p className="content">
            To see <Code code="O(1)" /> in its simplest form, write a Java method called <Code code="addItems" /> that
            takes an integer <Code code="n" /> and returns <Code code="n + n" />:
          </p>

          <CodeBlock
            filename="Main.java"
            code={addItemsOneOpCode}
            langLabel="Java"
          />

          <p className="content">
            Notice what happens: it does not matter whether <Code code="n" /> is <strong>10</strong> or{" "}
            <strong>1 billion</strong>—there is only <strong>one operation</strong> (the addition). As{" "}
            <Code code="n" /> grows, the number of operations stays the exact same.
          </p>

          {/* Visual Blueprint */}
          <div className="my-8 rounded-xl border bg-(--bg-2) p-6 border-(--border)">
            <div className="text-[11px] font-mono tracking-[0.1em] text-(--text-3) uppercase">
              Architecture Blueprint • Input Size Grows, Operations Stay Constant
            </div>
            <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
              <div className="rounded-lg border bg-(--bg) p-4 text-center border-(--border)">
                <div className="font-mono text-[10px] text-(--text-3) uppercase">Small Input</div>
                <div className="mt-1 font-mono text-[16px] font-semibold text-(--text)">n = 10</div>
                <div className="mt-1 font-mono text-[12px] text-emerald-500">1 operation</div>
              </div>

              <div className="rounded-lg border bg-(--bg) p-4 text-center border-(--border)">
                <div className="font-mono text-[10px] text-(--text-3) uppercase">Huge Input</div>
                <div className="mt-1 font-mono text-[16px] font-semibold text-(--text)">n = 1,000,000,000</div>
                <div className="mt-1 font-mono text-[12px] text-emerald-500">1 operation</div>
              </div>

              <div className="rounded-lg border-2 border-(--text) bg-(--bg) p-4 text-center shadow-xs">
                <div className="font-mono text-[10px] text-(--text-3) uppercase">Two Additions</div>
                <div className="mt-1 font-mono text-[16px] font-semibold text-(--text)">n + n + n</div>
                <div className="mt-1 font-mono text-[12px] text-emerald-500">O(2) → O(1)</div>
              </div>
            </div>
          </div>

          {/* Section 02: O(2) simplifies to O(1) */}
          <Pointer {...tableOfContent[1]} />
          <p className="content">
            Now let&apos;s change <Code code="return n + n;" /> to <Code code="return n + n + n;" />. Suddenly our
            method runs <strong>two</strong> addition operations instead of one:
          </p>

          <CodeBlock
            filename="Main.java"
            code={addItemsTwoOpsCode}
            langLabel="Java"
          />

          <p className="content">
            With two additions, you could call this <Code code="O(2)" />. Just like dropping constants earlier, we
            simplify <Code code="O(2)" /> (or <Code code="O(5)" />, <Code code="O(100)" />) down to{" "}
            <strong><Code code="O(1)" /></strong>. Constant time does not strictly mean &ldquo;only 1 operation&rdquo;—it
            means the number of operations remains <strong>constant</strong> no matter how large <Code code="n" /> gets.
          </p>

          {/* Section 03: Graph */}
          <Pointer {...tableOfContent[2]} />
          <p className="content">
            When we plot <Code code="O(1)" /> on our Big O graph alongside <Code code="O(n)" /> and{" "}
            <Code code="O(n²)" />, look at where it sits:
          </p>

          <Image
            src="/images/big-o-constant-graph.svg"
            alt="O(1) Constant Time flat line graph vs O(n) and O(n^2)"
            width={1280}
            height={720}
            sizes="(max-width: 768px) 100vw, 800px"
            className="image"
          />

          <p className="content">
            <Code code="O(1)" /> is simply a <strong>flat horizontal line across the bottom</strong>. It is the single
            most efficient Big O complexity—if you can solve a problem in <Code code="O(1)" /> time, it will always be
            faster at scale than any other complexity.
          </p>

          {/* Section 04: Everyday Java O(1) */}
          <Pointer {...tableOfContent[3]} />
          <BulletList
            title="Common O(1) Operations You Use Every Day"
            list={[
              <>
                <strong>Reading an array index (<Code code="numbers[2]" />):</strong> Jumps straight to the memory slot
                in 1 step, whether the array holds 5 items or 5 million.
              </>,
              <>
                <strong>Checking <Code code="ArrayList.size()" />:</strong> Reads a stored <Code code="size" /> counter
                instead of counting elements with a loop.
              </>,
              <>
                <strong>Looking up a key in a <Code code="HashMap" />:</strong> Computes the hash and grabs the value in
                constant time on average.
              </>,
            ]}
          />

          <CodeBlock
            filename="EverydayConstantTime.java"
            code={everydayO1Code}
            langLabel="Java"
          />

          <Note note="Notice there are no loops over n in O(1) code. As soon as your work depends on a fixed number of steps rather than input size n, you have achieved O(1) constant time." />

          {/* Section 05: Recap */}
          <Pointer {...tableOfContent[4]} />
          <Checklist
            list={[
              "O(1) means Constant Time: as input n grows, the number of operations stays the same.",
              "Both n + n (1 operation) and n + n + n (2 operations → O(2)) simplify to O(1).",
              "On a graph, O(1) is a flat horizontal line along the bottom.",
              "O(1) is the most efficient Big O complexity possible—always faster at scale than O(n) or O(n²).",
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
