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
  breadcrumbs,
  calloutCastingTrap,
  calloutPolymorphism,
  date,
  eliminateIfElseCode,
  overloadingCode,
  runtimePolymorphismCode,
  tableOfContent,
  upAndDowncastingCode,
} from "./data";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleMeta from "@/components/ArticleMeta";
import Checklist from "@/components/Checklist";
import Code from "@/components/Code";
import Note from "@/components/Note";
import Callout from "@/components/Callout";
import CodeBlock from "@/components/CodeBlock";

export default function JavaPolymorphismPage() {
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
              text="Java • OOP Pillar 04"
              timeToRead="09 MINS"
            />
            <ArticleTitle title="Polymorphism in Java: Compile-Time vs. Runtime" />
            <ArticleDescription
              content="A simple, complete guide to Polymorphism in Java. Learn Method Overloading vs. Method Overriding, Dynamic Method Dispatch, safe casting with instanceof, and how polymorphism eliminates messy if/else chains."
            />
            <Author date={date} />
          </div>
          <ArticleAside
            tableOfContent={tableOfContent}
            tags={["Java", "Polymorphism", "OOP", "Overloading", "Overriding"]}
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
              The word <strong>Polymorphism</strong> literally breaks down into two Greek words: <em>poly</em> (many)
              and <em>morph</em> (forms). In Java, it means the exact same method call or variable type can take on
              different behaviors depending on the context or object.
            </p>
            <p className="main-content">
              Think of a universal &ldquo;Print&rdquo; button in your operating system: click Print on a PDF, a photo,
              or a web page, and each file type knows how to render itself differently behind that single action.
            </p>
          </div>

          <Callout data={calloutPolymorphism} />

          {/* Section 01 */}
          <Pointer {...tableOfContent[0]} />
          <p className="content">
            Java supports polymorphism in two completely different ways:
          </p>

          <BulletList
            title="The Two Kinds of Polymorphism"
            list={[
              <>
                <strong>Compile-Time Polymorphism (Method Overloading):</strong> Multiple methods in the{" "}
                <em>same class</em> share the same name but take different parameters.
              </>,
              <>
                <strong>Runtime Polymorphism (Method Overriding):</strong> A child class provides its own version of a
                parent&apos;s (or interface&apos;s) method, and Java decides which one to run while the program is
                executing.
              </>,
            ]}
          />

          {/* Section 02 */}
          <Pointer {...tableOfContent[1]} />
          <p className="content">
            <strong>Method Overloading</strong> lets you write convenient variations of the same method name—just
            change the number of parameters or their types:
          </p>

          <CodeBlock
            filename="Calculator.java"
            code={overloadingCode}
            langLabel="Java"
          />

          <Note note="Heads up: Changing ONLY the return type (for example, int add(int a, int b) and double add(int a, int b)) is NOT valid overloading—Java must be able to tell them apart by their parameters." />

          {/* Section 03 */}
          <Pointer {...tableOfContent[2]} />
          <p className="content">
            <strong>Runtime Polymorphism</strong> is where OOP shines. Because a child class <em>is</em> a type of its
            parent (or implements its interface), you can store different child objects inside a single parent-typed
            variable or list:
          </p>

          <CodeBlock
            filename="Notifications.java"
            code={runtimePolymorphismCode}
            langLabel="Java"
          />

          <p className="content">
            Even though the loop variable <Code code="alert" /> has the type <Code code="Notification" />, Java checks
            what actual object lives in memory at that moment (<Code code="EmailNotification" /> vs.{" "}
            <Code code="SmsNotification" />) and calls its specific <Code code="send()" /> method. That smart runtime
            lookup is called <strong>Dynamic Method Dispatch</strong>.
          </p>

          {/* Section 04 */}
          <Pointer {...tableOfContent[3]} />
          <p className="content">
            When working with parent variables holding child objects, you will encounter two terms:
          </p>

          <BulletList
            title="Upcasting vs. Downcasting"
            list={[
              <>
                <strong>Upcasting (<Code code="Animal pet = new Dog();" />):</strong> Treating a child as its parent.
                Always safe and automatic—you gain flexibility, though you can only call methods defined on{" "}
                <Code code="Animal" />.
              </>,
              <>
                <strong>Downcasting (<Code code="if (pet instanceof Dog dog)" />):</strong> Converting a parent
                reference back to a child type so you can call child-only methods like <Code code="fetch()" />.
              </>,
            ]}
          />

          <Callout data={calloutCastingTrap} />

          <CodeBlock
            filename="CastingExample.java"
            code={upAndDowncastingCode}
            langLabel="Java"
          />

          {/* Section 05 */}
          <Pointer {...tableOfContent[4]} />
          <p className="content">
            Without polymorphism, developers often write huge <Code code="if/else" /> or <Code code="switch" /> blocks
            like <Code code='if (type.equals("EMAIL")) ... else if (type.equals("SMS")) ...' /> every time they need to
            add a new feature.
          </p>
          <p className="content">
            With polymorphism, your dispatcher simply loops over <Code code="Notification" /> objects. Want to support
            Push notifications next week? Just create a new class implementing <Code code="Notification" />—the
            dispatcher code never has to change:
          </p>

          <CodeBlock
            filename="AlertDispatcher.java"
            code={eliminateIfElseCode}
            langLabel="Java"
          />

          {/* Section 06 */}
          <Pointer {...tableOfContent[5]} />
          <Checklist
            list={[
              "Method Overloading = same method name, different parameter lists (decided at compile time).",
              "Method Overriding = child class customizes a parent or interface method with @Override (decided at runtime).",
              "Upcasting (Parent x = new Child()) is automatic and lets you store mixed subtypes in one List<Parent>.",
              "Always guard downcasts with 'if (obj instanceof Child c)' to avoid runtime ClassCastException crashes.",
              "Use polymorphism to replace brittle if/else type checks so new features plug in cleanly.",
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
