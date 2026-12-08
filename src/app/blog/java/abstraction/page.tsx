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
  abstractClassCode,
  breadcrumbs,
  calloutAbstraction,
  calloutCannotInstantiate,
  date,
  interfaceCode,
  multipleInterfacesCode,
  springAbstractionCode,
  tableOfContent,
} from "./data";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleMeta from "@/components/ArticleMeta";
import Checklist from "@/components/Checklist";
import Code from "@/components/Code";
import Note from "@/components/Note";
import Callout from "@/components/Callout";
import CodeBlock from "@/components/CodeBlock";

export default function JavaAbstractionPage() {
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
              text="Java • OOP Pillar 02"
              timeToRead="09 MINS"
            />
            <ArticleTitle title="Abstraction" />
            <ArticleDescription
              content="Master Abstraction in Java without the confusion. Understand why we hide complexity, how abstract classes and interfaces work, when to pick each one, and how interfaces make Spring Boot code flexible."
            />
            <Author date={date} />
          </div>
          <ArticleAside
            tableOfContent={tableOfContent}
            tags={["Java", "Abstraction", "Interfaces", "Abstract Class", "OOP"]}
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
              You already use <strong>abstraction</strong> every single day. When you send an email, you click{" "}
              <em>Send</em>—you do not think about TCP handshakes, DNS lookups, or SMTP packets flying across fiber
              cables. You only care about the simple button on the surface.
            </p>
            <p className="main-content">
              In Java, abstraction works the exact same way. It lets you define <strong>what</strong> an object can do
              while hiding <strong>how</strong> it gets done behind the scenes.
            </p>
          </div>

          <Callout data={calloutAbstraction} />

          {/* Section 01 */}
          <Pointer {...tableOfContent[0]} />
          <p className="content">
            Imagine writing an e-commerce app that accepts Stripe payments today, and next month your boss asks to
            support PayPal too. If your checkout code talks directly to Stripe-specific classes, you have to rip apart
            your checkout logic.
          </p>
          <p className="content">
            With abstraction, your checkout code only asks for a generic <Code code="PaymentGateway" /> with one
            simple method: <Code code="pay(amount)" />. Java gives you two tools to build abstractions like this:{" "}
            <strong>abstract classes</strong> and <strong>interfaces</strong>.
          </p>

          <Callout data={calloutCannotInstantiate} />

          {/* Section 02 */}
          <Pointer {...tableOfContent[1]} />
          <p className="content">
            An <Code code="abstract class" /> is a half-finished base class. It lets you share common fields and helper
            methods across closely related classes while forcing each child class to fill in the missing pieces marked{" "}
            <Code code="abstract" />:
          </p>

          <CodeBlock
            filename="ShapeExample.java"
            code={abstractClassCode}
            langLabel="Java"
          />

          <Note note="Notice how describe() works inside Shape even though area() has no body yet—Java guarantees that whichever child object runs it (Circle, Square) will supply area()." />

          {/* Section 03 */}
          <Pointer {...tableOfContent[2]} />
          <p className="content">
            An <Code code="interface" /> is a pure contract. It lists the methods a class promises to support without
            tying that class to any specific parent hierarchy. Classes agree to the contract using{" "}
            <Code code="implements" />:
          </p>

          <CodeBlock
            filename="PaymentGateway.java"
            code={interfaceCode}
            langLabel="Java"
          />

          <p className="content">
            Unlike classes (where a class can only <Code code="extends" /> <strong>one</strong> parent class), a single
            Java class can implement <strong>multiple interfaces</strong> at the same time:
          </p>

          <CodeBlock
            filename="OfficePrinter.java"
            code={multipleInterfacesCode}
            langLabel="Java"
          />

          {/* Section 04 */}
          <Pointer {...tableOfContent[3]} />
          <p className="content">
            Beginners often ask: <em>&ldquo;Should I use an abstract class or an interface?&rdquo;</em> Use this simple
            rule of thumb:
          </p>

          <BulletList
            title="Abstract Class vs. Interface at a Glance"
            list={[
              <>
                <strong>Use an <Code code="abstract class" /> when sharing state:</strong> Your classes are closely
                related (&ldquo;is-a&rdquo;) and need shared instance fields (like <Code code="color" />) or a shared
                constructor. Remember: a class can extend only <em>one</em> abstract class.
              </>,
              <>
                <strong>Use an <Code code="interface" /> for capabilities &amp; contracts:</strong> Different classes
                just need to promise they can perform an action (like <Code code="PaymentGateway" /> or{" "}
                <Code code="Comparable" />), and you may want a class to implement several interfaces.
              </>,
              <>
                <strong>Default Pick in Modern Java:</strong> Start with an <strong>interface</strong> unless you
                specifically need shared mutable fields across subclasses.
              </>,
            ]}
          />

          {/* Section 05 */}
          <Pointer {...tableOfContent[4]} />
          <p className="content">
            In Spring Boot, abstraction is the secret behind clean Dependency Injection. When a{" "}
            <Code code="CheckoutService" /> asks for a <Code code="PaymentGateway" /> interface instead of a concrete
            class, you can swap payment providers—or plug in a fake test implementation—without changing a single line
            of checkout logic:
          </p>

          <CodeBlock
            filename="CheckoutService.java"
            code={springAbstractionCode}
            langLabel="Java"
          />

          {/* Section 06 */}
          <Pointer {...tableOfContent[5]} />
          <Checklist
            list={[
              "Abstraction hides complex implementation steps so callers only deal with simple methods.",
              "You cannot create an instance of an abstract class or interface directly with 'new'.",
              "Use abstract classes when subclasses share fields, constructors, and common helper logic.",
              "Use interfaces to define flexible contracts—classes can implement multiple interfaces at once.",
              "Depend on interfaces in your services so implementations can be swapped or mocked easily.",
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
