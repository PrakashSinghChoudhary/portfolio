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
import BulletList from "@/components/BulletList";
import Callout from "@/components/Callout";
import Checklist from "@/components/Checklist";
import Code from "@/components/Code";
import CodeBlock from "@/components/CodeBlock";
import Note from "@/components/Note";
import NumberedList from "@/components/NumberedList";
import Pointer from "@/components/Pointer";
import {
  arrayBasicsCode,
  arrayShiftCode,
  bigORows,
  breadcrumbs,
  calloutContiguousMemory,
  calloutIndexOutOfBounds,
  date,
  dynamicArrayCode,
  tableOfContent,
} from "./data";

export default function ArraysDataStructurePage() {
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
              text="DSA in Java • Linear Data Structures"
              timeToRead="07 MINS"
            />
            <ArticleTitle title="Arrays in Data Structures: Memory, Operations &amp; ArrayList" />
            <ArticleDescription
              content="Understand why arrays power nearly every software system: contiguous memory layout, O(1) random access, shifting costs on insert and delete, and how Java's dynamic ArrayList grows under the hood."
            />
            <Author date={date} />
          </div>
          <ArticleAside
            tableOfContent={tableOfContent}
            tags={["DSA", "Java", "Arrays", "ArrayList", "Data Structures"]}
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
              The <strong>Array</strong> is the oldest and most fundamental data structure in computer science. If you
              need to store a collection of items of the same type—student scores, user IDs, or pixels in an image—arrays
              give you the fastest possible index lookup and excellent CPU cache performance.
            </p>
            <p className="main-content">
              Before moving to pointer-based structures like LinkedLists or Trees, understanding how arrays sit in
              memory makes every time-complexity trade-off click immediately.
            </p>
          </div>

          <Callout data={calloutContiguousMemory} />

          {/* Section 01 */}
          <Pointer {...tableOfContent[0]} />
          <p className="content">
            When you create <Code code="int[] nums = {10, 20, 30, 40, 50};" />, the JVM allocates one{" "}
            <strong>contiguous block</strong> on the Heap. Every <Code code="int" /> takes 4 bytes, so index 0 sits at{" "}
            <Code code="base" />, index 1 at <Code code="base + 4" />, index 2 at <Code code="base + 8" />, and so on.
          </p>

          <Image
            src="/images/dsa-array-memory.svg"
            alt="Contiguous Array Memory Layout and O(1) Address Calculation"
            width={1280}
            height={720}
            sizes="(max-width: 768px) 100vw, 800px"
            className="image"
          />

          <p className="content">
            Because items sit side-by-side without gaps, reading <Code code="nums[3]" /> does not loop from index 0.
            Java computes <Code code="base + (3 * 4)" /> and reads that byte address in a single <strong>O(1)</strong>{" "}
            operation. Adjacent memory cells also make arrays super <strong>cache-friendly</strong>—your CPU pulls
            neighboring elements into L1/L2 cache together!
          </p>

          {/* Section 02 */}
          <Pointer {...tableOfContent[1]} />
          <p className="content">
            Arrays shine at reading and updating known positions, while inserting or deleting anywhere except the end
            costs linear time because neighboring elements must shift:
          </p>

          <div className="my-6 overflow-x-auto rounded-xl border border-(--border)">
            <table className="w-full text-left text-sm border-collapse">
              <thead>
                <tr className="border-b border-(--border) bg-(--bg-2) font-mono text-[11px] uppercase tracking-wider text-(--text-3)">
                  <th className="px-4 py-3">Operation</th>
                  <th className="px-4 py-3">Static Array</th>
                  <th className="px-4 py-3">Dynamic (ArrayList)</th>
                  <th className="px-4 py-3">Why</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-(--border)">
                {bigORows.map((row) => (
                  <tr key={row.op} className="bg-(--bg)">
                    <td className="px-4 py-2.5 font-medium text-(--text)">{row.op}</td>
                    <td className="px-4 py-2.5 font-mono text-xs text-(--text)">{row.staticArr}</td>
                    <td className="px-4 py-2.5 font-mono text-xs text-(--text)">{row.dynamicArr}</td>
                    <td className="px-4 py-2.5 text-(--text-2)">{row.why}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Section 03 */}
          <Pointer {...tableOfContent[2]} />
          <p className="content">
            In Java, a standard <strong>static array</strong> (<Code code="T[]" />) has a fixed capacity chosen when
            created. Accessing <Code code="nums[i]" /> and looping with <Code code="nums.length" /> are fast and clean:
          </p>

          <CodeBlock
            filename="ArrayBasics.java"
            code={arrayBasicsCode}
            langLabel="Java"
          />

          <Callout data={calloutIndexOutOfBounds} />

          <p className="content">
            What happens when you insert or remove an item in the middle? Because array slots cannot hold empty holes
            between active items, you must shift elements right to insert or shift elements left to delete:
          </p>

          <Image
            src="/images/dsa-array-operations.svg"
            alt="Array Middle Insertion Shifting Elements vs Dynamic ArrayList Resizing"
            width={1280}
            height={720}
            sizes="(max-width: 768px) 100vw, 800px"
            className="image"
          />

          <CodeBlock
            filename="ArrayShifting.java"
            code={arrayShiftCode}
            langLabel="Java"
          />

          {/* Section 04 */}
          <Pointer {...tableOfContent[3]} />
          <p className="content">
            In real Java projects, you rarely know the exact number of items ahead of time. Java&apos;s{" "}
            <Code code="ArrayList<E>" /> solves fixed-size limits by wrapping a normal array inside a class and resizing
            it automatically whenever it runs out of room.
          </p>

          <NumberedList
            heading="How ArrayList Gives You Amortized O(1) Append"
            list={[
              <>
                <strong>Starts with Space:</strong> Internally holds an <Code code="Object[]" /> backing array (default
                capacity 10 after the first <Code code="add()" />).
              </>,
              <>
                <strong>Fast Normal Appends (O(1)):</strong> While free slots remain, <Code code="add(x)" /> simply drops{" "}
                <Code code="x" /> at index <Code code="size" /> and increments <Code code="size" />.
              </>,
              <>
                <strong>Occasional Resize (O(n)):</strong> When full, <Code code="ArrayList" /> allocates a larger array
                (roughly <strong>1.5×</strong> its old capacity in HotSpot Java) and copies elements over once. Because
                resizes happen exponentially less often as the list grows, average append time stays{" "}
                <strong>O(1) amortized</strong>!
              </>,
            ]}
          />

          <CodeBlock
            filename="DynamicArrayDemo.java"
            code={dynamicArrayCode}
            langLabel="Java"
          />

          <Note note="Remember Java generics: ArrayList cannot store raw primitives like int directly—use wrapper classes such as ArrayList<Integer> or stick to int[] when performance and minimal memory overhead matter most." />

          {/* Section 05 */}
          <Pointer {...tableOfContent[4]} />
          <BulletList
            title="Choosing Between Static Array, ArrayList & LinkedList"
            list={[
              <>
                <strong>Use a Static Array (<Code code="int[]" />):</strong> When the length is fixed/known ahead of
                time, you want zero boxing overhead for primitives, or maximum CPU cache locality.
              </>,
              <>
                <strong>Use <Code code="ArrayList" /> (Default Choice):</strong> When you mostly append items to the end
                and read by index (<Code code="get(i)" />), while size grows dynamically.
              </>,
              <>
                <strong>Use <Code code="LinkedList" />:</strong> When your workload frequently inserts or removes nodes at
                the head/ends without needing <Code code="O(1)" /> random index jumps.
              </>,
            ]}
          />

          {/* Section 06 */}
          <Pointer {...tableOfContent[5]} />
          <Checklist
            list={[
              "Arrays store same-type elements contiguously in memory, enabling O(1) index access via address math.",
              "Indexes run from 0 to length - 1; going out of bounds throws ArrayIndexOutOfBoundsException.",
              "Inserting or deleting at the start or middle costs O(n) because neighbors must shift.",
              "ArrayList wraps a backing array and grows dynamically (~1.5x), achieving O(1) amortized append.",
              "Prefer ArrayList or int[] for index-heavy lookups and cache performance over LinkedList.",
            ]}
          />

          <div className="mt-10 flex items-center justify-between border-t pt-6 border-(--border) text-[12px] font-mono">
            <Link
              href="/blog/data-structures-and-algorithms"
              className="text-(--text-2) hover:text-(--text) hover:underline underline-offset-4"
            >
              ← ALL DSA ARTICLES
            </Link>
            <Link
              href="/blog/data-structures-and-algorithms/linked-list"
              className="text-(--text) font-medium hover:underline underline-offset-4"
            >
              NEXT: LINKEDLIST IN JAVA →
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
