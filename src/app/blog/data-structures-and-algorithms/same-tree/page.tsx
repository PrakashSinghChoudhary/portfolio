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
import SameTreeVisualizer from "./SameTreeVisualizer";
import {
  breadcrumbs,
  calloutLockstep,
  calloutNullOrderTrap,
  complexityRows,
  date,
  iterativeSameTreeCode,
  recursiveSameTreeCode,
  tableOfContent,
} from "./data";

export default function SameTreePage() {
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
              text="DSA in Java • LeetCode #100"
              timeToRead="06 MINS"
            />
            <ArticleTitle title="Same Tree in Java: Lockstep Recursion &amp; BFS (Animated)" />
            <ArticleDescription
              content="Watch two tree cursors compare structure and node values side by side in lockstep—toggle between a full match (true) and early-exit mismatch short-circuiting (false)."
            />
            <Author date={date} />
          </div>
          <ArticleAside
            tableOfContent={tableOfContent}
            tags={["DSA", "Java", "LeetCode", "Binary Tree", "DFS"]}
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
              <strong>Same Tree</strong> (LeetCode #100) gives you the roots of two binary trees, <Code code="p" /> and{" "}
              <Code code="q" />, and asks whether they are identical.
            </p>
            <p className="main-content">
              Instead of serializing both trees into lists first, you can compare both trees simultaneously—stepping left
              and right together in <strong>lockstep</strong> and stopping the instant any difference appears.
            </p>
          </div>

          <Callout data={calloutLockstep} />

          {/* Section 01: Live Dual-Tree Animation */}
          <Pointer {...tableOfContent[0]} />
          <p className="content">
            Use the toggle inside the visualizer below to watch both scenarios: first two identical 8-node trees
            confirming <Code code="true" />, then a mismatch (<Code code="8 != 99" />) triggering{" "}
            <Code code="&&" /> short-circuiting before the right subtree is even touched!
          </p>

          <SameTreeVisualizer />

          {/* Section 02: The 3 Cases */}
          <Pointer {...tableOfContent[1]} />
          <p className="content">
            Every single recursive call <Code code="isSameTree(p, q)" /> boils down to checking three clean possibilities
            in order:
          </p>

          <Image
            src="/images/dsa-same-tree-cases.svg"
            alt="Three base and recursive cases in Same Tree: both null, mismatch, and recurse left && right"
            width={1280}
            height={720}
            sizes="(max-width: 768px) 100vw, 800px"
            className="image"
          />

          <NumberedList
            heading="Exact Order of Checks"
            list={[
              <>
                <strong>Both <Code code="null" />:</strong> <Code code="if (p == null && q == null) return true;" /> —
                both branches ended together, so this leaf boundary matches.
              </>,
              <>
                <strong>One <Code code="null" /> OR Values Differ:</strong>{" "}
                <Code code="if (p == null || q == null || p.val != q.val) return false;" /> — catches both shape
                mismatches and value mismatches safely.
              </>,
              <>
                <strong>Compare Subtrees with <Code code="&&" />:</strong> Return{" "}
                <Code code="isSameTree(p.left, q.left) && isSameTree(p.right, q.right)" />. If the left subtree returns{" "}
                <Code code="false" />, Java short-circuits without checking the right subtree!
              </>,
            ]}
          />

          <Callout data={calloutNullOrderTrap} />

          {/* Section 03: Recursive DFS Code */}
          <Pointer {...tableOfContent[2]} />
          <p className="content">
            Here is the complete runnable Java implementation matching both trees animated above:
          </p>

          <CodeBlock
            filename="Solution.java"
            code={recursiveSameTreeCode}
            langLabel="Java"
          />

          {/* Section 04: Iterative BFS Code */}
          <Pointer {...tableOfContent[3]} />
          <p className="content">
            You can also compare node pairs iteratively using a <Code code="Queue" /> by offering{" "}
            <Code code="(first.left, second.left)" /> and <Code code="(first.right, second.right)" /> side by side:
          </p>

          <CodeBlock
            filename="BfsSameTree.java"
            code={iterativeSameTreeCode}
            langLabel="Java"
          />

          <Note note="Watch out in Java: ArrayDeque throws a NullPointerException if you pass null to offer(). Use LinkedList<TreeNode> when enqueuing possibly-null tree children!" />

          {/* Section 05: Time & Space Complexity */}
          <Pointer {...tableOfContent[4]} />
          <div className="my-6 overflow-x-auto rounded-xl border border-(--border)">
            <table className="w-full text-left text-sm border-collapse">
              <thead>
                <tr className="border-b border-(--border) bg-(--bg-2) font-mono text-[11px] uppercase tracking-wider text-(--text-3)">
                  <th className="px-4 py-3">Approach</th>
                  <th className="px-4 py-3">Time</th>
                  <th className="px-4 py-3">Space</th>
                  <th className="px-4 py-3">Notes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-(--border)">
                {complexityRows.map((row) => (
                  <tr key={row.approach} className="bg-(--bg)">
                    <td className="px-4 py-2.5 font-mono font-semibold text-(--text)">{row.approach}</td>
                    <td className="px-4 py-2.5 font-mono text-xs text-(--text)">{row.time}</td>
                    <td className="px-4 py-2.5 font-mono text-xs text-(--text)">{row.space}</td>
                    <td className="px-4 py-2.5 text-(--text-2)">{row.notes}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Section 06: Recap */}
          <Pointer {...tableOfContent[5]} />
          <Checklist
            list={[
              "Check 'p == null && q == null' first (returns true) before checking values.",
              "Next check 'p == null || q == null || p.val != q.val' (returns false) to catch structure or value differences.",
              "Recurse with 'isSameTree(p.left, q.left) && isSameTree(p.right, q.right)' so false short-circuits early.",
              "For iterative BFS, use LinkedList instead of ArrayDeque so null leaf slots can sit safely in the queue.",
            ]}
          />

          <div className="mt-10 flex items-center justify-between border-t pt-6 border-(--border) text-[12px] font-mono">
            <Link
              href="/blog/data-structures-and-algorithms/maximum-depth-of-binary-tree"
              className="text-(--text-2) hover:text-(--text) hover:underline underline-offset-4"
            >
              ← MAXIMUM DEPTH OF BINARY TREE
            </Link>
            <Link
              href="/blog/data-structures-and-algorithms"
              className="text-(--text) font-medium hover:underline underline-offset-4"
            >
              ALL DSA ARTICLES →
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
