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
  calloutDropNonDominants,
  date,
  nestedPlusSingleCode,
  scalingComparisonCode,
  tableOfContent,
} from "./data";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleMeta from "@/components/ArticleMeta";
import Checklist from "@/components/Checklist";
import Code from "@/components/Code";
import Note from "@/components/Note";
import Callout from "@/components/Callout";
import CodeBlock from "@/components/CodeBlock";

export default function DropNonDominantsPage() {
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
            <ArticleTitle title="Big O: Drop Non-Dominants Explained Simply" />
            <ArticleDescription
              content="Why O(n² + n) simplifies straight to O(n²). Trace a Java method with nested loops followed by a standalone loop and see why smaller terms become irrelevant as n grows."
            />
            <Author date={date} />
          </div>
          <ArticleAside
            tableOfContent={tableOfContent}
            tags={["DSA", "Java", "Big O", "Drop Non-Dominants", "O(n^2)"]}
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
              Now let&apos;s look at the second major way we simplify Big O expressions: a rule called{" "}
              <strong>Drop Non-Dominants</strong>.
            </p>
            <p className="main-content">
              Real methods often combine a fast loop with a slower nested loop inside the same function. When you add
              them together, Big O lets you drop the smaller term completely.
            </p>
          </div>

          <Callout data={calloutDropNonDominants} />

          {/* Section 01: Nested + Standalone Loop */}
          <Pointer {...tableOfContent[0]} />
          <p className="content">
            Let&apos;s take the exact nested <Code code="for" /> loops from our <Code code="O(n²)" /> example and add
            one standalone <Code code="for" /> loop right after them:
          </p>

          <CodeBlock
            filename="Main.java"
            code={nestedPlusSingleCode}
            langLabel="Java"
          />

          <p className="content">
            When you run <Code code="printItems(10)" />, Java prints <Code code="0 0" /> down to <Code code="9 9" />{" "}
            from the nested loops (<strong>100 lines</strong>), followed immediately by <Code code="0" /> through{" "}
            <Code code="9" /> from the standalone loop (<strong>10 lines</strong>).
          </p>

          {/* Visual Blueprint */}
          <div className="my-8 rounded-xl border bg-(--bg-2) p-6 border-(--border)">
            <div className="text-[11px] font-mono tracking-[0.1em] text-(--text-3) uppercase">
              Architecture Blueprint • Nested Loops + Standalone Loop (n = 10)
            </div>
            <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
              <div className="rounded-lg border bg-(--bg) p-4 text-center border-(--border)">
                <div className="font-mono text-[10px] text-(--text-3) uppercase">Part 1 • Dominant</div>
                <div className="mt-1 font-mono text-[18px] font-semibold text-(--text)">O(n²)</div>
                <div className="mt-1 font-mono text-[11px] text-(--text-2)">100 ops (0 0 .. 9 9)</div>
              </div>

              <div className="rounded-lg border bg-(--bg) p-4 text-center border-(--border)">
                <div className="font-mono text-[10px] text-(--text-3) uppercase">Part 2 • Non-Dominant</div>
                <div className="mt-1 font-mono text-[18px] font-semibold text-(--text)">+ O(n)</div>
                <div className="mt-1 font-mono text-[11px] text-(--text-2)">10 ops (0 .. 9)</div>
              </div>

              <div className="rounded-lg border-2 border-(--text) bg-(--bg) p-4 text-center shadow-xs">
                <div className="font-mono text-[10px] text-(--text-3) uppercase">Simplified Big O</div>
                <div className="mt-1 font-mono text-[18px] font-semibold text-(--text)">
                  O(n² + n) → O(n²)
                </div>
                <div className="mt-1 font-mono text-[11px] text-emerald-500">Drop standalone n</div>
              </div>
            </div>
          </div>

          {/* Section 02: Why n^2 + n becomes O(n^2) */}
          <Pointer {...tableOfContent[1]} />
          <p className="content">
            Putting both parts together gives <Code code="n² + n" /> total operations, or <Code code="O(n² + n)" />.
            So why do we drop the <Code code="+ n" />?
          </p>
          <p className="content">
            Because as <Code code="n" /> grows larger, <Code code="n²" /> grows <em>dramatically</em> faster than{" "}
            <Code code="n" />. Even at a tiny number like <Code code="n = 100" />, the <Code code="n²" /> loop executes{" "}
            <strong>10,000 operations</strong> while the standalone <Code code="n" /> loop only executes{" "}
            <strong>100 operations</strong>.
          </p>

          <CodeBlock
            filename="DominantCheck.java"
            code={scalingComparisonCode}
            langLabel="Java"
          />

          {/* Section 03: Visualizing Dominant Terms */}
          <Pointer {...tableOfContent[2]} />
          <p className="content">
            Notice how fast the standalone <Code code="n" /> term shrinks into insignificance as soon as{" "}
            <Code code="n" /> climbs:
          </p>

          <Image
            src="/images/big-o-drop-non-dominants.svg"
            alt="Drop Non-Dominants: O(n² + n) simplifies to O(n²)"
            width={1280}
            height={720}
            sizes="(max-width: 768px) 100vw, 800px"
            className="image"
          />

          <p className="content">
            Here, <strong>n²</strong> is the <strong>dominant term</strong> and <strong>n</strong> is the{" "}
            <strong>non-dominant term</strong>. As <Code code="n" /> becomes larger and larger, that standalone{" "}
            <Code code="n" /> becomes completely irrelevant—so we simply drop it and call the whole method{" "}
            <Code code="O(n²)" />.
          </p>

          {/* Section 04: More Examples */}
          <Pointer {...tableOfContent[3]} />
          <BulletList
            title="How Drop Non-Dominants Works Everywhere"
            list={[
              <>
                <Code code="O(n² + n)" /> → drop <Code code="n" /> → <strong><Code code="O(n²)" /></strong>
              </>,
              <>
                <Code code="O(n³ + n² + n)" /> → keep <Code code="n³" /> → <strong><Code code="O(n³)" /></strong>
              </>,
              <>
                <Code code="O(n + log n)" /> → keep <Code code="n" /> → <strong><Code code="O(n)" /></strong>
              </>,
              <>
                <Code code="O(n log n + n)" /> → keep <Code code="n log n" /> → <strong><Code code="O(n log n)" /></strong>
              </>,
            ]}
          />

          <Note note="Remember our order of growth from slowest-growing to fastest-growing: O(1) < O(log n) < O(n) < O(n log n) < O(n²). Whenever terms are added together, always keep only the highest one!" />

          {/* Section 05: Recap */}
          <Pointer {...tableOfContent[4]} />
          <Checklist
            list={[
              "Sequential blocks add together: an O(n²) nested loop followed by an O(n) loop gives O(n² + n).",
              "In O(n² + n), n² is the dominant term and n is the non-dominant term.",
              "Because the non-dominant term becomes tiny as n grows, drop it and simplify to O(n²).",
              "Together with Drop Constants, Drop Non-Dominants keeps Big O answers crisp—always report only the dominant term.",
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
