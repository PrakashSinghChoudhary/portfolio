"use client";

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
import InvertTreeVisualizer from "./InvertTreeVisualizer";
import {
  bottomUpVariantCode,
  breadcrumbs,
  calloutMirrorIdea,
  calloutSwapTrap,
  date,
  leetCodeInvertCode,
  tableOfContent,
} from "./data";

export default function InvertBinaryTreePage() {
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
              text="DSA in Java • LeetCode #226"
              timeToRead="06 MINS"
            />
            <ArticleTitle title="Invert Binary Tree with Recursion in Java (Animated)" />
            <ArticleDescription
              content="Watch step-by-step how recursive DFS flips a binary tree left-to-right in real time—complete with an interactive node animation, live JVM Call Stack view, and Big O breakdown."
            />
            <Author date={date} />
          </div>
          <ArticleAside
            tableOfContent={tableOfContent}
            tags={["DSA", "Java", "LeetCode", "Binary Tree", "Recursion"]}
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
              <strong>Invert Binary Tree</strong> (LeetCode #226) is one of the cleanest problems for building intuition
              around <strong>recursion on trees</strong>. Given the <Code code="root" /> of a binary tree, your goal is
              to return its left-to-right mirror image.
            </p>
            <p className="main-content">
              Instead of staring at static arrows, hit play below to watch how each recursive call swaps subtrees and
              pushes/pops frames on the JVM Call Stack.
            </p>
          </div>

          <Callout data={calloutMirrorIdea} />

          {/* Section 01: Live Animation */}
          <Pointer {...tableOfContent[0]} />
          <p className="content">
            Watch the 13-node tree below: first root <Code code="10" /> swaps its entire left (<Code code="5" />) and
            right (<Code code="15" />) subtrees—carrying all 4 levels smoothly across with their curved edges. Notice how
            asymmetric branches like <Code code="7 → null, 9" /> and <Code code="12 → 11, null" /> also flip cleanly
            across <Code code="null" /> slots!
          </p>

          <InvertTreeVisualizer />

          {/* Section 02: Intuition */}
          <Pointer {...tableOfContent[1]} />
          <p className="content">
            Why does recursion fit tree problems so naturally? Because every subtree inside a binary tree is itself a
            smaller binary tree! If we know how to invert one node and trust recursion to invert both child subtrees, the
            entire solution boils down to three steps:
          </p>

          <NumberedList
            heading="The 3-Step Recursive Recipe"
            list={[
              <>
                <strong>Base Case:</strong> If <Code code="root == null" />, stop and return <Code code="null" />. An
                empty tree is already inverted.
              </>,
              <>
                <strong>Work on Current Node:</strong> Swap <Code code="root.left" /> and <Code code="root.right" />{" "}
                using a <Code code="temp" /> variable.
              </>,
              <>
                <strong>Recurse Down:</strong> Call <Code code="invertTree(root.left)" /> and{" "}
                <Code code="invertTree(root.right)" /> so every node underneath does the exact same swap.
              </>,
            ]}
          />

          <Callout data={calloutSwapTrap} />

          {/* Section 03: Complete Java Solution */}
          <Pointer {...tableOfContent[2]} />
          <p className="content">
            Here is the full runnable Java program implementing <Code code="TreeNode" /> and LeetCode&apos;s{" "}
            <Code code="invertTree" /> method, along with a level-order helper to verify the output:
          </p>

          <CodeBlock
            filename="Solution.java"
            code={leetCodeInvertCode}
            langLabel="Java"
          />

          <Note note="Notice in Java: you can also invert bottom-up (post-order)—recurse left and right first, store their returned roots, and assign root.left = rightInverted; root.right = leftInverted;. Both top-down and bottom-up take the exact same O(n) time!" />

          <CodeBlock
            filename="BottomUpAlternative.java"
            code={bottomUpVariantCode}
            langLabel="Java"
          />

          {/* Section 04: Complexity */}
          <Pointer {...tableOfContent[3]} />
          <BulletList
            title="Time & Space Complexity"
            list={[
              <>
                <strong>Time Complexity — O(n):</strong> Every node in the tree (<Code code="n" /> total nodes) is
                visited exactly once, and swapping two pointers takes <Code code="O(1)" /> work per node.
              </>,
              <>
                <strong>Space Complexity — O(h):</strong> No extra data structure is allocated, but each active
                recursive call sits on the JVM Call Stack up to the height <Code code="h" /> of the tree. That means{" "}
                <strong>O(log n)</strong> on a balanced tree and <strong>O(n)</strong> worst case on a skewed
                one-sided tree.
              </>,
            ]}
          />

          {/* Section 05: Recap */}
          <Pointer {...tableOfContent[4]} />
          <Checklist
            list={[
              "Base case: if (root == null) return null; stops recursion cleanly at leaf children.",
              "Always save one child in a temp reference before swapping root.left and root.right.",
              "Both pre-order (swap then recurse) and post-order (recurse then swap) produce the same inverted tree.",
              "Runs in O(n) time and O(h) recursion stack space—O(log n) balanced, O(n) worst-case skewed.",
            ]}
          />

          <div className="mt-10 flex items-center justify-between border-t pt-6 border-(--border) text-[12px] font-mono">
            <Link
              href="/blog/data-structures-and-algorithms#leetcode"
              className="text-(--text-2) hover:text-(--text) hover:underline underline-offset-4"
            >
              ← LEETCODE TRACK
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
