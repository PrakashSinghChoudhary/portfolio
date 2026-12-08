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
  calloutInterviewTrap,
  calloutRuleSummary,
  date,
  nestedTwoInputsCode,
  realWorldArraysCode,
  sequentialTwoInputsCode,
  tableOfContent,
} from "./data";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleMeta from "@/components/ArticleMeta";
import Checklist from "@/components/Checklist";
import Code from "@/components/Code";
import Callout from "@/components/Callout";
import CodeBlock from "@/components/CodeBlock";

export default function DifferentTermsForInputsPage() {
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
            <ArticleTitle title="Big O: Different Terms for Inputs" />
            <ArticleDescription
              content="Avoid one of the most common Big O interview gotchas. Learn why two loops over different inputs (a and b) become O(a + b) or O(a * b)—never O(n) or O(n²)."
            />
            <Author date={date} />
          </div>
          <ArticleAside
            tableOfContent={tableOfContent}
            tags={["DSA", "Java", "Big O", "Interviews", "Complexity"]}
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
              Earlier in our <strong>Drop Constants</strong> rule, we saw two sequential <Code code="for" /> loops
              where both loops ran <Code code="n" /> times: <Code code="n + n = O(2n)" />, which simplified cleanly to{" "}
              <Code code="O(n)" />.
            </p>
            <p className="main-content">
              Now let&apos;s make one tiny change: instead of passing one argument (<Code code="int n" />), we pass{" "}
              <strong>two different arguments</strong> (<Code code="int a, int b" />)—triggering our next Big O rule:{" "}
              <strong>Different Terms for Inputs</strong>.
            </p>
          </div>

          <Callout data={calloutRuleSummary} />

          {/* Section 01: Interview Gotcha */}
          <Pointer {...tableOfContent[0]} />
          <p className="content">
            This is a very popular coding interview gotcha. When candidates see a <Code code="for" /> loop, they
            instinctively think <Code code="O(n)" />. Seeing a second <Code code="for" /> loop below it, they add{" "}
            <Code code="O(n) + O(n) = O(2n)" />, drop the constant <Code code="2" />, and blurt out{" "}
            <Code code="O(n)" />!
          </p>

          <Callout data={calloutInterviewTrap} />

          <Image
            src="/images/big-o-different-terms.svg"
            alt="Comparing single input O(n) vs two inputs O(a + b) and O(a * b)"
            width={1280}
            height={720}
            sizes="(max-width: 768px) 100vw, 800px"
            className="image"
          />

          {/* Section 02: Sequential Loops O(a + b) */}
          <Pointer {...tableOfContent[1]} />
          <p className="content">
            Look closely at the Java code below. Loop 1 runs <Code code="a" /> times and Loop 2 runs{" "}
            <Code code="b" /> times:
          </p>

          <CodeBlock
            filename="Main.java"
            code={sequentialTwoInputsCode}
            langLabel="Java"
          />

          <p className="content">
            Think about it algebraically: suppose <Code code="a = 1" /> and <Code code="b = 1,000,000,000" />. Those
            two loops do completely different amounts of work! Calling both <Code code="n" /> hides the truth about how
            the method behaves—so Loop 1 is <Code code="O(a)" />, Loop 2 is <Code code="O(b)" />, and together they
            simplify only as far as <strong><Code code="O(a + b)" /></strong>.
          </p>

          {/* Visual Blueprint */}
          <div className="my-8 rounded-xl border bg-(--bg-2) p-6 border-(--border)">
            <div className="text-[11px] font-mono tracking-[0.1em] text-(--text-3) uppercase">
              Architecture Blueprint • Why a = 1 &amp; b = 1,000,000,000 Cannot Share &apos;n&apos;
            </div>
            <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
              <div className="rounded-lg border bg-(--bg) p-4 text-center border-(--border)">
                <div className="font-mono text-[10px] text-(--text-3) uppercase">Loop 1</div>
                <div className="mt-1 font-mono text-[18px] font-semibold text-(--text)">a = 1</div>
                <div className="mt-1 font-mono text-[12px] text-emerald-500">1 step → O(a)</div>
              </div>

              <div className="rounded-lg border bg-(--bg) p-4 text-center border-(--border)">
                <div className="font-mono text-[10px] text-(--text-3) uppercase">Loop 2</div>
                <div className="mt-1 font-mono text-[18px] font-semibold text-(--text)">b = 1,000,000,000</div>
                <div className="mt-1 font-mono text-[12px] text-amber-500">1B steps → O(b)</div>
              </div>

              <div className="rounded-lg border-2 border-(--text) bg-(--bg) p-4 text-center shadow-xs">
                <div className="font-mono text-[10px] text-(--text-3) uppercase">Combined Result</div>
                <div className="mt-1 font-mono text-[18px] font-semibold text-(--text)">O(a + b)</div>
                <div className="mt-1 font-mono text-[11px] text-(--text-2)">As simple as it gets!</div>
              </div>
            </div>
          </div>

          {/* Section 03: Nested Loops O(a * b) */}
          <Pointer {...tableOfContent[2]} />
          <p className="content">
            The exact same rule applies when you put the <Code code="b" /> loop <strong>inside</strong> the{" "}
            <Code code="a" /> loop:
          </p>

          <CodeBlock
            filename="NestedDifferentInputs.java"
            code={nestedTwoInputsCode}
            langLabel="Java"
          />

          <BulletList
            title="Watch How the Math Changes"
            list={[
              <>
                Two loops using the <strong>same input</strong> <Code code="n" />: sequential = <Code code="O(n)" />,
                nested = <Code code="O(n²)" />.
              </>,
              <>
                Two loops using <strong>different inputs</strong> <Code code="a" /> and <Code code="b" />: sequential ={" "}
                <strong><Code code="O(a + b)" /></strong>, nested = <strong><Code code="O(a * b)" /></strong>.
              </>,
            ]}
          />

          {/* Section 04: Real-World Java Example */}
          <Pointer {...tableOfContent[3]} />
          <p className="content">
            In real Java backends, you hit this pattern anytime a method receives two separate arrays or lists—for
            example, a list of customers and a list of orders:
          </p>

          <CodeBlock
            filename="CompareLists.java"
            code={realWorldArraysCode}
            langLabel="Java"
          />

          {/* Section 05: Recap */}
          <Pointer {...tableOfContent[4]} />
          <Checklist
            list={[
              "Never reuse 'n' for two independent inputs whose sizes can differ (like two separate arrays or parameters a and b).",
              "Two sequential loops over inputs a and b run in O(a + b)—you cannot drop constants to make it O(n).",
              "Two nested loops over inputs a and b run in O(a * b)—never O(n²).",
              "Think algebraically: if a = 1 and b = 1 billion, treating them as the same 'n' hides where the real work happens.",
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
