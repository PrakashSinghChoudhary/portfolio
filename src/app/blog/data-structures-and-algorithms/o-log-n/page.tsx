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
  binarySearchCode,
  breadcrumbs,
  calloutSortedRequirement,
  date,
  tableOfContent,
} from "./data";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleMeta from "@/components/ArticleMeta";
import Checklist from "@/components/Checklist";
import Code from "@/components/Code";
import Note from "@/components/Note";
import Callout from "@/components/Callout";
import CodeBlock from "@/components/CodeBlock";

export default function BigOLogNPage() {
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
              timeToRead="05 MINS"
            />
            <ArticleTitle title="Big O: O(log n) Logarithmic Time Explained Simply" />
            <ArticleDescription
              content="Learn why O(log n) is a superpower in algorithms—search over 2 billion sorted items in just 31 steps by cutting the problem in half every round."
            />
            <Author date={date} />
          </div>
          <ArticleAside
            tableOfContent={tableOfContent}
            tags={["DSA", "Java", "Big O", "O(log n)", "Binary Search"]}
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
              Now let&apos;s look at <strong>O(log n)</strong> (pronounced &ldquo;O of log n&rdquo;). Aside from{" "}
              <Code code="O(1)" /> constant time, <Code code="O(log n)" /> is the next most efficient Big O complexity
              you will ever use.
            </p>
            <p className="main-content">
              To see why it is so fast, let&apos;s look at searching for the number <Code code="1" /> inside a sorted
              array of 8 numbers: <Code code="{1, 2, 3, 4, 5, 6, 7, 8}" />.
            </p>
          </div>

          <Callout data={calloutSortedRequirement} />

          {/* Section 01: Halving a Sorted Array */}
          <Pointer {...tableOfContent[0]} />
          <p className="content">
            What is the quickest way to find <Code code="1" /> in <Code code="[1, 2, 3, 4, 5, 6, 7, 8]" />? Instead of
            checking items one by one from left to right, <strong>cut the array in half</strong>:
          </p>

          <Image
            src="/images/big-o-log-n-halving.svg"
            alt="Cutting an 8-element sorted array in half to find 1 in 3 steps"
            width={1280}
            height={720}
            sizes="(max-width: 768px) 100vw, 800px"
            className="image"
          />

          <BulletList
            title="Three Cuts to Find Number 1"
            list={[
              <>
                <strong>Step 1:</strong> Check if <Code code="1" /> is in the first half (<Code code="[1, 2, 3, 4]" />)
                or second half (<Code code="[5, 6, 7, 8]" />). It is not in the second half—so we throw those 4 items
                away!
              </>,
              <>
                <strong>Step 2:</strong> Cut <Code code="[1, 2, 3, 4]" /> in half and discard <Code code="[3, 4]" />.
              </>,
              <>
                <strong>Step 3:</strong> Cut <Code code="[1, 2]" /> in half, discard <Code code="[2]" />, and we land
                straight on <Code code="1" />!
              </>,
            ]}
          />

          <p className="content">
            Throwing away 4 items on Step 1 might look small on an 8-item array—but if your array holds{" "}
            <strong>1,000,000 items</strong>, Step 1 instantly eliminates <strong>500,000 items</strong> without ever
            looking at them!
          </p>

          {/* Section 02: Binary Search in Java */}
          <Pointer {...tableOfContent[1]} />
          <p className="content">
            In Java, cutting a sorted array in half repeatedly is called <strong>Binary Search</strong>:
          </p>

          <CodeBlock
            filename="BinarySearchDemo.java"
            code={binarySearchCode}
            langLabel="Java"
          />

          {/* Section 03: Understanding Logarithms Simply */}
          <Pointer {...tableOfContent[2]} />
          <p className="content">
            Look at the math behind those <strong>3 steps</strong> on our <strong>8-item</strong> array:
          </p>

          {/* Visual Blueprint: Exponent vs Logarithm */}
          <div className="my-8 rounded-xl border bg-(--bg-2) p-6 border-(--border)">
            <div className="text-[11px] font-mono tracking-[0.1em] text-(--text-3) uppercase">
              Architecture Blueprint • Turning Powers Into Logarithms
            </div>
            <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
              <div className="rounded-lg border bg-(--bg) p-4 text-center border-(--border)">
                <div className="font-mono text-[10px] text-(--text-3) uppercase">As an Exponent</div>
                <div className="mt-1 font-mono text-[20px] font-semibold text-(--text)">2³ = 8</div>
                <div className="mt-1 text-[12px] text-(--text-2)">2 × 2 × 2 = 8 items</div>
              </div>

              <div className="rounded-lg border bg-(--bg) p-4 text-center border-(--border)">
                <div className="font-mono text-[10px] text-(--text-3) uppercase">As a Logarithm</div>
                <div className="mt-1 font-mono text-[20px] font-semibold text-(--text)">log₂(8) = 3</div>
                <div className="mt-1 text-[12px] text-(--text-2)">&ldquo;2 to the what = 8?&rdquo;</div>
              </div>

              <div className="rounded-lg border-2 border-(--text) bg-(--bg) p-4 text-center shadow-xs">
                <div className="font-mono text-[10px] text-(--text-3) uppercase">Real-World Scale</div>
                <div className="mt-1 font-mono text-[18px] font-semibold text-emerald-500">2³¹ &gt; 2 Billion</div>
                <div className="mt-1 text-[12px] text-(--text-2)">Found in at most 31 steps!</div>
              </div>
            </div>
          </div>

          <p className="content">
            That is all <Code code="log₂(8) = 3" /> means in plain English:
          </p>

          <BulletList
            title="Two Easy Ways to Read log₂(8) = 3"
            list={[
              <>
                <strong>&ldquo;2 to the WHAT power equals 8?&rdquo;</strong> Since <Code code="2³ = 8" />, the answer is{" "}
                <strong>3</strong>.
              </>,
              <>
                <strong>&ldquo;How many times do I divide 8 by 2 to get down to 1 item?&rdquo;</strong>{" "}
                <Code code="8 → 4 → 2 → 1" /> takes <strong>3 times</strong>.
              </>,
            ]}
          />

          <p className="content">
            Now see why <Code code="O(log n)" /> is magic at scale: take a number over <strong>2 billion</strong> (
            <Code code="2,147,483,648" />). How many times do you have to cut 2+ billion items in half to reach 1 item?
            Only <strong>31 times</strong> (<Code code="2³¹" />)!
          </p>

          {/* Section 04: Graph & O(n log n) */}
          <Pointer {...tableOfContent[3]} />
          <p className="content">
            Now let&apos;s plot <Code code="O(log n)" /> on our Big O graph alongside <Code code="O(1)" />,{" "}
            <Code code="O(n)" />, and <Code code="O(n²)" />:
          </p>

          <Image
            src="/images/big-o-log-n-graph.svg"
            alt="Big O Graph showing O(log n), O(1), O(n), O(n log n), and O(n^2)"
            width={1280}
            height={720}
            sizes="(max-width: 768px) 100vw, 800px"
            className="image"
          />

          <p className="content">
            Notice how flat and efficient <Code code="O(log n)" /> stays even as <Code code="n" /> gets huge! Almost
            everything you encounter in DSA falls into those four curves—with one notable fifth curve shown on the chart:
          </p>

          <Note note="Meet O(n log n): You will see this curve with efficient sorting algorithms like Merge Sort and Quick Sort (the fastest general-purpose sorting complexity possible for comparison sorts)." />

          {/* Section 05: Recap */}
          <Pointer {...tableOfContent[4]} />
          <Checklist
            list={[
              "O(log n) cuts the problem size in half on every step—which requires the array to be sorted.",
              "Finding an item among 8 elements takes at most 3 steps because 2³ = 8 (log₂(8) = 3).",
              "Searching over 2 billion sorted items takes at most 31 steps (log₂(2³¹) = 31).",
              "On a graph, O(log n) stays very flat—second only to O(1) in efficiency.",
              "You will also see O(n log n) in fast sorting algorithms such as Merge Sort and Quick Sort.",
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
