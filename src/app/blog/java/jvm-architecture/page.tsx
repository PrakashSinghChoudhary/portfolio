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
  calloutBytecodeBridge,
  calloutStackVsHeap,
  classLoaderCode,
  date,
  runtimeAreasRows,
  stackVsHeapCode,
  tableOfContent,
} from "./data";

export default function JavaJvmArchitecturePage() {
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
              text="Java • Internals & Runtime"
              timeToRead="09 MINS"
            />
            <ArticleTitle title="JVM Architecture & How It Works" />
            <ArticleDescription
              content="A clear, complete guide to the Java Virtual Machine: how ClassLoaders load and verify bytecode, how Heap, Metaspace, and Stack memory work, and how the JIT compiler and Garbage Collector execute your code."
            />
            <Author date={date} />
          </div>
          <ArticleAside
            tableOfContent={tableOfContent}
            tags={["Java", "JVM", "Architecture", "Memory", "Garbage Collection"]}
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
              Every time you run <Code code="java Main" />, a tiny virtual computer spins up inside your operating
              system: the <strong>Java Virtual Machine (JVM)</strong>.
            </p>
            <p className="main-content">
              While the <strong>JVM specification</strong> is platform-independent (defining how <Code code=".class" />{" "}
              bytecode must behave), the actual JVM software you install—such as Oracle HotSpot—is{" "}
              <strong>platform-dependent</strong> so it can translate that bytecode into native Windows, macOS, or Linux
              CPU instructions.
            </p>
          </div>

          <Callout data={calloutBytecodeBridge} />

          {/* Section 01: What Is the JVM */}
          <Pointer {...tableOfContent[0]} />
          <p className="content">
            Inside the JVM, everything happens through <strong>three major subsystems</strong> working in sequence:
          </p>

          <Image
            src="/images/java-jvm-architecture.svg"
            alt="JVM Architecture Overview showing ClassLoader, Runtime Data Areas, and Execution Engine"
            width={1280}
            height={720}
            sizes="(max-width: 768px) 100vw, 800px"
            className="image"
          />

          <NumberedList
            heading="The Three Subsystems of the JVM"
            list={[
              <>
                <strong>ClassLoader Subsystem:</strong> Finds your compiled <Code code=".class" /> files, checks them
                for safety, and prepares classes in memory.
              </>,
              <>
                <strong>Runtime Data Areas:</strong> Organizes JVM memory into shared spaces (Heap, Metaspace) and
                per-thread private spaces (Stacks, PC Registers).
              </>,
              <>
                <strong>Execution Engine:</strong> Runs bytecode using an Interpreter + JIT Compiler while the Garbage
                Collector cleans up unused objects.
              </>,
            ]}
          />

          {/* Section 02: ClassLoader Subsystem */}
          <Pointer {...tableOfContent[1]} />
          <p className="content">
            The JVM does not load every class on startup—it loads classes <strong>lazily on demand</strong> (the first
            time a class is referenced). Each class goes through three steps: <strong>Loading</strong>,{" "}
            <strong>Linking</strong>, and <strong>Initialization</strong>.
          </p>

          <NumberedList
            heading="Step 1: Loading & The Parent Delegation Model"
            list={[
              <>
                <strong>Bootstrap ClassLoader (Root):</strong> Written in native C/C++. Loads core JDK classes like{" "}
                <Code code="java.lang.String" /> and <Code code="java.util.*" /> from the runtime modules.
              </>,
              <>
                <strong>Platform ClassLoader:</strong> Loads standard platform extension libraries (like{" "}
                <Code code="java.sql" /> or XML modules).
              </>,
              <>
                <strong>Application (System) ClassLoader:</strong> Loads the classes you wrote and third-party JARs on
                your classpath.
              </>,
            ]}
          />

          <p className="content">
            When the Application ClassLoader needs a class, it does <strong>not</strong> load it immediately. Under the{" "}
            <strong>Parent Delegation Model</strong>, it passes the request upward to Platform, which passes it to
            Bootstrap. Only if the parent cannot find the class does the child try to load it. This protects core Java
            security—even if someone writes a fake <Code code="java.lang.String" />, Bootstrap always loads the real one
            first.
          </p>

          <BulletList
            title="Step 2: Linking (Verify → Prepare → Resolve)"
            list={[
              <>
                <strong>Verification:</strong> Checks the <Code code=".class" /> file starts with the magic header{" "}
                <Code code="0xCAFEBABE" />, obeys JVM bytecode rules, and won&apos;t corrupt memory. Throws{" "}
                <Code code="VerifyError" /> if tampered with.
              </>,
              <>
                <strong>Preparation:</strong> Allocates memory for <Code code="static" /> fields and assigns{" "}
                <strong>default values</strong> (<Code code="0" />, <Code code="false" />, <Code code="null" />)—not
                your custom values yet!
              </>,
              <>
                <strong>Resolution:</strong> Replaces symbolic class/method names in the Constant Pool with actual
                memory pointers.
              </>,
            ]}
          />

          <p className="content">
            Finally, <strong>Step 3: Initialization</strong> assigns your real <Code code="static" /> values and runs
            any <Code code="static { ... }" /> blocks in top-to-bottom order.
          </p>

          <CodeBlock
            filename="ClassLoaderDemo.java"
            code={classLoaderCode}
            langLabel="Java"
          />

          {/* Section 03: Runtime Data Areas */}
          <Pointer {...tableOfContent[2]} />
          <p className="content">
            Once classes are loaded, the JVM stores program data across five <strong>Runtime Data Areas</strong>. Two
            are shared across all threads, and three belong privately to each thread:
          </p>

          <Image
            src="/images/java-jvm-memory.svg"
            alt="JVM Runtime Memory Layout: Shared Heap and Metaspace vs Private Thread Stacks"
            width={1280}
            height={720}
            sizes="(max-width: 768px) 100vw, 800px"
            className="image"
          />

          <div className="my-6 overflow-x-auto rounded-xl border border-(--border)">
            <table className="w-full text-left text-sm border-collapse">
              <thead>
                <tr className="border-b border-(--border) bg-(--bg-2) font-mono text-[11px] uppercase tracking-wider text-(--text-3)">
                  <th className="px-4 py-3">Memory Area</th>
                  <th className="px-4 py-3">Scope</th>
                  <th className="px-4 py-3">What Lives Here</th>
                  <th className="px-4 py-3">Cleanup</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-(--border)">
                {runtimeAreasRows.map((row) => (
                  <tr key={row.area} className="bg-(--bg)">
                    <td className="px-4 py-2.5 font-mono font-semibold text-(--text)">{row.area}</td>
                    <td className="px-4 py-2.5 font-mono text-xs text-(--text-2)">{row.scope}</td>
                    <td className="px-4 py-2.5 text-(--text-2)">{row.stores}</td>
                    <td className="px-4 py-2.5 font-mono text-xs text-(--text)">{row.gc}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <Note note="Before Java 8, class metadata lived in a fixed-size Heap region called PermGen, which often crashed large apps with OutOfMemoryError: PermGen space. Java 8 replaced PermGen with Metaspace, which lives in native OS memory and grows automatically as needed." />

          <p className="content">
            Let&apos;s trace how a single method call splits values between the <strong>Stack</strong> and the{" "}
            <strong>Heap</strong>:
          </p>

          <CodeBlock
            filename="MemoryTrace.java"
            code={stackVsHeapCode}
            langLabel="Java"
          />

          <BulletList
            title="Inside Every JVM Stack Frame"
            list={[
              <>
                <strong>Local Variable Array:</strong> Holds method parameters, local primitives (like{" "}
                <Code code="orderId" />), and object references (like <Code code="myOrder" />).
              </>,
              <>
                <strong>Operand Stack:</strong> Acts as a mini scratchpad where the JVM pushes numbers to compute
                expressions like <Code code="a + b" />.
              </>,
              <>
                <strong>Frame Data:</strong> Stores the Constant Pool reference and return address so execution resumes
                cleanly when the method finishes.
              </>,
            ]}
          />

          <Callout data={calloutStackVsHeap} />

          {/* Section 04: Execution Engine */}
          <Pointer {...tableOfContent[3]} />
          <p className="content">
            Now the <strong>Execution Engine</strong> brings bytecode to life. Notice that Java is both{" "}
            <strong>interpreted</strong> and <strong>compiled</strong> at runtime to balance quick startup with high
            throughput:
          </p>

          <BulletList
            title="1. Interpreter vs. 2. JIT (Just-In-Time) Compiler"
            list={[
              <>
                <strong>Interpreter:</strong> Reads bytecode instruction by instruction and executes it right away.
                This gives Java fast startup, though running the exact same loop millions of times instruction-by-instruction
                would be slow.
              </>,
              <>
                <strong>JIT Compiler:</strong> Watches the app with an internal profiler. When a method or loop becomes a
                &ldquo;hot spot&rdquo; (called repeatedly), the JIT compiles that entire bytecode block into{" "}
                <strong>native CPU machine code</strong> once and caches it. Modern HotSpot JVMs use tiered compilation
                (fast <em>C1</em> compiler first, deeply optimized <em>C2</em> compiler for the hottest paths).
              </>,
            ]}
          />

          <NumberedList
            heading="3. How the Garbage Collector (GC) Frees Heap Memory"
            list={[
              <>
                <strong>Allocation in Eden:</strong> Nearly all <Code code="new" /> objects start in the Young
                Generation&apos;s <strong>Eden</strong> space.
              </>,
              <>
                <strong>Minor GC (Young Gen):</strong> When Eden fills up, the GC pauses briefly, marks objects still
                reachable from GC Roots (active stack variables, static fields, active threads), and copies survivors
                into <strong>S0 / S1 Survivor spaces</strong> while wiping dead objects instantly. Most temporary objects
                die young!
              </>,
              <>
                <strong>Promotion &amp; Major GC (Old Gen):</strong> Objects that survive several Minor GCs graduate
                (promote) to the <strong>Old Generation</strong>. When Old Gen fills up, a Major/Mixed GC runs using{" "}
                <strong>Mark → Sweep → Compact</strong> to clear dead objects and defragment memory.
              </>,
            ]}
          />

          <Note note="Modern JVMs offer specialized Garbage Collectors: G1GC (the default since Java 9) splits the heap into regions for balanced pauses, while ZGC targets sub-millisecond pauses even on multi-gigabyte heaps." />

          {/* Section 05: JNI */}
          <Pointer {...tableOfContent[4]} />
          <p className="content">
            Even in a pure Java application, some tasks cannot be written in platform-neutral bytecode—creating OS
            threads, opening raw network sockets, or talking to hardware drivers. That is what the{" "}
            <strong>Java Native Interface (JNI)</strong> handles: it bridges Java methods marked with{" "}
            <Code code="native" /> (like <Code code="Object.hashCode()" /> or <Code code="Thread.start0()" />) to
            compiled C/C++ Native Libraries on the host operating system.
          </p>

          {/* Section 06: Quick Recap */}
          <Pointer {...tableOfContent[5]} />
          <Checklist
            list={[
              "The JVM specification is platform-independent, while each JVM implementation (HotSpot) is built for a specific OS and CPU.",
              "ClassLoaders load classes lazily through Loading (Bootstrap → Platform → Application Parent Delegation), Linking (Verify, Prepare defaults, Resolve), and Initialization (real values + static blocks).",
              "Heap (objects/arrays) and Metaspace (class metadata) are shared across threads; JVM Stack, PC Register, and Native Stack are private per thread.",
              "Heap memory uses generational GC (Eden → Survivor S0/S1 → Old Gen) because most objects are short-lived.",
              "The Execution Engine pairs an Interpreter for instant startup with a JIT Compiler that converts hot loops/methods into fast native machine code.",
              "JNI bridges Java code to OS-level native C/C++ libraries when hardware or kernel access is needed.",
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
              href="/blog/java"
              className="text-(--text) font-medium hover:underline underline-offset-4"
            >
              ALL JAVA ARTICLES →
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
