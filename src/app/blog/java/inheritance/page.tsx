"use client";

import ArticleAside from "@/components/ArticleAside";
import ArticleDescription from "@/components/ArticleDescription";
import ArticleTitle from "@/components/ArticleTitle";
import Aside from "@/components/Aside";
import Author from "@/components/Author";
import BulletList from "@/components/BulletList";
import Pointer from "@/components/Pointer";
import { useEffect, useState, useRef } from "react";
import {
  basicInheritanceCode,
  breadcrumbs,
  calloutDiamondProblem,
  calloutInheritance,
  compositionExampleCode,
  date,
  finalKeywordCode,
  overrideAndSuperCode,
  tableOfContent,
} from "./data";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleMeta from "@/components/ArticleMeta";
import Checklist from "@/components/Checklist";
import Code from "@/components/Code";
import Note from "@/components/Note";
import Callout from "@/components/Callout";
import CodeBlock from "@/components/CodeBlock";

export default function JavaInheritancePage() {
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
              text="Java • OOP Pillar 03"
              timeToRead="09 MINS"
            />
            <ArticleTitle title="Inheritance in Java: Reusing & Extending Behavior" />
            <ArticleDescription
              content="Understand Inheritance in Java clearly: extending parent classes, using 'super' and constructor chaining, method overriding with @Override, the Object base class, and knowing when to choose composition instead."
            />
            <Author date={date} />
          </div>
          <ArticleAside
            tableOfContent={tableOfContent}
            tags={["Java", "Inheritance", "OOP", "super", "Composition"]}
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
              Imagine you are building an app with <Code code="Car" />, <Code code="Motorcycle" />, and{" "}
              <Code code="Truck" /> classes. All three need a <Code code="brand" /> field and a{" "}
              <Code code="startEngine()" /> method. Copy-pasting that code into every class means fixing any bug
              three separate times.
            </p>
            <p className="main-content">
              <strong>Inheritance</strong> solves this by letting you place shared fields and methods inside one parent
              class (<Code code="Vehicle" />) and letting child classes automatically inherit them using the{" "}
              <Code code="extends" /> keyword.
            </p>
          </div>

          <Callout data={calloutInheritance} />

          {/* Section 01 */}
          <Pointer {...tableOfContent[0]} />
          <p className="content">
            When a child class extends a parent class, it receives all <Code code="public" /> and{" "}
            <Code code="protected" /> fields and methods from the parent, and can add new specialized fields and
            methods of its own:
          </p>

          <CodeBlock
            filename="VehicleExample.java"
            code={basicInheritanceCode}
            langLabel="Java"
          />

          <BulletList
            title="What Does NOT Get Inherited?"
            list={[
              <>
                <strong><Code code="private" /> Members:</strong> Private fields stay hidden inside the parent class
                (subclasses must access them through getters or <Code code="protected" /> visibility).
              </>,
              <>
                <strong>Constructors:</strong> Subclasses do not inherit constructors—instead, they call the parent
                constructor using <Code code="super(...)" />.
              </>,
            ]}
          />

          <Callout data={calloutDiamondProblem} />

          {/* Section 02 */}
          <Pointer {...tableOfContent[1]} />
          <p className="content">
            Just like <Code code="this" /> refers to the current class, <Code code="super" /> refers directly to the{" "}
            <strong>parent class</strong>. You use <Code code="super" /> in two super common places:
          </p>

          <BulletList
            title="Two Uses of 'super'"
            list={[
              <>
                <strong><Code code="super(args)" /> inside constructors:</strong> Initializes the parent class&apos;s
                fields first. In Java, <Code code="super(...)" /> must always be the <em>very first line</em> in your
                child constructor.
              </>,
              <>
                <strong><Code code="super.methodName()" /> inside methods:</strong> Runs the parent&apos;s version of
                a method so you can build on top of it instead of rewriting everything.
              </>,
            ]}
          />

          {/* Section 03 */}
          <Pointer {...tableOfContent[2]} />
          <p className="content">
            Often a child class wants to keep the same method name as the parent, but tweak how it works. That is
            called <strong>Method Overriding</strong>. Always put <Code code="@Override" /> above the method so the
            Java compiler checks your spelling:
          </p>

          <CodeBlock
            filename="EmployeePay.java"
            code={overrideAndSuperCode}
            langLabel="Java"
          />

          <Note note="Why use @Override? If you accidentally misspell calculatePay as caluclatePay, Java immediately shows a compile error instead of silently creating a brand-new unused method." />

          {/* Section 04 */}
          <Pointer {...tableOfContent[3]} />
          <p className="content">
            Two helpful Java inheritance facts every developer should know:
          </p>

          <BulletList
            title="Root Object Class & Locking Inheritance"
            list={[
              <>
                <strong>Every Class Extends <Code code="Object" />:</strong> Even if you never write{" "}
                <Code code="extends" />, Java quietly makes <Code code="java.lang.Object" /> the parent of every class.
                That is where universal methods like <Code code="toString()" />, <Code code="equals()" />, and{" "}
                <Code code="hashCode()" /> come from!
              </>,
              <>
                <strong>Stopping Inheritance with <Code code="final" />:</strong> Mark a class <Code code="final" /> if
                nobody should extend it, or mark a method <Code code="final" /> if child classes must never override it.
              </>,
            ]}
          />

          <CodeBlock
            filename="FinalExample.java"
            code={finalKeywordCode}
            langLabel="Java"
          />

          {/* Section 05 */}
          <Pointer {...tableOfContent[4]} />
          <p className="content">
            Inheritance is powerful, but beginners often overuse it. Deep 4- or 5-level chains (
            <Code code="Entity → Person → Staff → FullTimeStaff → SeniorDeveloper" />) become rigid and fragile. If
            you change the top class, everything below it can break.
          </p>
          <p className="content">
            Whenever a relationship is <strong>&ldquo;has-a&rdquo;</strong> rather than{" "}
            <strong>&ldquo;is-a&rdquo;</strong>, use <strong>Composition</strong> instead—hold the helper class as a{" "}
            <Code code="private final" /> field:
          </p>

          <CodeBlock
            filename="CompositionExample.java"
            code={compositionExampleCode}
            langLabel="Java"
          />

          {/* Section 06 */}
          <Pointer {...tableOfContent[5]} />
          <Checklist
            list={[
              "Use 'extends' only for true 'is-a' relationships; remember Java allows only one parent class.",
              "Always call super(...) as the first line in a child constructor when the parent requires arguments.",
              "Use @Override whenever customizing a parent method so the compiler catches typos.",
              "Remember that every Java class automatically inherits toString() and equals() from java.lang.Object.",
              "Prefer Composition ('has-a' fields) over deep inheritance chains when building Spring Boot services.",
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
