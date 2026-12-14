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
import MaxDepthVisualizer from "./MaxDepthVisualizer";
import {
  breadcrumbs,
  calloutCountNodes,
  calloutSnapshotQueueSize,
  complexityRows,
  date,
  iterativeBfsCode,
  recursiveDfsCode,
  tableOfContent,
} from "./data";

export default function MaxDepthBinaryTreePage() {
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
              text="DSA in Java • LeetCode #104"
              timeToRead="06 MINS"
            />
            <ArticleTitle title="Maximum Depth of Binary Tree in Java (Animated)" />
            <ArticleDescription
              content="Watch how DFS bubbles heights up from null leaves to compute 1 + max(left, right) on a 12-node tree—plus iterative level-order BFS with a Queue and full Big O trade-offs."
            />
            <Author date={date} />
          </div>
          <ArticleAside
            tableOfContent={tableOfContent}
            tags={["DSA", "Java", "LeetCode", "DFS", "BFS"]}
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
              <strong>Maximum Depth of Binary Tree</strong> (LeetCode #104) asks a classic question: starting at{" "}
              <Code code="root" />, what is the longest root-to-leaf path in the tree?
            </p>
            <p className="main-content">
              It is one of the best problems for mastering bottom-up tree recursion because every parent only needs two
              numbers from below: how deep its left subtree is and how deep its right subtree is.
            </p>
          </div>

          <Callout data={calloutCountNodes} />

          {/* Section 01: Interactive Animation */}
          <Pointer {...tableOfContent[0]} />
          <p className="content">
            Press Play below to trace a 12-node, 5-level binary tree. Watch the cursor descend down to leaf nodes (
            <Code code="d=1" />), bubble heights upward with <Code code="1 + Math.max(left, right)" />, and highlight
            the winning depth-5 path (<Code code="10 → 20 → 28 → 35 → 40" />):
          </p>

          <MaxDepthVisualizer />

          {/* Section 02: Intuition */}
          <Pointer {...tableOfContent[1]} />
          <NumberedList
            heading="How Recursive DFS Computes Height Bottom-Up"
            list={[
              <>
                <strong>Base Case (<Code code="root == null" />):</strong> An empty subtree has zero nodes, so return{" "}
                <Code code="0" />.
              </>,
              <>
                <strong>Recurse Left &amp; Right:</strong> Compute <Code code="leftDepth = maxDepth(root.left)" /> and{" "}
                <Code code="rightDepth = maxDepth(root.right)" />.
              </>,
              <>
                <strong>Pick the Winner + Add 1:</strong> Take <Code code="Math.max(leftDepth, rightDepth)" /> for the
                deeper child and add <Code code="+ 1" /> to include the current node itself.
              </>,
            ]}
          />

          {/* Section 03: Recursive DFS Solution */}
          <Pointer {...tableOfContent[2]} />
          <p className="content">
            Here is the full runnable Java solution testing the exact 12-node tree shown in the animation above:
          </p>

          <CodeBlock
            filename="Solution.java"
            code={recursiveDfsCode}
            langLabel="Java"
          />

          <Note note="Notice how clean 4-line post-order recursion is: every node waits for both child heights first, picks the larger one, and adds 1." />

          {/* Section 04: Iterative BFS Alternative */}
          <Pointer {...tableOfContent[3]} />
          <p className="content">
            You can also solve this without recursion using <strong>Breadth-First Search (BFS)</strong> with a{" "}
            <Code code="Queue" />. Instead of diving to leaves, BFS counts one full horizontal level per loop iteration:
          </p>

          <Image
            src="/images/dsa-max-depth-dfs-bfs.svg"
            alt="Comparing Recursive DFS bottom-up height vs Iterative BFS level-order queue counting"
            width={1280}
            height={720}
            sizes="(max-width: 768px) 100vw, 800px"
            className="image"
          />

          <Callout data={calloutSnapshotQueueSize} />

          <CodeBlock
            filename="BfsMaxDepth.java"
            code={iterativeBfsCode}
            langLabel="Java"
          />

          {/* Section 05: Time & Space Complexity */}
          <Pointer {...tableOfContent[4]} />
          <div className="my-6 overflow-x-auto rounded-xl border border-(--border)">
            <table className="w-full text-left text-sm border-collapse">
              <thead>
                <tr className="border-b border-(--border) bg-(--bg-2) font-mono text-[11px] uppercase tracking-wider text-(--text-3)">
                  <th className="px-4 py-3">Approach</th>
                  <th className="px-4 py-3">Time</th>
                  <th className="px-4 py-3">Space</th>
                  <th className="px-4 py-3">Trade-Off</th>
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
              "Maximum depth counts nodes along the longest root-to-leaf path (null returns 0).",
              "Recursive DFS computes 1 + Math.max(maxDepth(root.left), maxDepth(root.right)) bottom-up.",
              "Iterative BFS uses a Queue and snapshots levelSize = queue.size() to increment depth once per level.",
              "Both approaches run in O(n) time; DFS uses O(height) stack space while BFS uses O(width) queue space.",
            ]}
          />

          <div className="mt-10 flex items-center justify-between border-t pt-6 border-(--border) text-[12px] font-mono">
            <Link
              href="/blog/data-structures-and-algorithms/invert-binary-tree"
              className="text-(--text-2) hover:text-(--text) hover:underline underline-offset-4"
            >
              ← INVERT BINARY TREE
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
