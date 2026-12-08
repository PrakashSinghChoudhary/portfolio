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
  calloutLinearTime,
  date,
  printItemsCode,
  printNamesCode,
  tableOfContent,
} from "./data";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleMeta from "@/components/ArticleMeta";
import Checklist from "@/components/Checklist";
import Code from "@/components/Code";
import Note from "@/components/Note";
import Callout from "@/components/Callout";
import CodeBlock from "@/components/CodeBlock";

export default function BigOOLinearTimePage() {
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
            <ArticleTitle title="Big O: O(n) Linear Time Explained Simply" />
            <ArticleDescription
              content="Your very first Big O notation: O(n). Learn how a simple printItems(n) Java for-loop runs n operations and why O(n) always forms a straight proportional line on a graph."
            />
            <Author date={date} />
          </div>
          <ArticleAside
            tableOfContent={tableOfContent}
            tags={["DSA", "Java", "Big O", "O(n)", "Linear Time"]}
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
              Now that you know Big O measures how efficiently code runs by counting operations, let&apos;s look at our
              very first Big O notation: <strong>O(n)</strong> (pronounced &ldquo;O of n&rdquo;).
            </p>
            <p className="main-content">
              We start with <Code code="O(n)" /> not because it is the fastest or the slowest, but because it is the
              easiest one to wrap your head around.
            </p>
          </div>

          <Callout data={calloutLinearTime} />

          {/* Section 01: printItems(n) */}
          <Pointer {...tableOfContent[0]} />
          <p className="content">
            To see <Code code="O(n)" /> in action, let&apos;s write a simple Java method called{" "}
            <Code code="printItems" />. We pass it an integer <Code code="n" />, loop <Code code="n" /> times, and
            print <Code code="i" /> on every step:
          </p>

          <CodeBlock
            filename="Main.java"
            code={printItemsCode}
            langLabel="Java"
          />

          <p className="content">
            When we run <Code code="printItems(10)" />, Java prints out <Code code="0" /> through <Code code="9" />—ten
            numbers total.
          </p>

          {/* Visual Blueprint Tracing printItems(10) */}
          <div className="my-8 rounded-xl border bg-(--bg-2) p-6 border-(--border)">
            <div className="text-[11px] font-mono tracking-[0.1em] text-(--text-3) uppercase">
              Architecture Blueprint • Tracing printItems(10)
            </div>
            <div className="mt-5 flex flex-wrap items-center gap-2">
              <div className="rounded-lg border-2 border-(--text) bg-(--bg) px-3.5 py-2 font-mono text-[12px] font-semibold text-(--text)">
                n = 10
              </div>
              <span className="font-mono text-(--text-3)">──►</span>
              <div className="grid grid-cols-5 sm:grid-cols-10 gap-1.5 flex-1">
                {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
                  <div
                    key={num}
                    className="rounded border bg-(--bg) py-1.5 text-center font-mono text-[12px] text-(--text) border-(--border)"
                  >
                    {num}
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-4 border-t pt-3 border-(--border) text-center font-mono text-[11px] text-(--text-3)">
              Input n = 10 triggered 10 print operations (0 through 9) → Linear Time O(n)
            </div>
          </div>

          {/* Section 02: Why this code is O(n) */}
          <Pointer {...tableOfContent[1]} />
          <p className="content">
            Why is <Code code="printItems(n)" /> considered <Code code="O(n)" />? Because we passed in the number{" "}
            <Code code="n" /> (in our run, <Code code="10" />), and the <Code code="for" /> loop executed{" "}
            <strong>10 operations</strong>.
          </p>

          <Image
            src="/images/big-o-proportional-scaling.svg"
            alt="What Proportional Means in O(n)"
            width={1280}
            height={720}
            sizes="(max-width: 768px) 100vw, 800px"
            className="image"
          />

          <BulletList
            title="Notice the 1-to-1 Relationship"
            list={[
              <>Pass <Code code="5" /> → loop runs <strong>5 times</strong>.</>,
              <>Pass <Code code="10" /> → loop runs <strong>10 times</strong>.</>,
              <>Pass <Code code="100" /> → loop runs <strong>100 times</strong>.</>,
            ]}
          />

          {/* Section 03: Visualizing O(n) on a Graph */}
          <Pointer {...tableOfContent[2]} />
          <p className="content">
            Now let&apos;s look at <Code code="O(n)" /> on a graph where the horizontal axis is{" "}
            <strong>n (the input size)</strong> and the vertical axis is the <strong>number of operations</strong>:
          </p>

          <Image
            src="/images/big-o-linear-graph.svg"
            alt="O(n) Straight Diagonal Line Graph"
            width={1280}
            height={720}
            sizes="(max-width: 768px) 100vw, 800px"
            className="image"
          />

          <p className="content">
            <strong>O(n) is always a straight line.</strong> In math, this is called <strong>proportional</strong>:
            whenever <Code code="n" /> doubles, the number of operations doubles right alongside it. As we continue
            this Big O series, we will add <Code code="O(1)" />, <Code code="O(n²)" />, and <Code code="O(log n)" /> to
            this exact same graph so you can compare them side by side.
          </p>

          {/* Section 04: Spotting O(n) in Everyday Code */}
          <Pointer {...tableOfContent[3]} />
          <p className="content">
            In real Java programs, <Code code="O(n)" /> shows up anytime you loop once through an array or list of{" "}
            <Code code="n" /> items—whether you are printing a grocery list, searching an unsorted array, or adding up
            prices in a shopping cart:
          </p>

          <CodeBlock
            filename="ShoppingList.java"
            code={printNamesCode}
            langLabel="Java"
          />

          <Note note="Whenever you see a single loop running from start to finish over n elements, think O(n) linear time!" />

          {/* Section 05: Recap */}
          <Pointer {...tableOfContent[4]} />
          <Checklist
            list={[
              "O(n) stands for linear time—operations grow proportionally with the input n.",
              "In printItems(10), the loop runs 10 times (printing 0 through 9), matching n = 10.",
              "On an input (n) vs. operations graph, O(n) is always a straight diagonal line.",
              "Any single loop that visits every item in an n-element array or list runs in O(n) time.",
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
