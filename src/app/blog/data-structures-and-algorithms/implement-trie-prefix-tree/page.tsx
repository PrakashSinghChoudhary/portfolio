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
import ImplementTrieVisualizer from "./ImplementTrieVisualizer";
import {
  breadcrumbs,
  calloutPrefixVsWordTrap,
  calloutSharedHelper,
  complexityRows,
  date,
  leetCodeTrieCode,
  tableOfContent,
} from "./data";

export default function ImplementTrieLeetCodePage() {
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
              text="DSA in Java • LeetCode #208"
              timeToRead="06 MINS"
            />
            <ArticleTitle title="Implement Trie (Prefix Tree) in Java — LeetCode #208 (Animated)" />
            <ArticleDescription
              content="Step through LeetCode #208's official 'apple' / 'app' test sequence with an interactive animation, clean shared findNode() helper design, and O(L) runtime analysis."
            />
            <Author date={date} />
          </div>
          <ArticleAside
            tableOfContent={tableOfContent}
            tags={["DSA", "Java", "LeetCode", "Trie", "Prefix Tree"]}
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
              <strong>Implement Trie (Prefix Tree)</strong> (LeetCode #208) asks you to design a <Code code="Trie" />{" "}
              class with three operations for lowercase English strings (<Code code="'a'..'z'" />):{" "}
              <Code code="insert(word)" />, <Code code="search(word)" />, and <Code code="startsWith(prefix)" />.
            </p>
            <p className="main-content">
              If you want the deeper theory and extra operations like <Code code="autocomplete" /> and{" "}
              <Code code="delete" /> first, read our{" "}
              <Link
                href="/blog/data-structures-and-algorithms/trie"
                className="underline underline-offset-4 text-(--text)"
              >
                Trie Data Structure guide
              </Link>{" "}
              — or press Play below to step straight through LeetCode #208!
            </p>
          </div>

          <Callout data={calloutSharedHelper} />

          {/* Section 01: Interactive Animation */}
          <Pointer {...tableOfContent[0]} />
          <p className="content">
            Watch what happens during LeetCode&apos;s famous test case: <Code code='insert("apple")' />,{" "}
            <Code code='search("apple") → true' />, <Code code='search("app") → false' />,{" "}
            <Code code='startsWith("app") → true' />, <Code code='insert("app")' />, and finally{" "}
            <Code code='search("app") → true' />:
          </p>

          <ImplementTrieVisualizer />

          {/* Section 02: Shared Helper & Before/After Diagram */}
          <Pointer {...tableOfContent[1]} />
          <p className="content">
            The key insight behind LeetCode #208 is how <Code code='insert("app")' /> allocates{" "}
            <strong>zero new nodes</strong> after <Code code='"apple"' /> is already in the tree—it walks{" "}
            <Code code="a → p → p" /> and sets <Code code="isEnd = true" /> on the existing second <Code code="p" />:
          </p>

          <Image
            src="/images/dsa-leetcode-208-trace.svg"
            alt="LeetCode 208 before and after insert('app') flipping isEnd from false to true"
            width={1280}
            height={720}
            sizes="(max-width: 768px) 100vw, 800px"
            className="image"
          />

          <NumberedList
            heading="How the Three Methods Work Together"
            list={[
              <>
                <strong><Code code="insert(word)" />:</strong> Walk <Code code="ch - 'a'" /> at each step, create a new{" "}
                <Code code="Node()" /> only if missing, and mark <Code code="curr.isEnd = true" /> at the last character.
              </>,
              <>
                <strong><Code code="findNode(str)" />:</strong> Private helper that walks <Code code="str" /> without
                allocating anything—returning <Code code="null" /> early if any slot is empty.
              </>,
              <>
                <strong><Code code="search(word)" /> vs. <Code code="startsWith(prefix)" />:</strong>{" "}
                <Code code="startsWith" /> only checks <Code code="findNode(prefix) != null" />, while{" "}
                <Code code="search" /> adds <Code code="&& node.isEnd" />!
              </>,
            ]}
          />

          <Callout data={calloutPrefixVsWordTrap} />

          {/* Section 03: Complete Java Solution */}
          <Pointer {...tableOfContent[2]} />
          <p className="content">
            Here is the exact submission-ready Java class for LeetCode #208 using an array <Code code="Node[26]" /> for
            maximum speed (avoiding <Code code="HashMap" /> boxing overhead since only <Code code="'a'..'z'" /> appear):
          </p>

          <CodeBlock
            filename="Trie.java"
            code={leetCodeTrieCode}
            langLabel="Java"
          />

          <Note note="Using word.charAt(i) in a simple for-loop avoids creating an extra char[] copy from toCharArray(), saving small per-call allocations across 30,000 LeetCode calls!" />

          {/* Section 04: Complexity */}
          <Pointer {...tableOfContent[3]} />
          <div className="my-6 overflow-x-auto rounded-xl border border-(--border)">
            <table className="w-full text-left text-sm border-collapse">
              <thead>
                <tr className="border-b border-(--border) bg-(--bg-2) font-mono text-[11px] uppercase tracking-wider text-(--text-3)">
                  <th className="px-4 py-3">Operation</th>
                  <th className="px-4 py-3">Time</th>
                  <th className="px-4 py-3">Auxiliary Space</th>
                  <th className="px-4 py-3">Why</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-(--border)">
                {complexityRows.map((row) => (
                  <tr key={row.method} className="bg-(--bg)">
                    <td className="px-4 py-2.5 font-mono font-semibold text-(--text)">{row.method}</td>
                    <td className="px-4 py-2.5 font-mono text-xs text-emerald-600 font-semibold">{row.time}</td>
                    <td className="px-4 py-2.5 font-mono text-xs text-(--text)">{row.space}</td>
                    <td className="px-4 py-2.5 text-(--text-2)">{row.detail}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Section 05: Recap */}
          <Pointer {...tableOfContent[4]} />
          <Checklist
            list={[
              "Use Node[26] indexed via ch - 'a' since LeetCode #208 limits inputs to lowercase English letters.",
              "Share one private findNode(String str) loop between search() and startsWith() to avoid duplicate code.",
              "search() requires node != null && node.isEnd; startsWith() only requires node != null.",
              "All three operations—insert, search, and startsWith—run in O(L) time with zero hashing overhead.",
            ]}
          />

          <div className="mt-10 flex items-center justify-between border-t pt-6 border-(--border) text-[12px] font-mono">
            <Link
              href="/blog/data-structures-and-algorithms/trie"
              className="text-(--text-2) hover:text-(--text) hover:underline underline-offset-4"
            >
              ← TRIE DATA STRUCTURE GUIDE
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
