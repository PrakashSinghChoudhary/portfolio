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
  builtInArrayDequeCode,
  calloutLegacyStack,
  calloutLifo,
  customStackCode,
  date,
  stackBigORows,
  tableOfContent,
} from "./data";

export default function StackDataStructurePage() {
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
              timeToRead="06 MINS"
            />
            <ArticleTitle title="Stack in Java: LIFO, Implementation &amp; ArrayDeque" />
            <ArticleDescription
              content="Learn how the Stack data structure works under the hood, build a linked Stack from scratch in Java with push, pop, and peek, and use ArrayDeque cleanly in real projects."
            />
            <Author date={date} />
          </div>
          <ArticleAside
            tableOfContent={tableOfContent}
            tags={["DSA", "Java", "Stack", "LIFO", "Data Structures"]}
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
              A <strong>Stack</strong> is a linear data structure with one simple rule: you can only add or remove items
              from the <strong>top</strong>. That restriction is actually its superpower—every core Stack operation runs
              in constant <strong>O(1)</strong> time.
            </p>
            <p className="main-content">
              You already rely on stacks every single day: when you press <Code code="Cmd+Z" /> to undo typing, hit
              Back in your browser, or whenever the JVM tracks active method calls on its Call Stack.
            </p>
          </div>

          <Callout data={calloutLifo} />

          {/* Section 01 */}
          <Pointer {...tableOfContent[0]} />
          <p className="content">
            Notice how a linked Stack behaves just like a LinkedList where we only work on <Code code="head" /> (renamed
            to <Code code="top" />). Because <Code code="prepend" /> and <Code code="removeFirst" /> on a LinkedList are
            already <strong>O(1)</strong>, both <Code code="push" /> and <Code code="pop" /> happen instantaneously!
          </p>

          <Image
            src="/images/dsa-stack-structure.svg"
            alt="Stack LIFO diagram and linked top pointer representation"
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
                  <th className="px-4 py-3">Time Complexity</th>
                  <th className="px-4 py-3">Why</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-(--border)">
                {stackBigORows.map((row) => (
                  <tr key={row.op} className="bg-(--bg)">
                    <td className="px-4 py-2.5 font-mono font-semibold text-(--text)">{row.op}</td>
                    <td className="px-4 py-2.5 font-mono text-xs text-(--text)">{row.time}</td>
                    <td className="px-4 py-2.5 text-(--text-2)">{row.why}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Section 02 */}
          <Pointer {...tableOfContent[1]} />
          <p className="content">
            Building a Stack from scratch takes just a <Code code="Node" /> class, a <Code code="top" /> reference, and a{" "}
            <Code code="height" /> counter:
          </p>

          <CodeBlock
            filename="Stack.java"
            code={customStackCode}
            langLabel="Java"
          />

          <Note note="Notice the order inside pop(): save 'Node temp = top;', move 'top = top.next;', and only THEN clear 'temp.next = null;'. Moving top first prevents cutting off your reference to the rest of the stack!" />

          {/* Section 03 */}
          <Pointer {...tableOfContent[2]} />
          <p className="content">
            When solving real problems in Java, you don&apos;t need to rewrite <Code code="Stack.java" /> every time—Java
            already ships a fast array-backed double-ended queue called <Code code="ArrayDeque" /> that supports{" "}
            <Code code="push()" />, <Code code="pop()" />, and <Code code="peek()" /> cleanly.
          </p>

          <Callout data={calloutLegacyStack} />

          <CodeBlock
            filename="BuiltInStackDemo.java"
            code={builtInArrayDequeCode}
            langLabel="Java"
          />

          {/* Section 04 */}
          <Pointer {...tableOfContent[3]} />
          <BulletList
            title="Classic Problems Powered by a Stack"
            list={[
              <>
                <strong>Undo / Redo History:</strong> Every edit pushes a state onto an undo stack; pressing Undo pops it
                and pushes it onto a redo stack.
              </>,
              <>
                <strong>JVM Method Call Stack:</strong> Every method invocation pushes a stack frame; returning pops it
                off automatically.
              </>,
              <>
                <strong>Validating Brackets (<Code code="({[]})" />):</strong> Push opening brackets and verify every
                closing bracket matches the top of the stack.
              </>,
              <>
                <strong>Depth-First Search (DFS):</strong> Either explicitly with a stack or implicitly via recursion.
              </>,
            ]}
          />

          {/* Section 05 */}
          <Pointer {...tableOfContent[4]} />
          <Checklist
            list={[
              "A Stack follows LIFO (Last In, First Out)—additions and removals happen only at the top.",
              "push(), pop(), and peek() all run in O(1) time.",
              "A linked Stack uses a single 'top' pointer pointing downward through nodes.",
              "In modern Java, prefer Deque<T> stack = new ArrayDeque<>() over the legacy java.util.Stack class.",
            ]}
          />

          <div className="mt-10 flex items-center justify-between border-t pt-6 border-(--border) text-[12px] font-mono">
            <Link
              href="/blog/data-structures-and-algorithms/linked-list"
              className="text-(--text-2) hover:text-(--text) hover:underline underline-offset-4"
            >
              ← LINKEDLIST IN JAVA
            </Link>
            <Link
              href="/blog/data-structures-and-algorithms/queue"
              className="text-(--text) font-medium hover:underline underline-offset-4"
            >
              NEXT: QUEUE IN JAVA →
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
