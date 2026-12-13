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
  builtInQueueCode,
  calloutFifo,
  calloutOfferVsAdd,
  customQueueCode,
  date,
  queueBigORows,
  tableOfContent,
} from "./data";

export default function QueueDataStructurePage() {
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
            <ArticleTitle title="Queue in Java: FIFO, Linked Implementation &amp; ArrayDeque" />
            <ArticleDescription
              content="Understand how Queues guarantee First-In, First-Out ordering in O(1) time using first and last pointers, build a Queue from scratch in Java, and use Java's built-in Queue interface cleanly."
            />
            <Author date={date} />
          </div>
          <ArticleAside
            tableOfContent={tableOfContent}
            tags={["DSA", "Java", "Queue", "FIFO", "Data Structures"]}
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
              While a Stack adds and removes from the same end, a <strong>Queue</strong> works on two opposite ends: new
              items join at the <strong>back</strong> (<Code code="enqueue" />) and leave from the{" "}
              <strong>front</strong> (<Code code="dequeue" />).
            </p>
            <p className="main-content">
              That makes Queues the backbone of fair, ordered processing—from printer queues and background job workers
              to Breadth-First Search (BFS) across trees and graphs.
            </p>
          </div>

          <Callout data={calloutFifo} />

          {/* Section 01 */}
          <Pointer {...tableOfContent[0]} />
          <p className="content">
            Why build a Queue using nodes (<Code code="first" /> and <Code code="last" />) or a circular buffer instead
            of a plain array? Because in a plain array, removing from index <Code code="0" /> forces every remaining item
            to shift left—costing <strong>O(n)</strong>! With <Code code="first" /> and <Code code="last" /> pointers,
            removing from the front is always <strong>O(1)</strong>.
          </p>

          <Image
            src="/images/dsa-queue-structure.svg"
            alt="Queue FIFO pointers diagram and array vs linked queue comparison"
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
                {queueBigORows.map((row) => (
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
            In a LinkedList-backed Queue, we enqueue at <Code code="last" /> (like <Code code="append" />) and dequeue
            from <Code code="first" /> (like <Code code="removeFirst" />)—avoiding any <Code code="O(n)" /> tail walk:
          </p>

          <CodeBlock
            filename="Queue.java"
            code={customQueueCode}
            langLabel="Java"
          />

          <Note note="Always double check two edge cases in Queue.java: enqueuing into an empty queue (both first and last become newNode), and dequeuing the last remaining item (both first and last reset to null)." />

          {/* Section 03 */}
          <Pointer {...tableOfContent[2]} />
          <p className="content">
            In production Java code, <Code code="java.util.Queue" /> is an interface commonly backed by{" "}
            <Code code="ArrayDeque" /> (which uses a circular array with <Code code="O(1)" /> ends) or{" "}
            <Code code="LinkedList" /> (useful if you ever need to store <Code code="null" /> elements, which{" "}
            <Code code="ArrayDeque" /> forbids):
          </p>

          <Callout data={calloutOfferVsAdd} />

          <CodeBlock
            filename="BuiltInQueueDemo.java"
            code={builtInQueueCode}
            langLabel="Java"
          />

          {/* Section 04 */}
          <Pointer {...tableOfContent[3]} />
          <BulletList
            title="Stack vs. Queue at a Glance"
            list={[
              <>
                <strong>Order:</strong> Stack is <strong>LIFO</strong> (newest item out first); Queue is{" "}
                <strong>FIFO</strong> (oldest item out first).
              </>,
              <>
                <strong>Ends Used:</strong> Stack adds and removes at <strong>one</strong> end (<Code code="top" />);
                Queue adds at <Code code="last" /> and removes from <Code code="first" />.
              </>,
              <>
                <strong>Real-World Queue Examples:</strong> Background task queues, HTTP request buffers, OS thread
                scheduling, rate-limiting queues, and Breadth-First Search (BFS).
              </>,
            ]}
          />

          {/* Section 05 */}
          <Pointer {...tableOfContent[4]} />
          <Checklist
            list={[
              "A Queue follows FIFO (First In, First Out)—items join at 'last' and leave from 'first'.",
              "enqueue(), dequeue(), and peek() all run in O(1) time with first and last pointers.",
              "Never dequeue from index 0 of a plain array in hot loops—use ArrayDeque (circular array) or linked nodes.",
              "In Java's Queue interface, prefer offer(), poll(), and peek() over throwing add()/remove()/element().",
            ]}
          />

          <div className="mt-10 flex items-center justify-between border-t pt-6 border-(--border) text-[12px] font-mono">
            <Link
              href="/blog/data-structures-and-algorithms/stack"
              className="text-(--text-2) hover:text-(--text) hover:underline underline-offset-4"
            >
              ← STACK IN JAVA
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
