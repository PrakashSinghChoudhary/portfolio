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
import TrieVisualizer from "./TrieVisualizer";
import {
  breadcrumbs,
  calloutDeleteTrap,
  calloutPrefixSharing,
  completeTrieJavaCode,
  date,
  hashMapTrieVariantCode,
  tableOfContent,
  trieBigORows,
} from "./data";

export default function TrieDataStructurePage() {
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
              text="DSA in Java • Prefix Trees"
              timeToRead="09 MINS"
            />
            <ArticleTitle title="Trie (Prefix Tree) in Java: Visual Guide &amp; Full Implementation" />
            <ArticleDescription
              content="Learn how Tries power search autocomplete, spell checkers, and IP routing—complete with interactive animations, a live Trie playground, visual memory diagrams, and a full Java Trie class."
            />
            <Author date={date} />
          </div>
          <ArticleAside
            tableOfContent={tableOfContent}
            tags={["DSA", "Java", "Trie", "Prefix Tree", "Autocomplete"]}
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
              Ever wondered how search bars suggest <Code code='"car"' />, <Code code='"card"' />, and{" "}
              <Code code='"care"' /> the instant you type <Code code='"ca"' />—even across millions of stored queries? A{" "}
              <Code code="HashSet" /> can tell you whether an exact string exists in <Code code="O(L)" />, but it
              cannot jump straight to all words sharing a prefix.
            </p>
            <p className="main-content">
              A <strong>Trie</strong> (also called a <strong>Prefix Tree</strong> or Digital Tree) solves this by
              storing characters along edges from a shared <Code code="root" />, turning prefix matching into a fast{" "}
              <strong>O(L)</strong> tree walk where <Code code="L" /> is just the length of your query—not the size of
              the dictionary.
            </p>
          </div>

          <Callout data={calloutPrefixSharing} />

          {/* Section 01: Interactive Visualization + Playground */}
          <Pointer {...tableOfContent[0]} />
          <p className="content">
            Watch the guided animation below to trace <Code code="insert" />, <Code code="search" />,{" "}
            <Code code="startsWith" />, and <Code code="autocomplete" /> step by step—then switch to the{" "}
            <strong>Live Playground</strong> tab to insert, search, autocomplete, and delete your own words!
          </p>

          <TrieVisualizer />

          {/* Section 02: How Trie Works in Memory */}
          <Pointer {...tableOfContent[1]} />
          <p className="content">
            Unlike a Binary Search Tree where each node stores an entire key and has only 2 pointers, each node in a
            lowercase English Trie stores an array of <strong>26 child pointers</strong> (<Code code="'a'" /> through{" "}
            <Code code="'z'" />) plus a single boolean flag <Code code="isEndOfWord" />:
          </p>

          <Image
            src="/images/dsa-trie-structure.svg"
            alt="Trie storing cat, car, card, care, and dog with shared ca prefix and green end-of-word rings"
            width={1280}
            height={720}
            sizes="(max-width: 768px) 100vw, 800px"
            className="image"
          />

          <BulletList
            title="Why Both children[26] and isEndOfWord Are Needed"
            list={[
              <>
                <strong><Code code="children[ch - 'a']" />:</strong> Subtracting <Code code="'a'" /> maps any lowercase
                letter directly to index <Code code="0..25" /> (e.g., <Code code="'c' - 'a' = 2" />), giving{" "}
                <Code code="O(1)" /> step time per character.
              </>,
              <>
                <strong><Code code="boolean isEndOfWord" />:</strong> Without this flag, <Code code="search(&quot;ca&quot;)" />{" "}
                would falsely return <Code code="true" /> just because <Code code='"car"' /> exists below it!
              </>,
            ]}
          />

          <Image
            src="/images/dsa-trie-node-memory.svg"
            alt="Inside TrieNode children[26] memory layout and Trie O(L) prefix search vs HashSet O(N*L)"
            width={1280}
            height={720}
            sizes="(max-width: 768px) 100vw, 800px"
            className="image"
          />

          {/* Section 03: Big O Comparison */}
          <Pointer {...tableOfContent[2]} />
          <p className="content">
            Where <Code code="N" /> is the number of words in the dictionary and <Code code="L" /> is the word/prefix
            length:
          </p>

          <div className="my-6 overflow-x-auto rounded-xl border border-(--border)">
            <table className="w-full text-left text-sm border-collapse">
              <thead>
                <tr className="border-b border-(--border) bg-(--bg-2) font-mono text-[11px] uppercase tracking-wider text-(--text-3)">
                  <th className="px-4 py-3">Operation</th>
                  <th className="px-4 py-3">Trie</th>
                  <th className="px-4 py-3">HashSet</th>
                  <th className="px-4 py-3">Sorted Array</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-(--border)">
                {trieBigORows.map((row) => (
                  <tr key={row.op} className="bg-(--bg)">
                    <td className="px-4 py-2.5 font-mono font-semibold text-(--text)">{row.op}</td>
                    <td className="px-4 py-2.5 font-mono text-xs text-emerald-600 font-semibold">{row.trie}</td>
                    <td className="px-4 py-2.5 font-mono text-xs text-(--text-2)">{row.hashSet}</td>
                    <td className="px-4 py-2.5 font-mono text-xs text-(--text-2)">{row.sortedArray}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <Note note="Space trade-off: A Trie trades extra RAM for speed. Every TrieNode allocates 26 references (even if only 1 or 2 are used), which pays off heavily when thousands of words share prefixes." />

          {/* Section 04: Complete Java Implementation */}
          <Pointer {...tableOfContent[3]} />
          <p className="content">
            Below is a complete, standalone <Code code="Trie.java" /> implementation from scratch supporting{" "}
            <Code code="insert" />, <Code code="search" />, <Code code="startsWith" />, DFS{" "}
            <Code code="autocomplete" />, and safe node-pruning <Code code="delete" />:
          </p>

          <Callout data={calloutDeleteTrap} />

          <CodeBlock
            filename="Trie.java"
            code={completeTrieJavaCode}
            langLabel="Java"
          />

          {/* Section 05: Unicode / HashMap variant */}
          <Pointer {...tableOfContent[4]} />
          <p className="content">
            If your application needs uppercase letters, emojis, punctuation, or Unicode text, replace the fixed{" "}
            <Code code="TrieNode[26]" /> array with a <Code code="Map&lt;Character, TrieNode&gt;" />—it saves memory
            on sparse nodes too:
          </p>

          <CodeBlock
            filename="FlexibleTrieNode.java"
            code={hashMapTrieVariantCode}
            langLabel="Java"
          />

          {/* Section 06: Recap */}
          <Pointer {...tableOfContent[5]} />
          <Checklist
            list={[
              "A Trie stores strings character-by-character from root, sharing common prefixes across words.",
              "Each TrieNode stores child pointers (children[26] or HashMap) and boolean isEndOfWord.",
              "insert(), search(), startsWith(), and delete() all run in O(L) time, independent of dictionary size N.",
              "Use findNode(prefix) + backtracking DFS to implement fast autocomplete in O(L + K).",
              "During deletion, unmark isEndOfWord first and only prune nodes that have zero children left.",
            ]}
          />

          <div className="mt-10 flex items-center justify-between border-t pt-6 border-(--border) text-[12px] font-mono">
            <Link
              href="/blog/data-structures-and-algorithms/tree"
              className="text-(--text-2) hover:text-(--text) hover:underline underline-offset-4"
            >
              ← TREES &amp; BST IN JAVA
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
