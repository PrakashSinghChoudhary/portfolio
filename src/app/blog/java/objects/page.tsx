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
  calloutNullTrap,
  calloutObject,
  creatingObjectsCode,
  date,
  dotNotationCode,
  referenceAnalogyCode,
  tableOfContent,
} from "./data";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleMeta from "@/components/ArticleMeta";
import Checklist from "@/components/Checklist";
import NumberedList from "@/components/NumberedList";
import Code from "@/components/Code";
import Note from "@/components/Note";
import Callout from "@/components/Callout";
import CodeBlock from "@/components/CodeBlock";

export default function JavaObjectsPage() {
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
            <ArticleTitle title="Objects in Java: Bringing Classes to Life" />
            <ArticleDescription
              content="Understand Java objects in plain English: the difference between a class and an object, creating instances with the 'new' keyword, using dot notation, and how object variables behave."
            />
            <Author date={date} />
          </div>
          <ArticleAside
            tableOfContent={tableOfContent}
            tags={["Java", "Objects", "OOP", "Beginners", "Fundamentals"]}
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
              Once you write a class in Java, nothing actually runs or exists in your app yet. A class is just text
              on paper describing what something looks like. To actually <em>use</em> it, you have to create an{" "}
              <strong>object</strong>.
            </p>
            <p className="main-content">
              Every object you create gets its own independent data, even when multiple objects share the exact same
              class blueprint.
            </p>
          </div>

          <Callout data={calloutObject} />

          {/* Section 01 */}
          <Pointer {...tableOfContent[0]} />
          <BulletList
            title="Class vs. Object in One Look"
            list={[
              <>
                <strong>Class:</strong> The template or recipe (written once). Example: <Code code="Dog" />.
              </>,
              <>
                <strong>Object:</strong> A real instance built from that template (you can make many). Example:{" "}
                <Code code='Dog("Buddy")' /> and <Code code='Dog("Max")' />.
              </>,
            ]}
          />

          {/* Section 02 */}
          <Pointer {...tableOfContent[1]} />
          <p className="content">
            To create an object in Java, we use the <Code code="new" /> keyword. Think of <Code code="new" /> as
            telling Java: <em>&ldquo;Reserve fresh space in memory and build one of these for me!&rdquo;</em>
          </p>

          <CodeBlock
            filename="CreateDogs.java"
            code={creatingObjectsCode}
            langLabel="Java"
          />

          <NumberedList
            heading="Breaking Down: Dog dog1 = new Dog(&quot;Buddy&quot;, 3);"
            list={[
              <>
                <strong><Code code="Dog dog1" />:</strong> Creates a variable named <Code code="dog1" /> that can
                hold a <Code code="Dog" /> object.
              </>,
              <>
                <strong><Code code="new" />:</strong> Allocates memory for a brand-new object.
              </>,
              <>
                <strong><Code code='Dog("Buddy", 3)' />:</strong> Calls the constructor to fill in the starting
                values (<Code code="name" /> and <Code code="age" />).
              </>,
            ]}
          />

          {/* Section 03 */}
          <Pointer {...tableOfContent[2]} />
          <p className="content">
            After creating an object, you interact with it using a dot (<Code code="." />). The dot lets you read its
            fields, update its fields, or run its methods:
          </p>

          <CodeBlock
            filename="DotNotation.java"
            code={dotNotationCode}
            langLabel="Java"
          />

          <Note note="Each object keeps its own separate copy of fields. Changing dog1.age does NOT affect dog2.age." />

          {/* Section 04 */}
          <Pointer {...tableOfContent[3]} />
          <p className="content">
            Here is one quick quirk that surprises beginners: a variable like <Code code="first" /> does not hold the
            object directly—it holds a <strong>reference</strong> (like a TV remote pointing at a TV in the room).
          </p>
          <p className="content">
            If you write <Code code="Dog second = first;" />, you did <strong>not</strong> make a second dog—you just
            handed a second remote control to the exact same dog!
          </p>

          <CodeBlock
            filename="SameObject.java"
            code={referenceAnalogyCode}
            langLabel="Java"
          />

          <Callout data={calloutNullTrap} />

          {/* Section 05 */}
          <Pointer {...tableOfContent[4]} />
          <Checklist
            list={[
              "An object is a real, usable instance created from a class blueprint.",
              "Use the 'new' keyword to create as many independent objects as you need from one class.",
              "Use dot notation (object.field or object.method()) to access data and run actions.",
              "Assigning one object variable to another (b = a) copies the reference to the same object, not a brand-new copy.",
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
