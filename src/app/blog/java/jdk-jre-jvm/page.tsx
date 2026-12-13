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
import NumberedList from "@/components/NumberedList";
import Pointer from "@/components/Pointer";
import {
  breadcrumbs,
  calloutNestedBoxes,
  calloutSameClassFile,
  compileAndInspectCode,
  date,
  jitWarmupDemoCode,
  layerComparisonRows,
  tableOfContent,
} from "./data";

export default function JavaJdkJreJvmPage() {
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
              text="Java • Core Runtime"
              timeToRead="05 MINS"
            />
            <ArticleTitle title="JDK, JRE &amp; JVM: How Java Really Runs Your Code" />
            <ArticleDescription
              content="Your computer cannot run Java source code directly. See how the JDK, JRE, and JVM fit together, what javac turns Hello.java into (hello, 0xCAFEBABE!), and why Java gets faster while running."
            />
            <Author date={date} />
          </div>
          <ArticleAside
            tableOfContent={tableOfContent}
            tags={["Java", "JDK", "JRE", "JVM", "Bytecode"]}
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
              Your computer&apos;s CPU only understands raw binary instructions—it has no idea how to run a{" "}
              <Code code=".java" /> file directly. Between the code you type and your CPU sit three closely related
              pieces: <strong>JDK</strong>, <strong>JRE</strong>, and <strong>JVM</strong>.
            </p>
            <p className="main-content">
              Once you see how they nest inside one another, every Java setup step and compilation command makes
              complete sense.
            </p>
          </div>

          <Callout data={calloutNestedBoxes} />

          {/* Section 01 */}
          <Pointer {...tableOfContent[0]} />
          <p className="content">
            Think of them as three Russian dolls—each outer layer wraps the inner one and adds new capabilities:
          </p>

          <Image
            src="/images/java-jdk-jre-jvm.svg"
            alt="JDK wraps JRE which wraps JVM, and how Hello.java compiles to 0xCAFEBABE bytecode"
            width={1280}
            height={720}
            sizes="(max-width: 768px) 100vw, 800px"
            className="image"
          />

          <BulletList
            title="The Three Layers in Plain Words"
            list={[
              <>
                <strong>JVM (Java Virtual Machine):</strong> The engine that runs your program. Inside sit the
                ClassLoader, Bytecode Verifier, Interpreter, JIT Compiler, and Garbage Collector.
              </>,
              <>
                <strong>JRE (Java Runtime Environment):</strong> The <strong>JVM</strong> plus Java&apos;s built-in
                libraries (like <Code code="String" />, <Code code="ArrayList" />, and file/network utilities)—everything
                needed to <em>run</em> an existing Java program.
              </>,
              <>
                <strong>JDK (Java Development Kit):</strong> The <strong>JRE</strong> plus developer build tools—most
                importantly the <Code code="javac" /> compiler, debugger, and packaging tools. Writing Java code? Install
                the <strong>JDK</strong>.
              </>,
            ]}
          />

          {/* Section 02 */}
          <Pointer {...tableOfContent[1]} />
          <div className="my-6 overflow-x-auto rounded-xl border border-(--border)">
            <table className="w-full text-left text-sm border-collapse">
              <thead>
                <tr className="border-b border-(--border) bg-(--bg-2) font-mono text-[11px] uppercase tracking-wider text-(--text-3)">
                  <th className="px-4 py-3">Layer</th>
                  <th className="px-4 py-3">What&apos;s Inside</th>
                  <th className="px-4 py-3">Who Needs It</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-(--border)">
                {layerComparisonRows.map((row) => (
                  <tr key={row.layer} className="bg-(--bg)">
                    <td className="px-4 py-3 font-mono font-semibold text-(--text)">{row.layer}</td>
                    <td className="px-4 py-3 text-(--text-2)">{row.contains}</td>
                    <td className="px-4 py-3 text-(--text-2)">{row.who}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <Note note="Formula to remember: JRE = JVM + Core Libraries | JDK = JRE + Compiler (javac) & Dev Tools. When you install a modern JDK (Java 11+), you already get everything in one package." />

          {/* Section 03 */}
          <Pointer {...tableOfContent[2]} />
          <p className="content">
            When you run <Code code="javac Hello.java" />, the JDK compiler does <strong>not</strong> output Windows{" "}
            <Code code=".exe" /> or macOS ARM machine code. Instead, it compiles your source into{" "}
            <Code code="Hello.class" />—a compact binary format called <strong>bytecode</strong>.
          </p>

          <Callout data={calloutSameClassFile} />

          <CodeBlock
            filename="terminal"
            code={compileAndInspectCode}
            langLabel="Bash"
          />

          {/* Section 04 */}
          <Pointer {...tableOfContent[3]} />
          <p className="content">
            When you finally type <Code code="java Hello" />, the JVM executes a fast four-step pipeline under the hood:
          </p>

          <NumberedList
            heading="What Happens After You Run java Hello"
            list={[
              <>
                <strong>ClassLoader:</strong> Reads <Code code="Hello.class" /> from disk into JVM memory.
              </>,
              <>
                <strong>Bytecode Verifier:</strong> Checks the <Code code="0xCAFEBABE" /> header and verifies that
                instructions won&apos;t break type safety or corrupt memory.
              </>,
              <>
                <strong>Interpreter:</strong> Starts executing bytecode instructions immediately—giving your app quick
                startup.
              </>,
              <>
                <strong>JIT (Just-In-Time) Compiler:</strong> Watches which methods run over and over (&ldquo;hot
                methods&rdquo;) and compiles them straight into native CPU machine code. That&apos;s why Java actually{" "}
                <strong>gets faster as it runs</strong>!
              </>,
            ]}
          />

          <CodeBlock
            filename="Hello.java"
            code={jitWarmupDemoCode}
            langLabel="Java"
          />

          {/* Section 05 */}
          <Pointer {...tableOfContent[4]} />
          <Checklist
            list={[
              "Install the JDK if you write Java code—it bundles the JRE, JVM, javac compiler, and developer tools.",
              "The JRE bundles the JVM plus standard libraries required to run compiled Java applications.",
              "The JVM is the execution engine (ClassLoader, Verifier, Interpreter, JIT Compiler, Garbage Collector).",
              "javac converts .java into portable .class bytecode starting with magic bytes 0xCAFEBABE.",
              "The JIT Compiler translates repeatedly called hot methods into native machine code for speed.",
            ]}
          />

          <div className="mt-10 flex items-center justify-between border-t pt-6 border-(--border) text-[12px] font-mono">
            <Link
              href="/blog/java/variables-and-data-types"
              className="text-(--text-2) hover:text-(--text) hover:underline underline-offset-4"
            >
              ← VARIABLES &amp; DATA TYPES
            </Link>
            <Link
              href="/blog/java/jvm-architecture"
              className="text-(--text) font-medium hover:underline underline-offset-4"
            >
              NEXT: JVM ARCHITECTURE →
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
