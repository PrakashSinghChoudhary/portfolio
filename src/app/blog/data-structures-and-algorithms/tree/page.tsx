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
import Pointer from "@/components/Pointer";
import {
  breadcrumbs,
  bstBigORows,
  bstImplementationCode,
  calloutForkedLinkedList,
  calloutSkewedTreeTrap,
  date,
  tableOfContent,
  treeTraversalsCode,
} from "./data";

export default function TreeDataStructurePage() {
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
              text="DSA in Java • Hierarchical Data Structures"
              timeToRead="08 MINS"
            />
            <ArticleTitle title="Trees &amp; Binary Search Trees (BST) in Java" />
            <ArticleDescription
              content="Understand how Tree data structures organize hierarchical data: root, leaves, Binary Search Trees (BST), O(log n) lookup, full Java insert/contains code, and BFS vs. DFS traversals."
            />
            <Author date={date} />
          </div>
          <ArticleAside
            tableOfContent={tableOfContent}
            tags={["DSA", "Java", "Trees", "BST", "Data Structures"]}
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
              Arrays, LinkedLists, Stacks, and Queues are all <strong>linear</strong> data structures—items line up one
              after another. A <strong>Tree</strong> breaks out of a straight line into a branching hierarchy, making
              searching, sorting, and organizing nested data fast and natural.
            </p>
            <p className="main-content">
              Trees show up everywhere in real engineering: folders on your laptop, HTML DOM elements in browsers,
              Java&apos;s <Code code="TreeMap" />, and B+ Trees indexing millions of database rows.
            </p>
          </div>

          <Callout data={calloutForkedLinkedList} />

          {/* Section 01: Terminology & Types */}
          <Pointer {...tableOfContent[0]} />
          <p className="content">
            Unlike nature, computer science trees grow upside down—starting from a single <strong>root</strong> at the
            top and branching downward to <strong>leaf nodes</strong> at the bottom:
          </p>

          <Image
            src="/images/dsa-tree-anatomy.svg"
            alt="Anatomy of a Binary Tree showing root, parents, siblings, subtrees, edges, and leaf nodes"
            width={1280}
            height={720}
            sizes="(max-width: 768px) 100vw, 800px"
            className="image"
          />

          <BulletList
            title="Key Terms & Three Binary Tree Shapes"
            list={[
              <>
                <strong>Root &amp; Leaves:</strong> The topmost node with no parent is the <strong>root</strong> (47).
                Nodes with zero children (<Code code="left == null && right == null" />) are <strong>leaves</strong>.
              </>,
              <>
                <strong>Full Binary Tree:</strong> Every node has either <strong>0 or 2</strong> children—never just 1.
              </>,
              <>
                <strong>Complete Binary Tree:</strong> Every level is completely filled except possibly the bottom level,
                which fills strictly left-to-right (used by Heaps!).
              </>,
              <>
                <strong>Perfect Binary Tree:</strong> Every non-leaf has 2 children and all leaves sit at the exact same
                depth (with <Code code="2^h - 1" /> total nodes).
              </>,
            ]}
          />

          {/* Section 02: BST & Big O */}
          <Pointer {...tableOfContent[1]} />
          <p className="content">
            A general Binary Tree has no ordering rule. A <strong>Binary Search Tree (BST)</strong> adds one simple
            ordering rule that unlocks binary-search speed: for every node, <strong>left &lt; node &lt; right</strong>.
          </p>

          <Image
            src="/images/dsa-bst-lookup.svg"
            alt="Balanced Binary Search Tree O(log n) lookup vs O(n) Skewed Worst Case"
            width={1280}
            height={720}
            sizes="(max-width: 768px) 100vw, 800px"
            className="image"
          />

          <div className="my-6 overflow-x-auto rounded-xl border border-(--border)">
            <table className="w-full text-left text-sm border-collapse">
              <thead>
                <tr className="border-b border-(--border) bg-(--bg-2) font-mono text-[11px] uppercase tracking-wider text-(--text-3)">
                  <th className="px-4 py-3">Operation</th>
                  <th className="px-4 py-3">BST (Balanced)</th>
                  <th className="px-4 py-3">BST (Skewed)</th>
                  <th className="px-4 py-3">LinkedList</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-(--border)">
                {bstBigORows.map((row) => (
                  <tr key={row.op} className="bg-(--bg)">
                    <td className="px-4 py-2.5 font-mono font-semibold text-(--text)">{row.op}</td>
                    <td className="px-4 py-2.5 font-mono text-xs text-(--text)">{row.avgBst}</td>
                    <td className="px-4 py-2.5 font-mono text-xs text-(--text-2)">{row.worstBst}</td>
                    <td className="px-4 py-2.5 font-mono text-xs text-(--text-2)">{row.linkedList}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <Callout data={calloutSkewedTreeTrap} />

          {/* Section 03: Build BST in Java */}
          <Pointer {...tableOfContent[2]} />
          <p className="content">
            Implementing <Code code="insert" /> and <Code code="contains" /> on a Binary Search Tree means starting a{" "}
            <Code code="temp" /> pointer at <Code code="root" /> and stepping left when <Code code="value < temp.value" />{" "}
            or right when <Code code="value > temp.value" />:
          </p>

          <CodeBlock
            filename="BinarySearchTree.java"
            code={bstImplementationCode}
            langLabel="Java"
          />

          <Note note="Because each node only moves down one level per comparison, a balanced BST with 1,000,000 items takes at most ~20 comparisons to find or insert an item!" />

          {/* Section 04: Tree Traversals */}
          <Pointer {...tableOfContent[3]} />
          <p className="content">
            Unlike arrays, trees don&apos;t have a single natural start-to-end order. There are four standard ways to
            visit every node:
          </p>

          <BulletList
            title="The 4 Tree Traversals"
            list={[
              <>
                <strong>BFS (Level-Order):</strong> Visits row by row from top to bottom using a <Code code="Queue" />.
              </>,
              <>
                <strong>DFS Pre-Order (<Code code="Root → Left → Right" />):</strong> Great for cloning or serializing a
                tree shape.
              </>,
              <>
                <strong>DFS In-Order (<Code code="Left → Root → Right" />):</strong> Visits nodes in{" "}
                <strong>sorted ascending order</strong> on any valid Binary Search Tree!
              </>,
              <>
                <strong>DFS Post-Order (<Code code="Left → Right → Root" />):</strong> Visits children first—ideal for
                computing tree height or deleting child nodes bottom-up.
              </>,
            ]}
          />

          <CodeBlock
            filename="TreeTraversals.java"
            code={treeTraversalsCode}
            langLabel="Java"
          />

          {/* Section 05: Recap */}
          <Pointer {...tableOfContent[4]} />
          <Checklist
            list={[
              "Binary Tree nodes store value, left, and right references starting from root.",
              "A Binary Search Tree maintains left < parent < right so lookups halve the search space each step.",
              "Balanced BST insert/contains/remove run in O(log n) average time, degrading to O(n) only when skewed.",
              "BFS uses a Queue to scan level-by-level; DFS In-Order yields sorted values from any BST.",
            ]}
          />

          <div className="mt-10 flex items-center justify-between border-t pt-6 border-(--border) text-[12px] font-mono">
            <Link
              href="/blog/data-structures-and-algorithms/queue"
              className="text-(--text-2) hover:text-(--text) hover:underline underline-offset-4"
            >
              ← QUEUE IN JAVA
            </Link>
            <Link
              href="/blog/data-structures-and-algorithms/invert-binary-tree"
              className="text-(--text) font-medium hover:underline underline-offset-4"
            >
              TRY LEETCODE: INVERT BINARY TREE →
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
