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
  adapterImplementationCode,
  breadcrumbs,
  calloutAdapterAnalogy,
  calloutKeepItThin,
  date,
  incompatibleCode,
  stdlibAdapterCode,
  tableOfContent,
} from "./data";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleMeta from "@/components/ArticleMeta";
import Checklist from "@/components/Checklist";
import NumberedList from "@/components/NumberedList";
import Code from "@/components/Code";
import Callout from "@/components/Callout";
import CodeBlock from "@/components/CodeBlock";

export default function AdapterPatternPage() {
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
              text="Structural Patterns • Java"
              timeToRead="07 MINS"
            />
            <ArticleTitle title="Adapter Pattern in Java: Bridging Incompatible Interfaces" />
            <ArticleDescription
              content="Learn how the Adapter Pattern connects incompatible legacy or third-party Java classes cleanly without touching your core business logic—with a payment gateway walkthrough and real JDK examples."
            />
            <Author date={date} />
          </div>
          <ArticleAside
            tableOfContent={tableOfContent}
            tags={["Design Patterns", "Adapter", "Java", "Structural Patterns", "OOP"]}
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
              In real-world projects, you rarely get to design every class from scratch. Sooner or later, your clean
              application needs to talk to a legacy library or a third-party SDK whose method names, parameter order,
              or data types do not match yours at all.
            </p>
            <p className="main-content">
              The <strong>Adapter Pattern</strong> acts as a clean translator between two incompatible interfaces so
              they can work together without rewriting either side.
            </p>
          </div>

          <Callout data={calloutAdapterAnalogy} />

          {/* Section 01 */}
          <Pointer {...tableOfContent[0]} />
          <p className="content">
            Suppose your e-commerce backend charges customers through a clean <Code code="PaymentProcessor" />{" "}
            interface expecting an order ID and an amount in US dollars. Now you need to plug in{" "}
            <Code code="LegacyRazorpaySdk" />, a third-party library whose method is named{" "}
            <Code code="makePayment" /> and takes integer paise first:
          </p>

          <CodeBlock
            filename="IncompatibleApis.java"
            code={incompatibleCode}
            langLabel="Java"
          />

          <p className="content">
            You cannot edit <Code code="LegacyRazorpaySdk" /> (it lives in an external JAR), and polluting your{" "}
            <Code code="CheckoutService" /> with currency math and <Code code="if/else" /> SDK workarounds would
            couple your business logic directly to one vendor.
          </p>

          {/* Section 02 */}
          <Pointer {...tableOfContent[1]} />
          <p className="content">
            The Adapter Pattern solves this using four small pieces:
          </p>

          <NumberedList
            heading="The Four Participants"
            list={[
              <>
                <strong>Target Interface (<Code code="PaymentProcessor" />):</strong> The clean interface your app
                already uses.
              </>,
              <>
                <strong>Adaptee (<Code code="LegacyRazorpaySdk" />):</strong> The incompatible existing or third-party
                class you need to call.
              </>,
              <>
                <strong>Adapter (<Code code="RazorpayAdapter" />):</strong> Implements the Target interface, holds a
                reference to the Adaptee, and converts calls from one format to the other.
              </>,
              <>
                <strong>Client (<Code code="CheckoutService" />):</strong> Calls only the Target interface—completely
                unaware an adapter sits underneath.
              </>,
            ]}
          />

          {/* Architecture Blueprint Diagram */}
          <div className="my-8 rounded-xl border bg-(--bg-2) p-6 border-(--border)">
            <div className="text-[11px] font-mono tracking-[0.1em] text-(--text-3) uppercase">
              Architecture Blueprint • Target Interface to Legacy Adaptee
            </div>
            <div className="mt-6 flex flex-col md:flex-row items-center justify-between gap-4">
              {/* Client & Target Interface */}
              <div className="flex flex-col items-center gap-2 w-full md:w-48">
                <div className="w-full rounded-md border bg-(--bg) px-3 py-2 text-center border-(--border)">
                  <div className="text-[9px] font-mono tracking-[0.08em] text-(--text-3)">
                    CLIENT
                  </div>
                  <div className="font-mono text-[12px] font-medium text-(--text)">
                    CheckoutService
                  </div>
                </div>
                <div className="text-[10px] font-mono text-(--text-3)">
                  calls ↓ pay(id, usd)
                </div>
                <span className="w-full text-center rounded-md border border-dashed bg-(--bg) px-2.5 py-1 font-mono text-[11px] text-(--text-2) border-(--border-strong)">
                  «interface» PaymentProcessor
                </span>
              </div>

              {/* Arrow */}
              <div className="text-(--text-3) font-mono text-[14px] rotate-90 md:rotate-0">
                ───►
              </div>

              {/* Adapter Box */}
              <div className="w-full md:w-52 rounded-lg border-2 border-(--text) bg-(--bg) p-3 text-center shadow-xs">
                <div className="text-[10px] font-mono tracking-[0.1em] text-(--text-3)">
                  ADAPTER
                </div>
                <div className="text-[14px] font-semibold text-(--text) mt-0.5">
                  RazorpayAdapter
                </div>
                <div className="mt-2 flex flex-wrap justify-center gap-1.5">
                  <span className="inline-flex items-center rounded bg-(--bg-2) px-1.5 py-0.5 text-[9px] font-mono text-(--text-2)">
                    USD → Paise
                  </span>
                  <span className="inline-flex items-center rounded bg-(--bg-2) px-1.5 py-0.5 text-[9px] font-mono text-(--text-2)">
                    Maps Args
                  </span>
                </div>
              </div>

              {/* Arrow */}
              <div className="text-(--text-3) font-mono text-[14px] rotate-90 md:rotate-0">
                ───►
              </div>

              {/* Adaptee */}
              <div className="w-full md:w-48 rounded-md border bg-(--bg) px-3 py-2.5 text-center border-(--border)">
                <div className="text-[9px] font-mono tracking-[0.08em] text-(--text-3)">
                  ADAPTEE (3RD-PARTY)
                </div>
                <div className="font-mono text-[12px] font-medium text-(--text) mt-0.5">
                  LegacyRazorpaySdk
                </div>
                <div className="mt-2 inline-flex items-center rounded bg-(--bg-2) px-1.5 py-0.5 text-[9px] font-mono text-(--text-2)">
                  makePayment(paise, ref)
                </div>
              </div>
            </div>
            <div className="mt-6 border-t pt-3 border-(--border) text-center text-[11px] font-mono text-(--text-3)">
              CheckoutService speaks only PaymentProcessor; RazorpayAdapter translates calls without modifying the legacy SDK.
            </div>
          </div>

          {/* Section 03 */}
          <Pointer {...tableOfContent[2]} />
          <p className="content">
            Here is the complete working Java implementation. Notice how <Code code="CheckoutService" /> stays clean
            and untouched, while <Code code="RazorpayAdapter" /> handles the conversion from USD to integer paise:
          </p>

          <CodeBlock
            filename="RazorpayAdapterDemo.java"
            code={adapterImplementationCode}
            langLabel="Java"
          />

          <Callout data={calloutKeepItThin} />

          {/* Section 04 */}
          <Pointer {...tableOfContent[3]} />
          <p className="content">
            In textbooks, you will see two flavors of Adapter:
          </p>

          <BulletList
            title="Object Adapter vs. Class Adapter"
            list={[
              <>
                <strong>Object Adapter (Composition — Standard in Java):</strong> The adapter <em>wraps</em> the
                adaptee via a <Code code="private final" /> field (like <Code code="RazorpayAdapter" /> above). It
                works with final classes, subclasses of the adaptee, and swaps cleanly in tests.
              </>,
              <>
                <strong>Class Adapter (Inheritance):</strong> The adapter extends the adaptee class while implementing
                the target interface (<Code code="class Adapter extends Adaptee implements Target" />). Less flexible
                in Java because Java allows extending only one class and fails if the adaptee is <Code code="final" />.
              </>,
            ]}
          />

          {/* Section 05 */}
          <Pointer {...tableOfContent[4]} />
          <p className="content">
            Even if you have never written an adapter class yourself, you use the Adapter Pattern every week in Java&apos;s
            standard library:
          </p>

          <CodeBlock
            filename="JdkAdapters.java"
            code={stdlibAdapterCode}
            langLabel="Java"
          />

          {/* Section 06 */}
          <Pointer {...tableOfContent[5]} />
          <Checklist
            list={[
              "Use the Adapter Pattern when you need an existing or third-party class whose interface does not match what your app expects.",
              "Keep your core business services coupled ONLY to your own Target interface, never directly to vendor SDKs.",
              "Prefer Object Adapter (wrapping the adaptee via composition) over Class Adapter (inheritance).",
              "Keep adapters focused strictly on translating inputs and outputs—do not bury business rules inside them.",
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
