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
  abstractionCode,
  breadcrumbs,
  calloutOopIntro,
  date,
  encapsulationCode,
  inheritanceCode,
  polymorphismCode,
  tableOfContent,
} from "./data";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleMeta from "@/components/ArticleMeta";
import Checklist from "@/components/Checklist";
import Code from "@/components/Code";
import Note from "@/components/Note";
import Callout from "@/components/Callout";
import CodeBlock from "@/components/CodeBlock";

export default function OopFourPillarsPage() {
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
              text="Java • Object-Oriented Programming"
              timeToRead="07 MINS"
            />
            <ArticleTitle title="The Four Pillars of OOP in Java (Made Simple)" />
            <ArticleDescription
              content="A gentle, jargon-free introduction to the four pillars of Object-Oriented Programming in Java: Encapsulation, Abstraction, Inheritance, and Polymorphism—explained with everyday analogies and bite-sized code."
            />
            <Author date={date} />
          </div>
          <ArticleAside
            tableOfContent={tableOfContent}
            tags={["Java", "OOP", "Beginners", "Encapsulation", "Inheritance", "Polymorphism"]}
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
              Every Java and Spring Boot interview asks about the <strong>Four Pillars of OOP</strong>:
              Encapsulation, Abstraction, Inheritance, and Polymorphism.
            </p>
            <p className="main-content">
              The names sound fancy, but every single one represents a common-sense rule you already understand from
              everyday life. Let&apos;s break each one down cleanly with one analogy and one small Java example.
            </p>
          </div>

          <Callout data={calloutOopIntro} />

          {/* Pillar 1: Encapsulation */}
          <Pointer {...tableOfContent[0]} />
          <p className="content">
            <strong>Everyday Analogy:</strong> Think of a bank vault. You cannot walk into a bank and grab cash off
            the shelf—you must go through a teller who checks the rules first.
          </p>
          <p className="content">
            In Java, <strong>Encapsulation</strong> means bundling data and methods together while hiding sensitive
            fields using <Code code="private" />. Outside code can only update those fields through safe{" "}
            <Code code="public" /> methods (like getters and setters) that check for valid values.
          </p>

          <CodeBlock
            filename="BankAccount.java"
            code={encapsulationCode}
            langLabel="Java"
          />

          <Note note="Because balance is private, nobody can accidentally write account.balance = -5000. Only valid deposits are allowed." />

          {/* Pillar 2: Abstraction */}
          <Pointer {...tableOfContent[1]} />
          <p className="content">
            <strong>Everyday Analogy:</strong> Think of a coffee machine. You press one button labeled{" "}
            <em>Brew</em> and get coffee—you do not need to know the water temperature, pump pressure, or heating
            coil wiring inside.
          </p>
          <p className="content">
            In Java, <strong>Abstraction</strong> means showing only the essential buttons (what something can do)
            and hiding the messy implementation details (how it does it), usually via an <Code code="interface" /> or{" "}
            <Code code="abstract class" />.
          </p>

          <CodeBlock
            filename="CoffeeMaker.java"
            code={abstractionCode}
            langLabel="Java"
          />

          {/* Pillar 3: Inheritance */}
          <Pointer {...tableOfContent[2]} />
          <p className="content">
            <strong>Everyday Analogy:</strong> A child inherits traits from a parent—so they do not have to reinvent
            everything from scratch.
          </p>
          <p className="content">
            In Java, <strong>Inheritance</strong> lets a new class reuse fields and methods from an existing class
            using the <Code code="extends" /> keyword. That way, shared code lives in one parent class instead of
            being copy-pasted across ten child classes.
          </p>

          <CodeBlock
            filename="AnimalInheritance.java"
            code={inheritanceCode}
            langLabel="Java"
          />

          <BulletList
            title="Key Terms You Will Hear"
            list={[
              <>
                <strong>Parent Class (Superclass):</strong> The base class being shared (<Code code="Animal" />).
              </>,
              <>
                <strong>Child Class (Subclass):</strong> The class inheriting from the parent (<Code code="Dog" />).
              </>,
            ]}
          />

          {/* Pillar 4: Polymorphism */}
          <Pointer {...tableOfContent[3]} />
          <p className="content">
            <strong>Everyday Analogy:</strong> Think of the <em>Play</em> button on your phone. Press Play in a music
            app and it plays a song; press Play in a video app and it plays a movie. Same button, different result.
          </p>
          <p className="content">
            <em>Poly</em> means &ldquo;many&rdquo; and <em>morph</em> means &ldquo;forms.&rdquo; In Java,{" "}
            <strong>Polymorphism</strong> lets different classes respond to the exact same method call in their own
            custom way using <Code code="@Override" />.
          </p>

          <CodeBlock
            filename="AnimalSounds.java"
            code={polymorphismCode}
            langLabel="Java"
          />

          {/* Summary Cheat Sheet */}
          <Pointer {...tableOfContent[4]} />
          <p className="content">
            Remember each pillar in a single sentence:
          </p>

          <Checklist
            list={[
              "Encapsulation: Keep fields private and protect them behind safe public methods.",
              "Abstraction: Hide messy internal steps behind a clean interface or simple method.",
              "Inheritance: Reuse shared code from a parent class using 'extends'.",
              "Polymorphism: Let different child classes customize the same method in their own way.",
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
