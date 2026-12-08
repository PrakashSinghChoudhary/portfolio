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
  brokenAccountCode,
  calloutCapsule,
  calloutListLeak,
  date,
  safeAccountCode,
  seatBookingCode,
  tableOfContent,
} from "./data";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleMeta from "@/components/ArticleMeta";
import Checklist from "@/components/Checklist";
import Code from "@/components/Code";
import Note from "@/components/Note";
import Callout from "@/components/Callout";
import CodeBlock from "@/components/CodeBlock";

export default function JavaEncapsulationPage() {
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
              text="Java • OOP Pillar 01"
              timeToRead="06 MINS"
            />
            <ArticleTitle title="Encapsulation" />
            <ArticleDescription
              content="An easy-to-follow guide to encapsulation: hiding data with private fields, protecting and validating data and ensuring that a class can guarantee its own correctness, so no other code has to know how to
keep it valid."
            />
            <Author date={date} />
          </div>
          <ArticleAside
            tableOfContent={tableOfContent}
            tags={["Java", "Encapsulation", "OOP", "Beginners", "Clean Code"]}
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
              <strong>Encapsulation</strong> means keeping your data and the rules that protect it together inside
              one class. Instead of letting any part of your code edit variables directly, you make fields private
              and allow changes only through safe methods.
            </p>
            <p className="main-content">
              The goal is simple: every class guarantees its own correctness so invalid states—like a bank account
              with negative money—can never exist.
            </p>
          </div>

          <Callout data={calloutCapsule} />

          {/* Section 01: Hiding State */}
          <Pointer {...tableOfContent[0]} />
          <p className="content">
            Java gives you four <strong>access modifiers</strong> to control who can see a variable or method.
            Always start with <Code code="private" /> and open access only when needed:
          </p>

          <BulletList
            title="Java Access Modifiers in One Look"
            list={[
              <>
                <strong><Code code="private" />:</strong> Visible only inside the same class (default choice for fields).
              </>,
              <>
                <strong>Package-private (no keyword):</strong> Visible only to classes in the same package.
              </>,
              <>
                <strong><Code code="protected" />:</strong> Visible to the same package and child classes.
              </>,
              <>
                <strong><Code code="public" />:</strong> Visible everywhere (use for your clean public methods).
              </>,
            ]}
          />

          {/* Section 02: Broken vs. Safe Account */}
          <Pointer {...tableOfContent[1]} />
          <p className="content">
            Let&apos;s see why public fields are dangerous. In <Code code="BrokenAccount" />, anyone can set a negative
            balance or ignore the fact that an account is frozen:
          </p>

          <CodeBlock
            filename="BrokenAccount.java"
            code={brokenAccountCode}
            langLabel="Java"
          />

          <p className="content">
            Now look at <Code code="SafeAccount" />. Because the fields are <Code code="private" />, every change
            must pass through <Code code="deposit()" /> or <Code code="withdraw()" />, which check the rules first:
          </p>

          <CodeBlock
            filename="SafeAccount.java"
            code={safeAccountCode}
            langLabel="Java"
          />

          <Note note="Rules that must always stay true—like 'balance is never negative'—are called invariants. Constructors set them up, and every method keeps them valid." />

          <Callout data={calloutListLeak} />

          {/* Section 03: Actions Instead of Blind Setters */}
          <Pointer {...tableOfContent[2]} />
          <p className="content">
            Many beginners learn to add a getter and setter for every single field. That often breaks encapsulation
            because a blind setter like <Code code="setBalance(-500)" /> lets callers skip all your checks!
          </p>

          <BulletList
            title="Getters vs. Setters: A Simple Rule"
            list={[
              <>
                <strong>Getters are usually fine:</strong> Exposing read-only info like <Code code="owner()" /> or{" "}
                <Code code="balance()" /> is safe (as long as you do not return raw mutable lists).
              </>,
              <>
                <strong>Avoid blind setters:</strong> Instead of <Code code="setBalance(x)" />, give the class real
                actions like <Code code="deposit(x)" /> and <Code code="withdraw(x)" />.
              </>,
              <>
                <strong>Use <Code code="final" /> where possible:</strong> Fields like <Code code="owner" /> that never
                change after creation should be marked <Code code="private final" /> with no setter at all.
              </>,
            ]}
          />

          {/* Section 04: Real-Life Example */}
          <Pointer {...tableOfContent[3]} />
          <p className="content">
            Think about booking a ticket online (movies, concerts, or flights). A seat goes through three strict
            steps: <strong>FREE → HELD → SOLD</strong>. Nobody should be allowed to buy a seat without holding it
            first, or steal a seat that another customer is holding:
          </p>

          <CodeBlock
            filename="SeatBooking.java"
            code={seatBookingCode}
            langLabel="Java"
          />

          <p className="content">
            Because <Code code="state" /> and <Code code="holder" /> are private, no outside class can cheat the booking
            flow—all safety checks live right next to the data inside <Code code="Seat" />.
          </p>

          {/* Section 05: Recap */}
          <Pointer {...tableOfContent[4]} />
          <Checklist
            list={[
              "Make fields private by default so outside code cannot put objects into invalid states.",
              "Enforce your rules in constructors and methods (never leave invalid data unchecked).",
              "Prefer meaningful actions (deposit, withdraw, hold, sell) over blind setters.",
              "Never return a raw internal List—return Collections.unmodifiableList(...) or List.copyOf(...).",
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
