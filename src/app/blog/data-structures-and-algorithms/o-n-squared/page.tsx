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
  calloutQuadratic,
  date,
  nestedLoopsCode,
  tableOfContent,
} from "./data";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleMeta from "@/components/ArticleMeta";
import Checklist from "@/components/Checklist";
import Code from "@/components/Code";
import Note from "@/components/Note";
import Callout from "@/components/Callout";
import CodeBlock from "@/components/CodeBlock";

export default function BigOQuadraticPage() {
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
            <ArticleTitle title="Big O: O(n²) Quadratic Time Explained Simply" />
            <ArticleDescription
              content="See how placing one for-loop inside another turns O(n) into O(n²)—printing 100 pairs from n = 10, and why rewriting O(n²) down to O(n) is a huge win."
            />
            <Author date={date} />
          </div>
          <ArticleAside
            tableOfContent={tableOfContent}
            tags={["DSA", "Java", "Big O", "O(n^2)", "Quadratic Time"]}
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
              In the previous article, we put one <Code code="for" /> loop right after another—running{" "}
              <Code code="n + n = 2n" /> operations, which simplified down to <Code code="O(n)" />.
            </p>
            <p className="main-content">
              To turn that exact code into <strong>O(n²)</strong> (pronounced &ldquo;O of n squared&rdquo;), all we
              have to do is move the second <Code code="for" /> loop <strong>inside</strong> the first{" "}
              <Code code="for" /> loop.
            </p>
          </div>

          <Callout data={calloutQuadratic} />

          {/* Section 01: Nested Loops */}
          <Pointer {...tableOfContent[0]} />
          <p className="content">
            Here is our updated <Code code="printItems(int n)" /> method in Java with the <Code code="j" /> loop
            nested inside the <Code code="i" /> loop:
          </p>

          <CodeBlock
            filename="Main.java"
            code={nestedLoopsCode}
            langLabel="Java"
          />

          <p className="content">
            When you run <Code code="printItems(10)" />, the output starts at <Code code="0 0" /> at the top and runs
            all the way down to <Code code="9 9" /> at the bottom—<strong>100 lines total</strong>.
          </p>

          {/* Section 02: Counting 10 x 10 = 100 */}
          <Pointer {...tableOfContent[1]} />
          <p className="content">
            For every single step of the outer loop (<Code code="i" />), the inner loop (<Code code="j" />) completes a
            full <Code code="10" /> runs:
          </p>

          {/* Visual Blueprint: 10 x 10 Grid */}
          <div className="my-8 rounded-xl border bg-(--bg-2) p-6 border-(--border)">
            <div className="text-[11px] font-mono tracking-[0.1em] text-(--text-3) uppercase">
              Architecture Blueprint • Nested Loops Multiply (n × n = n²)
            </div>
            <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
              <div className="rounded-lg border bg-(--bg) p-4 text-center border-(--border)">
                <div className="font-mono text-[10px] text-(--text-3) uppercase">Outer Loop (i)</div>
                <div className="mt-1 font-mono text-[18px] font-semibold text-(--text)">n = 10</div>
                <div className="mt-1 font-mono text-[11px] text-(--text-2)">i = 0 .. 9</div>
              </div>

              <div className="rounded-lg border bg-(--bg) p-4 text-center border-(--border)">
                <div className="font-mono text-[10px] text-(--text-3) uppercase">Inner Loop (j)</div>
                <div className="mt-1 font-mono text-[18px] font-semibold text-(--text)">× 10 each</div>
                <div className="mt-1 font-mono text-[11px] text-(--text-2)">j = 0 .. 9</div>
              </div>

              <div className="rounded-lg border-2 border-(--text) bg-(--bg) p-4 text-center shadow-xs">
                <div className="font-mono text-[10px] text-(--text-3) uppercase">Total Output</div>
                <div className="mt-1 font-mono text-[18px] font-semibold text-(--text)">
                  100 lines → O(n²)
                </div>
                <div className="mt-1 font-mono text-[11px] text-rose-500">0 0 down to 9 9</div>
              </div>
            </div>
          </div>

          <p className="content">
            Because the loops ran <Code code="n" /> times × <Code code="n" /> times, we executed{" "}
            <Code code="n²" /> operations—and when <Code code="n = 10" />, that equals <Code code="10² = 100" /> lines.
          </p>

          {/* Section 03: O(n^2) vs O(n) on a Graph */}
          <Pointer {...tableOfContent[2]} />
          <p className="content">
            Now let&apos;s add <strong>O(n²)</strong> onto our Big O graph right next to <strong>O(n)</strong>:
          </p>

          <Image
            src="/images/big-o-quadratic-graph.svg"
            alt="O(n²) vs O(n) on a Graph"
            width={1280}
            height={720}
            sizes="(max-width: 768px) 100vw, 800px"
            className="image"
          />

          <BulletList
            title="Why Rewriting O(n²) as O(n) Matters So Much"
            list={[
              <>
                <strong>Steep Growth Curve:</strong> Compared to the straight <Code code="O(n)" /> line,{" "}
                <Code code="O(n²)" /> shoots upward dramatically as <Code code="n" /> gets bigger.
              </>,
              <>
                <strong>Huge Interview Optimization Win:</strong> From a time complexity standpoint,{" "}
                <Code code="O(n²)" /> is far less efficient. Anytime you spot <Code code="O(n²)" /> nested loops in an
                interview and figure out how to rewrite the solution in <Code code="O(n)" />, it is a massive gain in
                efficiency.
              </>,
            ]}
          />

          <Note note="Even if you nested three loops (n × n × n = O(n³)), we still call this family inefficient—always look for ways (like a HashMap or HashSet) to flatten nested loops into O(n)." />

          {/* Section 04: Recap */}
          <Pointer {...tableOfContent[3]} />
          <Checklist
            list={[
              "Nesting one n-step loop inside another multiplies their work: n × n = O(n²).",
              "Running printItems(10) with nested loops prints 100 pairs (0 0 through 9 9).",
              "On a graph, O(n²) curves upward far steeper than O(n)—always try to optimize O(n²) down to O(n) when possible.",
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
