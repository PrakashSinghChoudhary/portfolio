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
import WordDictionaryVisualizer from "./WordDictionaryVisualizer";
import {
  breadcrumbs,
  calloutReturnTrueTrap,
  calloutWildcardIdea,
  complexityRows,
  date,
  tableOfContent,
  wordDictionaryCode,
} from "./data";

export default function DesignAddSearchWordsPage() {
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
              text="DSA in Java • LeetCode #211"
              timeToRead="06 MINS"
            />
            <ArticleTitle title="Design Add &amp; Search Words Data Structure in Java (Animated)" />
            <ArticleDescription
              content="Solve LeetCode #211 by extending a Trie with backtracking DFS to handle '.' wildcards—featuring an animated trace of branching dead ends, live Call Stack frames, and O(L) analysis."
            />
            <Author date={date} />
          </div>
          <ArticleAside
            tableOfContent={tableOfContent}
            tags={["DSA", "Java", "LeetCode", "Trie", "Backtracking"]}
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
              <strong>Design Add and Search Words Data Structure</strong> (LeetCode #211) is the natural follow-up to{" "}
              <Link
                href="/blog/data-structures-and-algorithms/implement-trie-prefix-tree"
                className="underline underline-offset-4 text-(--text)"
              >
                Implement Trie (#208)
              </Link>
              . You store words with <Code code="addWord(word)" />, except <Code code="search(word)" /> now allows{" "}
              <strong>wildcard dots (<Code code="'.'" />)</strong> that can match <em>any</em> single letter!
            </p>
            <p className="main-content">
              Because a dot could follow any valid branch under the current node, a plain <Code code="for" /> loop isn&apos;t
              enough—you pair the Trie with <strong>recursive DFS backtracking</strong>.
            </p>
          </div>

          <Callout data={calloutWildcardIdea} />

          {/* Section 01: Live Animation */}
          <Pointer {...tableOfContent[0]} />
          <p className="content">
            Press Play below to trace <Code code='"bad"' />, <Code code='"dad"' />, <Code code='"mad"' />, and{" "}
            <Code code='"box"' />. Pay special attention to steps 6 and 7: when searching <Code code='"b.x"' />,
            wildcard <Code code="'.'" /> tries <Code code="'a'" /> first, hits a dead end, backtracks to{" "}
            <Code code="'b'" />, and finds <Code code='"box"' />!
          </p>

          <WordDictionaryVisualizer />

          {/* Section 02: Why '.' Needs Recursion */}
          <Pointer {...tableOfContent[1]} />
          <p className="content">
            Every character step <Code code="dfs(word, index, node)" /> falls into one of two branches:
          </p>

          <Image
            src="/images/dsa-leetcode-211-wildcard.svg"
            alt="WordDictionary exact character lookup vs wildcard '.' recursive DFS backtracking"
            width={1280}
            height={720}
            sizes="(max-width: 768px) 100vw, 800px"
            className="image"
          />

          <NumberedList
            heading="The 3-Part Recursive Search Logic"
            list={[
              <>
                <strong>Base Case (<Code code="index == word.length()" />):</strong> Return{" "}
                <Code code="node.isEnd" />—matching every character only counts if a stored word actually terminates
                here!
              </>,
              <>
                <strong>If <Code code="ch == '.'" />:</strong> Loop across all 26 slots of <Code code="node.children" />.
                For each non-null child, call <Code code="dfs(word, index + 1, child)" /> and immediately return{" "}
                <Code code="true" /> as soon as any branch succeeds.
              </>,
              <>
                <strong>If <Code code="ch != '.'" />:</strong> Grab <Code code="Node next = node.children[ch - 'a']" />{" "}
                and return <Code code="next != null && dfs(word, index + 1, next)" />.
              </>,
            ]}
          />

          <Callout data={calloutReturnTrueTrap} />

          {/* Section 03: Complete Java Solution */}
          <Pointer {...tableOfContent[2]} />
          <p className="content">
            Here is the complete LeetCode #211 submission-ready <Code code="WordDictionary" /> class in Java:
          </p>

          <CodeBlock
            filename="WordDictionary.java"
            code={wordDictionaryCode}
            langLabel="Java"
          />

          <Note note="LeetCode's constraints guarantee at most 2 dots in any search query (and word lengths up to 25). That caps worst-case wildcard branching at 26 × 26 = 676 paths, making DFS fast enough to pass easily!" />

          {/* Section 04: Complexity */}
          <Pointer {...tableOfContent[3]} />
          <div className="my-6 overflow-x-auto rounded-xl border border-(--border)">
            <table className="w-full text-left text-sm border-collapse">
              <thead>
                <tr className="border-b border-(--border) bg-(--bg-2) font-mono text-[11px] uppercase tracking-wider text-(--text-3)">
                  <th className="px-4 py-3">Method</th>
                  <th className="px-4 py-3">Time Complexity</th>
                  <th className="px-4 py-3">Space Complexity</th>
                  <th className="px-4 py-3">Notes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-(--border)">
                {complexityRows.map((row) => (
                  <tr key={row.op} className="bg-(--bg)">
                    <td className="px-4 py-2.5 font-mono font-semibold text-(--text)">{row.op}</td>
                    <td className="px-4 py-2.5 font-mono text-xs text-(--text)">{row.time}</td>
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
              "addWord(word) is identical to standard Trie insertion in O(L) time.",
              "Exact letters jump deterministically to node.children[ch - 'a']; '.' loops over every non-null child.",
              "Never blindly return dfs(...) inside the wildcard loop—only return true if a branch matches, otherwise keep trying siblings.",
              "Base case index == word.length() returns node.isEnd so prefixes aren't mistaken for full words.",
            ]}
          />

          <div className="mt-10 flex items-center justify-between border-t pt-6 border-(--border) text-[12px] font-mono">
            <Link
              href="/blog/data-structures-and-algorithms/implement-trie-prefix-tree"
              className="text-(--text-2) hover:text-(--text) hover:underline underline-offset-4"
            >
              ← IMPLEMENT TRIE (LEETCODE #208)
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
