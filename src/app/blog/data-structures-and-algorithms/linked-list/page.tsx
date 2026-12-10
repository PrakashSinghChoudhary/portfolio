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
  appendPrependCode,
  breadcrumbs,
  calloutRemoveLastTrap,
  calloutWhatIsLinkedList,
  completeLinkedListCode,
  date,
  indexOpsCode,
  nodeConstructorCode,
  removeFirstLastCode,
  reverseCode,
  tableOfContent,
} from "./data";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleMeta from "@/components/ArticleMeta";
import Checklist from "@/components/Checklist";
import Code from "@/components/Code";
import Note from "@/components/Note";
import Callout from "@/components/Callout";
import CodeBlock from "@/components/CodeBlock";

export default function LinkedListPage() {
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
              timeToRead="10 MINS"
            />
            <ArticleTitle title="LinkedList in Java: Complete Guide &amp; All Operations" />
            <ArticleDescription
              content="Understand how Singly Linked Lists work under the hood in Java and build one from scratch with append, prepend, removeFirst, removeLast, get, set, insert, remove, and reverse."
            />
            <Author date={date} />
          </div>
          <ArticleAside
            tableOfContent={tableOfContent}
            tags={["DSA", "Java", "LinkedList", "Pointers", "Data Structures"]}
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
              A <strong>Linked List</strong> is one of the first dynamic data structures you build in Data Structures
              and Algorithms. Think of an Array like seats bolted together in a movie theater row—every seat must sit
              right next to its neighbor in memory.
            </p>
            <p className="main-content">
              A <strong>Singly Linked List</strong> is more like a treasure hunt: every item (called a{" "}
              <Code code="Node" />) can live anywhere in memory, because it carries a <Code code="next" /> pointer
              leading directly to the next node in the chain.
            </p>
          </div>

          <Callout data={calloutWhatIsLinkedList} />

          <Image
            src="/images/dsa-linked-list-structure.svg"
            alt="Array vs Singly LinkedList in memory diagram"
            width={1280}
            height={720}
            sizes="(max-width: 768px) 100vw, 800px"
            className="image"
          />

          {/* Section 01: LinkedList vs Array & Big O */}
          <Pointer {...tableOfContent[0]} />
          <p className="content">
            Neither Arrays nor Linked Lists are universally &ldquo;better&rdquo;—each shines at different operations:
          </p>

          <Image
            src="/images/dsa-linked-list-operations.svg"
            alt="LinkedList vs Array Time Complexity Table"
            width={1280}
            height={720}
            sizes="(max-width: 768px) 100vw, 800px"
            className="image"
          />

          <BulletList
            title="When LinkedList Beats Array (and Vice Versa)"
            list={[
              <>
                <strong>Adding or Removing at the Front (<Code code="O(1)" />):</strong> LinkedList simply updates{" "}
                <Code code="head" />, whereas an Array has to shift every single element (<Code code="O(n)" />).
              </>,
              <>
                <strong>Reading by Index (<Code code="O(n)" /> vs. <Code code="O(1)" />):</strong> Arrays jump directly to
                index <Code code="i" /> in 1 step; LinkedLists have no indexes and must walk from{" "}
                <Code code="head" /> step by step.
              </>,
            ]}
          />

          {/* Section 02: Node & Constructor */}
          <Pointer {...tableOfContent[1]} />
          <p className="content">
            Every Linked List starts with a tiny <Code code="Node" /> class holding a <Code code="value" /> and a{" "}
            <Code code="next" /> pointer, plus <Code code="head" />, <Code code="tail" />, and <Code code="length" />{" "}
            fields on the <Code code="LinkedList" /> itself:
          </p>

          <CodeBlock
            filename="NodeAndConstructor.java"
            code={nodeConstructorCode}
            langLabel="Java"
          />

          {/* Visual Blueprint: Initial 1-Node LinkedList */}
          <div className="my-8 rounded-xl border bg-(--bg-2) p-6 border-(--border)">
            <div className="text-[11px] font-mono tracking-[0.1em] text-(--text-3) uppercase">
              Architecture Blueprint • new LinkedList(4)
            </div>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-4">
              <div className="rounded bg-(--text) px-2.5 py-1 font-mono text-[11px] font-semibold text-(--bg)">
                head
              </div>
              <span className="font-mono text-(--text-3)">──►</span>
              <div className="rounded-lg border-2 border-(--text) bg-(--bg) px-5 py-2.5 text-center font-mono">
                <div className="text-[16px] font-bold text-(--text)">4</div>
                <div className="text-[10px] text-(--text-3)">next → null</div>
              </div>
              <span className="font-mono text-(--text-3)">◄──</span>
              <div className="rounded border border-(--border-strong) bg-(--bg) px-2.5 py-1 font-mono text-[11px] font-semibold text-(--text)">
                tail
              </div>
            </div>
            <div className="mt-4 border-t pt-3 border-(--border) text-center font-mono text-[11px] text-(--text-3)">
              When length = 1, both head and tail point to the exact same Node.
            </div>
          </div>

          {/* Section 03: append() & prepend() */}
          <Pointer {...tableOfContent[2]} />
          <p className="content">
            Adding a node at the end (<Code code="append" />) or at the beginning (<Code code="prepend" />) both run in{" "}
            <strong>O(1) constant time</strong>—just remember to handle the empty-list edge case (<Code code="length == 0" />):
          </p>

          <CodeBlock
            filename="AppendPrepend.java"
            code={appendPrependCode}
            langLabel="Java"
          />

          {/* Section 04: removeFirst() & removeLast() */}
          <Pointer {...tableOfContent[3]} />
          <p className="content">
            Removing from the front (<Code code="removeFirst" />) takes <Code code="O(1)" /> because{" "}
            <Code code="head = head.next" /> immediately moves forward. Removing from the back (<Code code="removeLast" />)
            is trickier:
          </p>

          <Callout data={calloutRemoveLastTrap} />

          <CodeBlock
            filename="RemoveEnds.java"
            code={removeFirstLastCode}
            langLabel="Java"
          />

          <Note note="Always check 'if (length == 0)' after decrementing length so you reset head = null and tail = null cleanly when the last node is removed." />

          {/* Section 05: get, set, insert, remove */}
          <Pointer {...tableOfContent[4]} />
          <p className="content">
            Because Linked Lists lack random access, <Code code="get" />, <Code code="set" />,{" "}
            <Code code="insert" />, and <Code code="remove" /> all rely on walking from <Code code="head" /> in{" "}
            <strong>O(n)</strong> time. Notice how <Code code="insert" /> and <Code code="remove" /> cleanly reuse{" "}
            <Code code="prepend" />, <Code code="append" />, <Code code="removeFirst" />, and{" "}
            <Code code="removeLast" /> for edge indexes:
          </p>

          <CodeBlock
            filename="IndexOperations.java"
            code={indexOpsCode}
            langLabel="Java"
          />

          {/* Section 06: reverse() */}
          <Pointer {...tableOfContent[5]} />
          <p className="content">
            Reversing a Linked List in-place is one of the most famous DSA interview questions. First swap{" "}
            <Code code="head" /> and <Code code="tail" />, then slide three pointers (<Code code="before" />,{" "}
            <Code code="temp" />, and <Code code="after" />) down the chain flipping each arrow backward:
          </p>

          {/* Visual Blueprint: Reverse 3 Pointers */}
          <div className="my-8 rounded-xl border bg-(--bg-2) p-6 border-(--border)">
            <div className="text-[11px] font-mono tracking-[0.1em] text-(--text-3) uppercase">
              Architecture Blueprint • The Three-Pointer Flip in reverse()
            </div>
            <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-3 font-mono text-[12px]">
              <div className="rounded-lg border bg-(--bg) p-3.5 border-(--border)">
                <div className="text-[10px] text-(--text-3) uppercase">1. Save Next</div>
                <div className="mt-1 font-semibold text-(--text)">after = temp.next</div>
                <div className="mt-1 text-[11px] text-(--text-2)">Never lose the rest of the chain</div>
              </div>
              <div className="rounded-lg border-2 border-(--text) bg-(--bg) p-3.5 shadow-xs">
                <div className="text-[10px] text-emerald-500 uppercase">2. Flip Arrow</div>
                <div className="mt-1 font-semibold text-(--text)">temp.next = before</div>
                <div className="mt-1 text-[11px] text-(--text-2)">Points current node backward</div>
              </div>
              <div className="rounded-lg border bg-(--bg) p-3.5 border-(--border)">
                <div className="text-[10px] text-(--text-3) uppercase">3. Slide Forward</div>
                <div className="mt-1 font-semibold text-(--text)">before = temp; temp = after;</div>
                <div className="mt-1 text-[11px] text-(--text-2)">Move both pointers one step</div>
              </div>
            </div>
          </div>

          <CodeBlock
            filename="ReverseLinkedList.java"
            code={reverseCode}
            langLabel="Java"
          />

          {/* Section 07: Complete LinkedList.java */}
          <Pointer {...tableOfContent[6]} />
          <p className="content">
            Here is the complete, runnable <Code code="LinkedList.java" /> class combining all common operations along
            with a <Code code="main" /> method showing the exact output:
          </p>

          <CodeBlock
            filename="LinkedList.java"
            code={completeLinkedListCode}
            langLabel="Java"
          />

          {/* Section 08: Recap */}
          <Pointer {...tableOfContent[7]} />
          <Checklist
            list={[
              "A Singly Linked List connects scattered Nodes via 'next' pointers, tracked by head, tail, and length.",
              "append(), prepend(), and removeFirst() run in O(1); removeLast(), get(), set(), insert(), remove(), and reverse() run in O(n).",
              "Always guard empty-list (length == 0) and single-node edge cases when adding or removing nodes.",
              "Detach removed nodes (temp.next = null) so Java's Garbage Collector can reclaim unused memory cleanly.",
              "In reverse(), use before, temp, and after pointers so you never lose access to the rest of the list when flipping arrows.",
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
