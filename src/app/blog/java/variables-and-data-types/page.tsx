"use client";

import Image from "next/image";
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
import {
  breadcrumbs,
  calloutIntDivision,
  calloutLabeledBox,
  castingCode,
  date,
  primitiveRows,
  primitiveTypesCode,
  primitiveVsReferenceCode,
  tableOfContent,
  variablesBasicsCode,
} from "./data";

export default function JavaVariablesAndDataTypesPage() {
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
              text="Java • Beginner Fundamentals"
              timeToRead="06 MINS"
            />
            <ArticleTitle title="Variables & Data Types in Java" />
            <ArticleDescription
              content="A beginner-friendly guide to storing data in Java: how variables and 'final' constants work, all 8 primitive types, primitive vs. reference memory behavior, and safe type casting."
            />
            <Author date={date} />
          </div>
          <ArticleAside
            tableOfContent={tableOfContent}
            tags={["Java", "Variables", "Data Types", "Primitives", "Fundamentals"]}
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
              Every program works with information—a user&apos;s name, an order price, or whether an account is active.
              In Java, you store that information in <strong>variables</strong>, and every variable has a{" "}
              <strong>data type</strong> that tells Java what kind of value it is allowed to hold.
            </p>
            <p className="main-content">
              Once you understand variables and Java&apos;s data types, reading and writing real Java code becomes much
              simpler and far less error-prone.
            </p>
          </div>

          <Callout data={calloutLabeledBox} />

          {/* Section 01: Variables, Assignment & final */}
          <Pointer {...tableOfContent[0]} />
          <p className="content">
            Creating a variable in Java takes three pieces: the <strong>type</strong>, the <strong>name</strong>, and an
            optional starting <strong>value</strong>. Use <em>camelCase</em> for variable names (like{" "}
            <Code code="totalPrice" />) and <Code code="UPPER_SNAKE_CASE" /> for constants marked with{" "}
            <Code code="final" />.
          </p>

          <CodeBlock
            filename="Main.java"
            code={variablesBasicsCode}
            langLabel="Java"
          />

          <BulletList
            title="Three Quick Variable Rules"
            list={[
              <>
                <strong>Static Typing:</strong> Once <Code code="score" /> is declared as an <Code code="int" />, you
                cannot assign <Code code='"hello"' /> to it later.
              </>,
              <>
                <strong>Constants with <Code code="final" />:</strong> Add <Code code="final" /> before the type to lock
                a variable so it can only be assigned once.
              </>,
              <>
                <strong>Local <Code code="var" /> Shortcut:</strong> Inside methods (Java 10+), <Code code="var" /> lets
                Java infer the type from the right-hand side while still staying strictly typed.
              </>,
            ]}
          />

          {/* Section 02: The 8 Primitive Data Types */}
          <Pointer {...tableOfContent[1]} />
          <p className="content">
            Java has exactly <strong>8 built-in primitive types</strong> for storing raw values like numbers, single
            characters, and booleans. Most everyday code only needs four of them: <Code code="int" />,{" "}
            <Code code="long" />, <Code code="double" />, and <Code code="boolean" />.
          </p>

          <div className="my-6 overflow-x-auto rounded-xl border border-(--border)">
            <table className="w-full text-left text-sm border-collapse">
              <thead>
                <tr className="border-b border-(--border) bg-(--bg-2) font-mono text-[11px] uppercase tracking-wider text-(--text-3)">
                  <th className="px-4 py-3">Type</th>
                  <th className="px-4 py-3">Size</th>
                  <th className="px-4 py-3">What It Stores</th>
                  <th className="px-4 py-3">Example</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-(--border)">
                {primitiveRows.map((row) => (
                  <tr key={row.type} className="bg-(--bg)">
                    <td className="px-4 py-2.5 font-mono font-semibold text-(--text)">{row.type}</td>
                    <td className="px-4 py-2.5 font-mono text-xs text-(--text-2)">{row.size}</td>
                    <td className="px-4 py-2.5 text-(--text-2)">{row.stores}</td>
                    <td className="px-4 py-2.5 font-mono text-xs text-(--text)">{row.example}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <Note note="*boolean represents 1 bit of information (true/false), though its exact memory footprint depends on the JVM. Always use quotes carefully: single quotes 'A' are for char, while double quotes &quot;A&quot; are for String." />

          <CodeBlock
            filename="PrimitiveShowcase.java"
            code={primitiveTypesCode}
            langLabel="Java"
          />

          <Note note="Use underscores like 1_400_000 in large numbers—Java ignores underscores at compile time, making big numbers way easier for humans to read. And don't forget the L suffix on long literals and f on float literals!" />

          {/* Section 03: Primitive vs. Reference Types */}
          <Pointer {...tableOfContent[2]} />
          <p className="content">
            Everything in Java that is <em>not</em> one of the 8 primitives is a <strong>reference type</strong>—this
            includes <Code code="String" />, arrays (<Code code="int[]" />), and classes you write yourself (like{" "}
            <Code code="Car" /> or <Code code="User" />). Notice that primitive names start with lowercase letters (
            <Code code="int" />), while reference class names start with uppercase letters (<Code code="String" />).
          </p>

          <Image
            src="/images/java-variables-data-types.svg"
            alt="Primitive vs Reference Types in Java Memory"
            width={1280}
            height={720}
            sizes="(max-width: 768px) 100vw, 800px"
            className="image"
          />

          <p className="content">
            The key difference is what sits inside the variable box: a <strong>primitive</strong> stores the actual
            value directly, whereas a <strong>reference</strong> variable stores a memory address pointing to an object on
            the heap.
          </p>

          <CodeBlock
            filename="MemoryBehavior.java"
            code={primitiveVsReferenceCode}
            langLabel="Java"
          />

          {/* Section 04: Type Casting & Integer Division */}
          <Pointer {...tableOfContent[3]} />
          <p className="content">
            Converting one numeric type into another is called <strong>casting</strong>. Java handles safe conversions
            automatically, while risky conversions require you to write the target type in parentheses.
          </p>

          <NumberedList
            heading="Two Kinds of Type Casting"
            list={[
              <>
                <strong>Widening (Automatic):</strong> Converting a smaller type to a larger one (e.g.,{" "}
                <Code code="int" /> → <Code code="long" /> → <Code code="double" />). No data can be lost, so Java does
                it for you automatically.
              </>,
              <>
                <strong>Narrowing (Manual):</strong> Converting a larger type to a smaller one (e.g.,{" "}
                <Code code="double" /> → <Code code="int" />). Decimals or overflow bits may be chopped off, so you must
                explicitly write <Code code="(int) value" />.
              </>,
            ]}
          />

          <Callout data={calloutIntDivision} />

          <CodeBlock
            filename="CastingDemo.java"
            code={castingCode}
            langLabel="Java"
          />

          {/* Section 05: Quick Recap */}
          <Pointer {...tableOfContent[4]} />
          <Checklist
            list={[
              "Declare variables with 'type name = value;', and add 'final' when a value should never be reassigned.",
              "Java has 8 primitives—reach for 'int', 'long' (with L), 'double', and 'boolean' for almost everything.",
              "Primitives hold raw values directly; reference types (String, arrays, classes) hold an address to an object (or null).",
              "Widening conversions happen automatically; narrowing conversions require an explicit cast like (int) 99.95.",
              "Dividing two ints discards the remainder—cast one operand to double when you need decimal precision.",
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
