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
  basicClassCode,
  breadcrumbs,
  calloutBlueprint,
  constructorCode,
  date,
  tableOfContent,
  thisKeywordCode,
} from "./data";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleMeta from "@/components/ArticleMeta";
import Checklist from "@/components/Checklist";
import Code from "@/components/Code";
import Note from "@/components/Note";
import Callout from "@/components/Callout";
import CodeBlock from "@/components/CodeBlock";

export default function JavaClassesPage() {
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
            <ArticleTitle title="Classes in Java: Blueprints for Your Code" />
            <ArticleDescription
              content="A simple, beginner-friendly guide to Java classes. Learn what a class is using everyday analogies, how fields and methods work, and how constructors set starting values."
            />
            <Author date={date} />
          </div>
          <ArticleAside
            tableOfContent={tableOfContent}
            tags={["Java", "Classes", "OOP", "Beginners", "Fundamentals"]}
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
              In Java, almost everything lives inside a <strong>class</strong>. If you are new to programming,
              the word &ldquo;class&rdquo; can sound intimidating—but the idea behind it is actually very simple.
            </p>
            <p className="main-content">
              A class is just a way to group related <strong>data</strong> and <strong>actions</strong> together
              under one name so your code mirrors things in the real world, like a <Code code="User" />, a{" "}
              <Code code="Car" />, or an <Code code="Order" />.
            </p>
          </div>

          <Callout data={calloutBlueprint} />

          {/* Section 01 */}
          <Pointer {...tableOfContent[0]} />
          <p className="content">
            Imagine you want to describe a car in your code. Every car has a few properties (like a brand and a
            current speed) and can perform actions (like driving or braking).
          </p>
          <p className="content">
            Instead of creating separate variables everywhere like <Code code="car1Brand" />,{" "}
            <Code code="car2Brand" />, and <Code code="car1Speed" />, you write one <Code code="Car" /> template—called
            a <strong>class</strong>—and reuse it as many times as you want.
          </p>

          {/* Section 02 */}
          <Pointer {...tableOfContent[1]} />
          <p className="content">
            Every basic Java class is made up of just two parts:
          </p>

          <BulletList
            title="The Two Building Blocks of a Class"
            list={[
              <>
                <strong>Fields (Variables):</strong> What the thing <em>has</em>—for example, <Code code="brand" />{" "}
                and <Code code="speed" />.
              </>,
              <>
                <strong>Methods (Functions):</strong> What the thing <em>does</em>—for example, <Code code="drive()" />{" "}
                or <Code code="stop()" />.
              </>,
            ]}
          />

          <CodeBlock
            filename="Car.java"
            code={basicClassCode}
            langLabel="Java"
          />

          <Note note="By convention in Java, class names always start with an uppercase letter (Car, BankAccount, Student) and the file name matches the public class name (Car.java)." />

          {/* Section 03 */}
          <Pointer {...tableOfContent[2]} />
          <p className="content">
            In the first example above, we had to write three lines just to set up one car (<Code code="new Car()" />,{" "}
            <Code code="myCar.brand = ..." />, <Code code="myCar.speed = ..." />). That gets repetitive fast!
          </p>
          <p className="content">
            A <strong>constructor</strong> is a special block inside your class that runs automatically when you
            create a new item, letting you pass starting values right away:
          </p>

          <CodeBlock
            filename="CarWithConstructor.java"
            code={constructorCode}
            langLabel="Java"
          />

          <BulletList
            title="Two Rules for Constructors"
            list={[
              <>
                <strong>Exact Same Name:</strong> The constructor name must match the class name (for{" "}
                <Code code="class Car" />, the constructor is <Code code="Car(...)" />).
              </>,
              <>
                <strong>No Return Type:</strong> Unlike regular methods, constructors do not have <Code code="void" />{" "}
                or any return type before their name.
              </>,
            ]}
          />

          {/* Section 04 */}
          <Pointer {...tableOfContent[3]} />
          <p className="content">
            In real Java code, you will see the keyword <Code code="this" /> everywhere inside constructors. Why?
            Because developers usually give the constructor parameter the exact same name as the class field!
          </p>
          <p className="content">
            When both are named <Code code="name" />, writing <Code code="this.name = name;" /> simply tells Java:
            <em> &ldquo;Save the incoming parameter <Code code="name" /> into <strong>this object&apos;s</strong> field{" "}
            <Code code="name" />.&rdquo;</em>
          </p>

          <CodeBlock
            filename="Student.java"
            code={thisKeywordCode}
            langLabel="Java"
          />

          {/* Section 05 */}
          <Pointer {...tableOfContent[4]} />
          <Checklist
            list={[
              "A class is a blueprint—it defines the shape of something, not the actual item itself.",
              "Fields store what a class has (data), and methods define what it can do (actions).",
              "A constructor shares the exact same name as the class and sets starting values when you create an object.",
              "Use 'this.fieldName' when a parameter shares the same name as a class field.",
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
