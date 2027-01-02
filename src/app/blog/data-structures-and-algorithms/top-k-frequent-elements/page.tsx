"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import ArticleAside from "@/components/ArticleAside";
import ArticleDescription from "@/components/ArticleDescription";
import ArticleMeta from "@/components/ArticleMeta";
import ArticleTitle from "@/components/ArticleTitle";
import Aside from "@/components/Aside";
import Author from "@/components/Author";
import Breadcrumb from "@/components/Breadcrumb";
import Callout from "@/components/Callout";
import Checklist from "@/components/Checklist";
import Code from "@/components/Code";
import CodeBlock from "@/components/CodeBlock";
import Note from "@/components/Note";
import NumberedList from "@/components/NumberedList";
import Pointer from "@/components/Pointer";
import TopKFrequentVisualizer from "./TopKFrequentVisualizer";
import {
  breadcrumbs,
  calloutIndexSwapTrap,
  calloutPipelineIdea,
  completeTopKCode,
  complexityRows,
  date,
  tableOfContent,
} from "./data";

export default function TopKFrequentElementsPage() {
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
              text="DSA in Java • LeetCode #347"
              timeToRead="06 MINS"
            />
            <ArticleTitle title="Top K Frequent Elements in Java: Visual Step-by-Step Guide" />
            <ArticleDescription
              content="Break down LeetCode #347 visually using HashMap frequency counting, {freq, num} list packing, descending comparator sorting, and top-k extraction in Java."
            />
            <Author date={date} />
          </div>
          <ArticleAside
            tableOfContent={tableOfContent}
            tags={["DSA", "Java", "LeetCode", "HashMap", "Sorting"]}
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
              <strong>Top K Frequent Elements</strong> (LeetCode #347) gives you an integer array{" "}
              <Code code="nums" /> and an integer <Code code="k" />, and asks you to return the <Code code="k" /> most
              frequent elements in any order.
            </p>
            <p className="main-content">
              A clean, intuitive Java solution breaks this into four predictable steps: count in a{" "}
              <Code code="HashMap" />, pack <Code code="[frequency, number]" /> pairs into a <Code code="List" />, sort
              by frequency descending, and pull out the first <Code code="k" /> keys.
            </p>
          </div>

          <Callout data={calloutPipelineIdea} />

          {/* Section 01: Live Animation */}
          <Pointer {...tableOfContent[0]} />
          <p className="content">
            Press Play below to trace <Code code="nums = [1, 1, 1, 2, 2, 3, 4, 4, 4, 4]" /> with{" "}
            <Code code="k = 2" />. Watch each data structure transform in lockstep with the exact Java line executing:
          </p>

          <TopKFrequentVisualizer />

          {/* Section 02: Pipeline Breakdown */}
          <Pointer {...tableOfContent[1]} />
          <p className="content">
            Looking at the whole method side by side makes it easy to see why every line exists:
          </p>

          <Image
            src="/images/dsa-leetcode-347-pipeline.svg"
            alt="Four-stage visual pipeline for Top K Frequent Elements: HashMap, List packing, Sort, Extract"
            width={1280}
            height={720}
            sizes="(max-width: 768px) 100vw, 800px"
            className="image"
          />

          <NumberedList
            heading="How Each Step Works"
            list={[
              <>
                <strong>1. Count Frequencies with <Code code="HashMap" />:</strong>{" "}
                <Code code="count.getOrDefault(num, 0) + 1" /> handles both brand-new numbers (starts at{" "}
                <Code code="0 + 1" />) and repeats without an extra <Code code="if/else" />.
              </>,
              <>
                <strong>2. Pack <Code code="{entry.getValue(), entry.getKey()}" /> Pairs:</strong> Because a{" "}
                <Code code="HashMap" /> has no order by value, we move every <Code code="Map.Entry" /> into a{" "}
                <Code code="List&lt;int[]&gt;" /> with frequency first (<Code code="[0]" />) and number second (
                <Code code="[1]" />).
              </>,
              <>
                <strong>3. Sort Descending with <Code code="(a, b) -> b[0] - a[0]" />:</strong> Putting{" "}
                <Code code="b[0]" /> before <Code code="a[0]" /> orders pairs from <strong>highest</strong> frequency at
                index <Code code="0" /> down to lowest.
              </>,
              <>
                <strong>4. Read the Top <Code code="k" /> Keys:</strong> Loop <Code code="0 .. k - 1" /> and copy{" "}
                <Code code="arr.get(i)[1]" /> into <Code code="res[i]" />.
              </>,
            ]}
          />

          <Callout data={calloutIndexSwapTrap} />

          {/* Section 03: Complete Code */}
          <Pointer {...tableOfContent[2]} />
          <p className="content">
            Here is the complete runnable <Code code="Solution.java" /> file:
          </p>

          <CodeBlock
            filename="Solution.java"
            code={completeTopKCode}
            langLabel="Java"
          />

          <Note note="Why b[0] - a[0] works safely here: frequencies are bounded by nums.length (at most 10^5 on LeetCode), so subtraction cannot overflow 32-bit int. For arbitrary integers, prefer Integer.compare(b[0], a[0])." />

          {/* Section 04: Complexity */}
          <Pointer {...tableOfContent[3]} />
          <p className="content">
            Breaking down every stage shows overall time complexity is <strong>O(n log n)</strong> in the worst case
            (or tighter <strong>O(n + u log u)</strong> where <Code code="u" /> is unique elements) and space is{" "}
            <strong>O(n)</strong>:
          </p>

          <div className="my-6 overflow-x-auto rounded-xl border border-(--border)">
            <table className="w-full text-left text-sm border-collapse">
              <thead>
                <tr className="border-b border-(--border) bg-(--bg-2) font-mono text-[11px] uppercase tracking-wider text-(--text-3)">
                  <th className="px-4 py-3">Stage</th>
                  <th className="px-4 py-3">Time</th>
                  <th className="px-4 py-3">Space</th>
                  <th className="px-4 py-3">Notes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-(--border)">
                {complexityRows.map((row) => (
                  <tr key={row.stage} className="bg-(--bg)">
                    <td className="px-4 py-2.5 font-mono font-semibold text-(--text)">{row.stage}</td>
                    <td className="px-4 py-2.5 font-mono text-xs text-(--text)">{row.time}</td>
                    <td className="px-4 py-2.5 font-mono text-xs text-(--text)">{row.space}</td>
                    <td className="px-4 py-2.5 text-(--text-2)">{row.notes}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <Note note="Optimization note: If you ever want strict O(n log k) or O(n) follow-up speed, you can swap Stage 3's full sort for a size-k Min-Heap or Frequency Bucket Sort—using the exact same HashMap from Stage 1!" />

          {/* Section 05: Recap */}
          <Pointer {...tableOfContent[4]} />
          <Checklist
            list={[
              "Count element frequencies in one O(n) pass with count.getOrDefault(num, 0) + 1.",
              "Store pairs as {freq, num} in List<int[]> so index [0] holds frequency and index [1] holds the number.",
              "Sort descending via arr.sort((a, b) -> b[0] - a[0]) so top k answers sit at indexes 0 .. k - 1.",
              "Copy arr.get(i)[1] into int[] res = new int[k] and return res.",
            ]}
          />

          <div className="mt-10 flex items-center justify-between border-t pt-6 border-(--border) text-[12px] font-mono">
            <Link
              href="/blog/data-structures-and-algorithms/design-add-and-search-words-data-structure"
              className="text-(--text-2) hover:text-(--text) hover:underline underline-offset-4"
            >
              ← WORD DICTIONARY (LEETCODE #211)
            </Link>
            <Link
              href="/blog/data-structures-and-algorithms#leetcode"
              className="text-(--text) font-medium hover:underline underline-offset-4"
            >
              ALL LEETCODE ARTICLES →
            </Link>
          </div>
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
