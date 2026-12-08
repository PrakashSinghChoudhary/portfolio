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
  calloutDropConstants,
  calloutExceptionNote,
  date,
  extraConstantsCode,
  tableOfContent,
  twoLoopsCode,
} from "./data";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleMeta from "@/components/ArticleMeta";
import Checklist from "@/components/Checklist";
import Code from "@/components/Code";
import Callout from "@/components/Callout";
import CodeBlock from "@/components/CodeBlock";

export default function DropConstantsPage() {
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
            <ArticleTitle title="Big O: Drop Constants Explained Simply" />
            <ArticleDescription
              content="Why two back-to-back loops running 2n operations still simplify to O(n) in Big O notation—explained cleanly in Java with visual diagrams."
            />
            <Author date={date} />
          </div>
          <ArticleAside
            tableOfContent={tableOfContent}
            tags={["DSA", "Java", "Big O", "Drop Constants", "O(n)"]}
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
              In the previous article, we saw that a single <Code code="for" /> loop printing <Code code="n" /> items
              runs in <strong>O(n)</strong> time. Now what happens if we put a <em>second</em> <Code code="for" />{" "}
              loop right underneath it?
            </p>
            <p className="main-content">
              Your first instinct might be to write <Code code="O(2n)" />. In Big O notation, however, we apply our
              very first simplification rule: <strong>Drop Constants</strong>.
            </p>
          </div>

          <Callout data={calloutDropConstants} />

          {/* Section 01 */}
          <Pointer {...tableOfContent[0]} />
          <p className="content">
            Let&apos;s extend our simple <Code code="printItems(int n)" /> Java method by adding a second sequential{" "}
            <Code code="for" /> loop:
          </p>

          <CodeBlock
            filename="Main.java"
            code={twoLoopsCode}
            langLabel="Java"
          />

          <p className="content">
            When you pass <Code code="10" /> into <Code code="printItems(10)" />, Loop 1 prints <Code code="0" />{" "}
            through <Code code="9" /> (10 operations), and Loop 2 prints <Code code="0" /> through <Code code="9" />{" "}
            again (10 more operations). Altogether, that is <strong>20 operations</strong>—or <Code code="n + n = 2n" />.
          </p>

          {/* Visual Blueprint Tracing Two Sequential Loops */}
          <div className="my-8 rounded-xl border bg-(--bg-2) p-6 border-(--border)">
            <div className="text-[11px] font-mono tracking-[0.1em] text-(--text-3) uppercase">
              Architecture Blueprint • Tracing printItems(10) With Two Loops
            </div>
            <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
              <div className="rounded-lg border bg-(--bg) p-4 text-center border-(--border)">
                <div className="font-mono text-[10px] text-(--text-3) uppercase">Loop 1 (i)</div>
                <div className="mt-1 font-mono text-[18px] font-semibold text-(--text)">10 ops</div>
                <div className="mt-1 font-mono text-[11px] text-(--text-2)">Prints 0 .. 9</div>
              </div>

              <div className="rounded-lg border bg-(--bg) p-4 text-center border-(--border)">
                <div className="font-mono text-[10px] text-(--text-3) uppercase">Loop 2 (j)</div>
                <div className="mt-1 font-mono text-[18px] font-semibold text-(--text)">+ 10 ops</div>
                <div className="mt-1 font-mono text-[11px] text-(--text-2)">Prints 0 .. 9</div>
              </div>

              <div className="rounded-lg border-2 border-(--text) bg-(--bg) p-4 text-center shadow-xs">
                <div className="font-mono text-[10px] text-(--text-3) uppercase">Big O Result</div>
                <div className="mt-1 font-mono text-[18px] font-semibold text-(--text)">
                  O(2n) → O(n)
                </div>
                <div className="mt-1 font-mono text-[11px] text-emerald-500">Drop constant 2</div>
              </div>
            </div>
          </div>

          {/* Section 02 */}
          <Pointer {...tableOfContent[1]} />
          <p className="content">
            Why do we throw away the <Code code="2" /> and call <Code code="n + n" /> simply <Code code="O(n)" />?
          </p>

          <BulletList
            title="Two Simple Reasons Constants Don't Matter in Big O"
            list={[
              <>
                <strong>Big O Measures Shape, Not Exact Counts:</strong> Big O tells you how fast operations grow as{" "}
                <Code code="n" /> scales toward millions. Whether a graph line rises at a 1× slope or a 2× slope, its
                fundamental shape is still a straight diagonal line.
              </>,
              <>
                <strong>Same Rule for Any Number:</strong> Even if you had 10 sequential loops (<Code code="O(10n)" />)
                or 100 fixed setup steps (<Code code="O(n + 100)" />), when <Code code="n" /> reaches 10,000,000, those
                constants are irrelevant to the growth curve—you still write <Code code="O(n)" />.
              </>,
            ]}
          />

          {/* Section 03 */}
          <Pointer {...tableOfContent[2]} />
          <p className="content">
            Look at <Code code="n" /> steps versus <Code code="2n" /> steps plotted side by side on our Big O graph:
          </p>

          <Image
            src="/images/big-o-drop-constants.svg"
            alt="Drop Constants Graph: O(2n) simplifies to O(n)"
            width={1280}
            height={720}
            sizes="(max-width: 768px) 100vw, 800px"
            className="image"
          />

          <p className="content">
            Notice both lines are completely straight! That is why in interviews, you never say <Code code="O(2n)" /> or{" "}
            <Code code="O(3n)" />—you always simplify immediately to <Code code="O(n)" />.
          </p>

          {/* Section 04 */}
          <Pointer {...tableOfContent[3]} />
          <p className="content">
            Drop Constants applies both to numbers <em>multiplied</em> by <Code code="n" /> (like <Code code="2n" />)
            and fixed steps <em>added</em> to <Code code="n" /> (like <Code code="2n + 2" />):
          </p>

          <CodeBlock
            filename="OrderReport.java"
            code={extraConstantsCode}
            langLabel="Java"
          />

          <Callout data={calloutExceptionNote} />

          {/* Section 05 */}
          <Pointer {...tableOfContent[4]} />
          <Checklist
            list={[
              "Two separate loops running n times each execute n + n = 2n operations.",
              "Always drop constant multipliers (2, 10, 50) and constant additions (+ 5): O(2n + 5) becomes O(n).",
              "On a graph, O(2n) is still a straight proportional line—just like O(n).",
              "Never say O(2n) in a coding interview—simplify straight to O(n).",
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
