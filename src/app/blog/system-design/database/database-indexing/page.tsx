"use client";

import Image from "next/image";
import ArticleAside from "@/components/ArticleAside";
import ArticleDescription from "@/components/ArticleDescription";
import ArticleTitle from "@/components/ArticleTitle";
import Aside from "@/components/Aside";
import Author from "@/components/Author";
import BulletList from "@/components/BulletList";
import Pointer from "@/components/Pointer";
import { useEffect, useState, useRef } from "react";
import {
  basicIndexSqlCode,
  breadcrumbs,
  calloutLeftmostPrefix,
  calloutReadWriteTradeoff,
  compositeIndexSqlCode,
  date,
  indexGotchasCode,
  specializedIndexesCode,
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

export default function DatabaseIndexingPage() {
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
              text="System Design • Database"
              timeToRead="09 MINS"
            />
            <ArticleTitle title="Database Indexing in System Design" />
            <ArticleDescription
              content="How databases turn 800ms full-table scans into sub-millisecond lookups. Learn B-Tree internals, clustered vs. secondary indexes, composite index ordering, covering indexes, and write trade-offs."
            />
            <Author date={date} />
          </div>
          <ArticleAside
            tableOfContent={tableOfContent}
            tags={["System Design", "Databases", "Indexing", "B-Tree", "PostgreSQL", "Performance"]}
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
              Imagine looking up &ldquo;Consistent Hashing&rdquo; inside a 900-page System Design book that has no index
              at the back. Your only option is to flip through every single page starting from page 1—an{" "}
              <strong>O(n) Sequential Scan</strong>.
            </p>
            <p className="main-content">
              With a sorted index at the back of the book, you jump to &ldquo;C&rdquo;, read the page number, and turn
              straight to page 312. A <strong>Database Index</strong> gives PostgreSQL, MySQL, and DynamoDB that exact
              same shortcut at disk scale—turning 800ms table scans into sub-millisecond lookups.
            </p>
          </div>

          <Callout data={calloutReadWriteTradeoff} />

          <Image
            src="/images/sd-database-indexing-scan.svg"
            alt="Full Table Scan O(n) vs B-Tree Indexed Lookup O(log n)"
            width={1280}
            height={720}
            sizes="(max-width: 768px) 100vw, 800px"
            className="image"
          />

          {/* Section 01: How B-Tree Indexes Work */}
          <Pointer {...tableOfContent[0]} />
          <p className="content">
            Relational databases like PostgreSQL and MySQL (InnoDB) store standard indexes as{" "}
            <strong>B+ Trees</strong> (a balanced, wide multi-way search tree optimized for disk pages).
          </p>

          <BulletList
            title="Why Databases Prefer B+ Trees"
            list={[
              <>
                <strong>Extremely Shallow Height:</strong> Each node holds hundreds of sorted keys matching a disk page
                (typically 8 KB–16 KB). Even a table with <strong>100 million rows</strong> is usually only{" "}
                <strong>3 or 4 levels deep</strong>!
              </>,
              <>
                <strong>Sorted Leaf Chain:</strong> All actual row pointers sit in the bottom leaf pages linked left to
                right—so both exact lookups (<Code code="=" />) and range scans (<Code code=">" />,{" "}
                <Code code="BETWEEN" />, <Code code="ORDER BY" />) fly without sorting at query time.
              </>,
            ]}
          />

          <CodeBlock
            filename="b-tree-lookup.sql"
            code={basicIndexSqlCode}
            langLabel="SQL"
          />

          {/* Architecture Blueprint */}
          <div className="my-8 rounded-xl border bg-(--bg-2) p-6 border-(--border)">
            <div className="text-[11px] font-mono tracking-[0.1em] text-(--text-3) uppercase">
              Architecture Blueprint • Anatomy of a 3-Hop B+ Tree Lookup
            </div>
            <div className="mt-5 flex flex-col md:flex-row items-center justify-between gap-3 font-mono text-[12px]">
              <div className="w-full md:w-44 rounded-lg border-2 border-(--text) bg-(--bg) p-3 text-center">
                <div className="text-[9px] text-(--text-3) uppercase">Level 1 • Root</div>
                <div className="font-semibold text-(--text) mt-0.5">[ a..m | n..z ]</div>
              </div>
              <span className="text-(--text-3) rotate-90 md:rotate-0">───►</span>
              <div className="w-full md:w-48 rounded-lg border bg-(--bg) p-3 text-center border-(--border)">
                <div className="text-[9px] text-(--text-3) uppercase">Level 2 • Branch</div>
                <div className="font-semibold text-(--text) mt-0.5">[ n..o | p..r | s..z ]</div>
              </div>
              <span className="text-(--text-3) rotate-90 md:rotate-0">───►</span>
              <div className="w-full md:w-48 rounded-lg border bg-(--bg) p-3 text-center border-(--border)">
                <div className="text-[9px] text-emerald-500 uppercase">Level 3 • Leaf Page</div>
                <div className="font-semibold text-(--text) mt-0.5">key → row location</div>
              </div>
            </div>
            <div className="mt-4 border-t pt-3 border-(--border) text-center font-mono text-[11px] text-(--text-3)">
              Root and upper branches usually stay pinned in RAM—often leaving only 1–2 disk reads!
            </div>
          </div>

          {/* Section 02: Clustered vs. Secondary */}
          <Pointer {...tableOfContent[1]} />
          <p className="content">
            In System Design interviews, always know how rows themselves relate to the index tree:
          </p>

          <Image
            src="/images/sd-clustered-vs-secondary.svg"
            alt="Clustered Index vs Non-Clustered Secondary Index"
            width={1280}
            height={720}
            sizes="(max-width: 768px) 100vw, 800px"
            className="image"
          />

          <BulletList
            title="Clustered vs. Non-Clustered Indexes"
            list={[
              <>
                <strong>Clustered Index (e.g., MySQL InnoDB Primary Key):</strong> The table&apos;s actual row data
                lives <em>directly inside</em> the index leaf pages, physically sorted by the key. Because rows can only
                be physically sorted one way on disk, a table has at most <strong>one</strong> clustered index.
              </>,
              <>
                <strong>Secondary / Non-Clustered Index:</strong> Stores a sorted copy of the indexed column alongside a
                pointer (Primary Key in InnoDB, or physical Tuple ID <Code code="ctid" /> in PostgreSQL). After finding
                the key, the DB performs one extra lookup to fetch the remaining columns from the table.
              </>,
            ]}
          />

          {/* Section 03: Composite Indexes & Leftmost Prefix */}
          <Pointer {...tableOfContent[2]} />
          <p className="content">
            Real queries rarely filter by a single column—they query patterns like{" "}
            <Code code="WHERE user_id = 42 AND status = 'PAID'" />. A <strong>Composite (Multi-Column) Index</strong>{" "}
            indexes multiple columns together, but column order is everything:
          </p>

          <Callout data={calloutLeftmostPrefix} />

          <CodeBlock
            filename="composite-indexes.sql"
            code={compositeIndexSqlCode}
            langLabel="SQL"
          />

          <NumberedList
            heading="How to Order Columns in a Composite Index"
            list={[
              <>
                <strong>Equality Columns First (<Code code="=" />):</strong> Place exact-match columns with high
                cardinality first (e.g., <Code code="user_id" />, <Code code="tenant_id" />).
              </>,
              <>
                <strong>Range / Sort Columns Last (<Code code="&gt;" />, <Code code="ORDER BY" />):</strong> Put range
                filters like <Code code="created_at &gt;= ..." /> at the end—once the DB hits a range scan, columns to
                the right of it cannot narrow the tree further.
              </>,
            ]}
          />

          {/* Section 04: Covering, Partial & Hash Indexes */}
          <Pointer {...tableOfContent[3]} />
          <p className="content">
            Beyond standard B-Trees, senior backend engineers use three specialized index patterns to squeeze out
            massive throughput and memory savings:
          </p>

          <CodeBlock
            filename="specialized-indexes.sql"
            code={specializedIndexesCode}
            langLabel="SQL"
          />

          <Note note="Partial Indexes are an underrated superpower in PostgreSQL: if 95% of your orders are COMPLETED and your worker queue only polls WHERE status = 'PENDING', indexing only PENDING rows shrinks index size by 20× so it fits easily inside RAM." />

          {/* Section 05: When Indexes Hurt */}
          <Pointer {...tableOfContent[4]} />
          <p className="content">
            Why not index every single column in every table? Because indexes are never free:
          </p>

          <BulletList
            title="Four Times Indexes Hurt Performance"
            list={[
              <>
                <strong>Write-Heavy Tables (Logs, Metrics, Clickstreams):</strong> If a table has 8 indexes, every{" "}
                <Code code="INSERT" /> or <Code code="UPDATE" /> must modify the heap plus 8 B-Trees, slowing writes
                and inflating write-ahead logs (WAL).
              </>,
              <>
                <strong>Low-Cardinality Columns:</strong> Indexing a boolean column like <Code code="is_verified" />{" "}
                (50% true, 50% false) wastes space—scanning half the table via random index hops is slower than a
                sequential read, so the query planner ignores it.
              </>,
              <>
                <strong>Small Tables:</strong> If a table has only 200 rows, reading 1–2 pages sequentially is faster
                than traversing an index tree.
              </>,
              <>
                <strong>Function Calls on Columns:</strong> Queries like <Code code="WHERE LOWER(email) = ..." /> break
                regular indexes unless you create an expression index.
              </>,
            ]}
          />

          <CodeBlock
            filename="function-gotcha.sql"
            code={indexGotchasCode}
            langLabel="SQL"
          />

          {/* Section 06: Checklist */}
          <Pointer {...tableOfContent[5]} />
          <Checklist
            list={[
              "Index columns frequently used in WHERE filters, JOIN conditions, and ORDER BY clauses.",
              "Understand the trade-off: faster O(log n) reads come at the cost of extra RAM/disk and slower writes.",
              "Follow the Leftmost Prefix rule for composite indexes: Equality (=) columns first, Range (>, <) columns last.",
              "Use Covering Indexes (INCLUDE) for hot read queries and Partial Indexes to shrink index size in memory.",
              "Always verify real query plans with EXPLAIN ANALYZE instead of guessing whether an index is used.",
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
