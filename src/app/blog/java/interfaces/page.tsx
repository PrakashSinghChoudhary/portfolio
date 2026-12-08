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
  basicInterfaceCode,
  breadcrumbs,
  calloutDiamondTrap,
  calloutInterfaceContract,
  date,
  diamondConflictCode,
  functionalInterfaceCode,
  modernInterfaceMethodsCode,
  multipleInterfacesCode,
  sealedInterfaceCode,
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

export default function JavaInterfacesPage() {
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
              text="Java • Language Deep Dive"
              timeToRead="09 MINS"
            />
            <ArticleTitle title="Interfaces in Java: Contracts, Default Methods & Lambdas" />
            <ArticleDescription
              content="A complete, easy-to-follow guide to Java interfaces: how contracts work, multiple interface inheritance, default/static/private methods, resolving diamond conflicts, functional interfaces with lambdas, and sealed interfaces."
            />
            <Author date={date} />
          </div>
          <ArticleAside
            tableOfContent={tableOfContent}
            tags={["Java", "Interfaces", "OOP", "Lambdas", "Java 17", "Clean Code"]}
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
              In Java, an <Code code="interface" /> is one of the most heavily used building blocks in the entire
              language—from collections like <Code code="List" /> and <Code code="Map" /> to Spring Data repositories
              and functional lambdas.
            </p>
            <p className="main-content">
              At its core, an interface is a <strong>contract</strong>: it declares a set of methods a class must
              provide, without dictating <em>how</em> the class stores its fields or executes those methods internally.
            </p>
          </div>

          <Callout data={calloutInterfaceContract} />

          {/* Section 01: Interface Anatomy & Rules */}
          <Pointer {...tableOfContent[0]} />
          <p className="content">
            Unlike a regular class, an interface cannot have constructors or mutable instance fields. Inside a classic
            interface, Java applies several automatic modifiers behind the scenes:
          </p>

          <BulletList
            title="Key Rules of a Java Interface"
            list={[
              <>
                <strong>No Constructors or <Code code="new" />:</strong> You cannot create an interface instance directly
                with <Code code="new StorageService()" />; you always instantiate a class that implements it.
              </>,
              <>
                <strong>Abstract Methods Are <Code code="public abstract" />:</strong> Methods without a body are
                automatically public and abstract, so implementing classes must mark them <Code code="public" />.
              </>,
              <>
                <strong>Variables Are <Code code="public static final" /> Constants:</strong> Any variable declared in
                an interface is automatically a shared constant—not per-object state.
              </>,
            ]}
          />

          <CodeBlock
            filename="StorageService.java"
            code={basicInterfaceCode}
            langLabel="Java"
          />

          {/* Section 02: Multiple Interfaces & Extending */}
          <Pointer {...tableOfContent[1]} />
          <p className="content">
            Java forbids extending more than one parent class (<Code code="class A extends B, C" /> fails to compile).
            Interfaces give you flexibility without the ambiguity: a class can <Code code="implements" /> as many
            interfaces as needed, and an interface itself can <Code code="extends" /> multiple other interfaces.
          </p>

          <CodeBlock
            filename="MultipleInterfaces.java"
            code={multipleInterfacesCode}
            langLabel="Java"
          />

          <Note note="Notice the difference in keywords: a class 'extends' one class, a class 'implements' one or more interfaces, and an interface 'extends' one or more interfaces." />

          {/* Section 03: Default, Static & Private Methods */}
          <Pointer {...tableOfContent[2]} />
          <p className="content">
            Before Java 8, adding a single new method to an existing interface broke every class that implemented it.
            Modern Java solved this by allowing three kinds of concrete methods inside interfaces:
          </p>

          <NumberedList
            heading="Concrete Methods Inside Modern Interfaces"
            list={[
              <>
                <strong><Code code="default" /> methods (Java 8+):</strong> Provide a fallback method body that
                implementing classes inherit automatically—and can optionally <Code code="@Override" />.
              </>,
              <>
                <strong><Code code="static" /> methods (Java 8+):</strong> Utility or factory methods called directly on
                the interface name (like <Code code="List.of(...)" /> or <Code code="Notifier.console()" />).
              </>,
              <>
                <strong><Code code="private" /> methods (Java 9+):</strong> Internal helpers used only inside the
                interface so multiple <Code code="default" /> methods do not duplicate logic.
              </>,
            ]}
          />

          <CodeBlock
            filename="Notifier.java"
            code={modernInterfaceMethodsCode}
            langLabel="Java"
          />

          {/* Section 04: Diamond Conflict */}
          <Pointer {...tableOfContent[3]} />
          <p className="content">
            What happens if a class implements two different interfaces that happen to share the exact same{" "}
            <Code code="default" /> method name and parameters?
          </p>

          <Callout data={calloutDiamondTrap} />

          <CodeBlock
            filename="AlertService.java"
            code={diamondConflictCode}
            langLabel="Java"
          />

          {/* Section 05: Functional Interfaces & Lambdas */}
          <Pointer {...tableOfContent[4]} />
          <p className="content">
            A <strong>Functional Interface</strong> is any interface with <strong>exactly one abstract method</strong>{" "}
            (it can still have any number of <Code code="default" /> or <Code code="static" /> methods).
          </p>
          <p className="content">
            Because there is only one abstract method to fill in, Java lets you skip writing a whole separate class and
            supply a concise <strong>lambda expression</strong> instead. Standard interfaces like{" "}
            <Code code="Runnable" />, <Code code="Comparator" />, and <Code code="Predicate" /> all work this way:
          </p>

          <CodeBlock
            filename="DiscountRule.java"
            code={functionalInterfaceCode}
            langLabel="Java"
          />

          <Note note="Adding @FunctionalInterface is optional, but strongly recommended: the compiler will warn you immediately if someone accidentally adds a second abstract method and breaks your lambdas." />

          {/* Section 06: Marker & Sealed Interfaces */}
          <Pointer {...tableOfContent[5]} />
          <p className="content">
            Two specialized interface patterns appear frequently in modern Java codebases:
          </p>

          <BulletList
            title="Marker vs. Sealed Interfaces"
            list={[
              <>
                <strong>Marker Interfaces:</strong> Empty interfaces with zero methods (such as{" "}
                <Code code="Serializable" /> in the standard library) that act as a simple metadata tag on a class.
              </>,
              <>
                <strong>Sealed Interfaces (Java 17+):</strong> Use <Code code="sealed" /> and{" "}
                <Code code="permits" /> to lock down the exact list of allowed implementations—enabling exhaustive{" "}
                <Code code="switch" /> pattern matching without a fallback <Code code="default" /> branch.
              </>,
            ]}
          />

          <CodeBlock
            filename="PaymentResult.java"
            code={sealedInterfaceCode}
            langLabel="Java"
          />

          {/* Section 07: Recap */}
          <Pointer {...tableOfContent[6]} />
          <Checklist
            list={[
              "Interfaces define 'what' a class can do (a contract), while hiding 'how' it is implemented.",
              "Any field in an interface is implicitly public static final; abstract methods are implicitly public abstract.",
              "A class can implement multiple interfaces, and an interface can extend multiple other interfaces.",
              "Use 'default' methods to evolve interfaces safely without breaking old implementations, and 'private' methods to share helper code inside the interface.",
              "If two interfaces define the same default method, override it in the class and disambiguate with InterfaceName.super.method().",
              "Mark single-abstract-method interfaces with @FunctionalInterface so callers can pass clean lambdas.",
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
