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
  calloutWora,
  date,
  helloWorldCode,
  tableOfContent,
  terminalCommandsCode,
} from "./data";

export default function JavaIntroductionPage() {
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
              timeToRead="05 MINS"
            />
            <ArticleTitle title="Introduction to Java: How It Works & Your First Program" />
            <ArticleDescription
              content="A simple starting guide to Java: why companies rely on it, what JDK, JRE, and JVM actually mean, and how to write and run your first HelloWorld program."
            />
            <Author date={date} />
          </div>
          <ArticleAside
            tableOfContent={tableOfContent}
            tags={["Java", "Introduction", "JVM", "Beginners", "Fundamentals"]}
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
              <strong>Java</strong> is one of the most widely used programming languages in the world. Created in 1995
              at Sun Microsystems (and now maintained by Oracle), it powers everything from banking backends and Android
              apps to large-scale cloud services built with Spring Boot.
            </p>
            <p className="main-content">
              Even better, Java is strict, readable, and predictable—making it one of the best languages for learning
              Object-Oriented Programming and Data Structures &amp; Algorithms.
            </p>
          </div>

          <Callout data={calloutWora} />

          {/* Section 01: Why Java? */}
          <Pointer {...tableOfContent[0]} />
          <BulletList
            title="Why Developers Still Choose Java"
            list={[
              <>
                <strong>Platform Independent:</strong> Compile your code once and run it on Linux servers, macOS
                laptops, or Windows machines without changing a single line.
              </>,
              <>
                <strong>Type Safety:</strong> Java checks variable types before running your program, catching silly
                mistakes early instead of crashing in production.
              </>,
              <>
                <strong>Automatic Memory Management:</strong> Java&apos;s Garbage Collector automatically cleans up
                unused objects so you don&apos;t have to manually free memory.
              </>,
              <>
                <strong>Massive Ecosystem:</strong> Frameworks like Spring Boot, libraries, and battle-tested tooling make
                building backend APIs fast and reliable.
              </>,
            ]}
          />

          {/* Section 02: JDK, JRE & JVM */}
          <Pointer {...tableOfContent[1]} />
          <p className="content">
            When installing Java, you always hear three acronyms: <strong>JVM</strong>, <strong>JRE</strong>, and{" "}
            <strong>JDK</strong>. They are simply nested layers of tools:
          </p>

          <Image
            src="/images/java-how-it-works.svg"
            alt="How Java compiles source code into bytecode and runs across JVMs"
            width={1280}
            height={720}
            sizes="(max-width: 768px) 100vw, 800px"
            className="image"
          />

          <NumberedList
            heading="JDK vs. JRE vs. JVM in Plain English"
            list={[
              <>
                <strong>JVM (Java Virtual Machine):</strong> The engine that reads your compiled <Code code=".class" />{" "}
                bytecode and executes it on your computer&apos;s CPU.
              </>,
              <>
                <strong>JRE (Java Runtime Environment):</strong> The JVM plus Java&apos;s built-in libraries (like{" "}
                <Code code="String" />, <Code code="List" />, and file utilities) needed to <em>run</em> apps.
              </>,
              <>
                <strong>JDK (Java Development Kit):</strong> Everything in the JRE, plus developer tools like{" "}
                <Code code="javac" /> (the compiler) needed to <em>write and build</em> Java programs. As a developer,
                you install the JDK.
              </>,
            ]}
          />

          {/* Section 03: Your First Java Program */}
          <Pointer {...tableOfContent[2]} />
          <p className="content">
            Every Java program starts inside a class with a special <Code code="main" /> method. Here is the classic{" "}
            <Code code="HelloWorld.java" /> program:
          </p>

          <CodeBlock
            filename="HelloWorld.java"
            code={helloWorldCode}
            langLabel="Java"
          />

          <BulletList
            title="Breaking Down Those 4 Lines"
            list={[
              <>
                <strong><Code code="public class HelloWorld" />:</strong> Every Java file defines a class. If a class is{" "}
                <Code code="public" />, the filename must match its name exactly (<Code code="HelloWorld.java" />).
              </>,
              <>
                <strong><Code code="public static void main(String[] args)" />:</strong> The exact entry point Java looks
                for when launching your program.
              </>,
              <>
                <strong><Code code="System.out.println(...)" />:</strong> Prints text or numbers to the console and adds
                a new line at the end.
              </>,
            ]}
          />

          <Note note="Remember: Java is case-sensitive! 'System' starts with a capital S, 'String' starts with a capital S, and every statement ends with a semicolon (;)." />

          {/* Section 04: Compiling and Running Java */}
          <Pointer {...tableOfContent[3]} />
          <p className="content">
            Java runs in two stages: first <Code code="javac" /> turns your human-readable <Code code=".java" /> file
            into bytecode (<Code code=".class" />), and then <Code code="java" /> launches the JVM to run it:
          </p>

          <CodeBlock
            filename="terminal"
            code={terminalCommandsCode}
            langLabel="Bash"
          />

          {/* Section 05: Quick Recap */}
          <Pointer {...tableOfContent[4]} />
          <Checklist
            list={[
              "Install the JDK (Java Development Kit) to both compile and run Java code.",
              "javac compiles your .java source file into platform-independent .class bytecode.",
              "The JVM executes that bytecode on Windows, macOS, or Linux without rewriting code.",
              "Every standalone Java app starts execution inside 'public static void main(String[] args)'.",
            ]}
          />

          <div className="mt-10 flex items-center justify-between border-t pt-6 border-(--border) text-[12px] font-mono">
            <Link
              href="/blog/java"
              className="text-(--text-2) hover:text-(--text) hover:underline underline-offset-4"
            >
              ← ALL JAVA ARTICLES
            </Link>
            <Link
              href="/blog/java/variables-and-data-types"
              className="text-(--text) font-medium hover:underline underline-offset-4"
            >
              NEXT: VARIABLES &amp; DATA TYPES →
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
