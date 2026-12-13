import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import Reveal from "@/components/Reveal";

type JavaPost = {
  id: string;
  date: string;
  tag: string;
  title: string;
  excerpt: string;
  read: string;
  href: string;
};

const JAVA_POSTS: JavaPost[] = [
  {
    id: "01",
    date: "DEC 13, 2026",
    tag: "FUNDAMENTALS",
    title: "Introduction to Java: How It Works & Your First Program",
    excerpt:
      "A simple starting guide to Java: why companies rely on it, what JDK, JRE, and JVM actually mean, and how to compile and run your first HelloWorld program.",
    read: "05 MIN",
    href: "/blog/java/introduction",
  },
  {
    id: "02",
    date: "DEC 13, 2026",
    tag: "FUNDAMENTALS",
    title: "Variables & Data Types in Java",
    excerpt:
      "A beginner-friendly guide to storing data in Java: variables and final constants, all 8 primitive types, primitive vs. reference memory behavior, and safe type casting.",
    read: "06 MIN",
    href: "/blog/java/variables-and-data-types",
  },
  {
    id: "03",
    date: "DEC 13, 2026",
    tag: "CORE RUNTIME",
    title: "JDK, JRE & JVM: How Java Really Runs Your Code",
    excerpt:
      "See how the JDK, JRE, and JVM fit together, what javac compiles Hello.java into (0xCAFEBABE bytecode!), and why the JIT compiler makes Java faster as it runs.",
    read: "05 MIN",
    href: "/blog/java/jdk-jre-jvm",
  },
  {
    id: "04",
    date: "DEC 13, 2026",
    tag: "INTERNALS",
    title: "JVM Architecture & How It Works",
    excerpt:
      "A clear, complete guide to the Java Virtual Machine: how ClassLoaders load and verify bytecode, how Heap, Metaspace, and Stack memory work, and how the JIT compiler and GC execute code.",
    read: "09 MIN",
    href: "/blog/java/jvm-architecture",
  },
  {
    id: "05",
    date: "DEC 04, 2026",
    tag: "OOP BASICS",
    title: "Classes in Java: Blueprints for Your Code",
    excerpt:
      "A beginner-friendly guide to Java classes using everyday analogies—learn fields, methods, constructors, and the 'this' keyword without the jargon.",
    read: "05 MIN",
    href: "/blog/java/classes",
  },
  {
    id: "06",
    date: "DEC 04, 2026",
    tag: "OOP BASICS",
    title: "Objects in Java: Bringing Classes to Life",
    excerpt:
      "Understand the difference between a class and an object, creating instances with 'new', using dot notation, and how object variables behave in memory.",
    read: "05 MIN",
    href: "/blog/java/objects",
  },
  {
    id: "07",
    date: "DEC 04, 2026",
    tag: "OOP OVERVIEW",
    title: "The Four Pillars of OOP in Java (Made Simple)",
    excerpt:
      "A gentle, jargon-free walkthrough of Encapsulation, Abstraction, Inheritance, and Polymorphism in Java with real-world analogies and bite-sized examples.",
    read: "07 MIN",
    href: "/blog/java/oop-four-pillars",
  },
  {
    id: "08",
    date: "DEC 05, 2026",
    tag: "OOP PILLAR 01",
    title: "Encapsulation",
    excerpt:
      "An easy-to-follow guide to encapsulation: hiding data with private fields, protecting and validating data, and ensuring that a class guarantees its own correctness.",
    read: "06 MIN",
    href: "/blog/java/encapsulation",
  },
  {
    id: "09",
    date: "DEC 04, 2026",
    tag: "OOP PILLAR 02",
    title: "Abstraction",
    excerpt:
      "Understand how abstract classes and interfaces hide complexity, when to choose each one, multiple interface implementation, and how Spring Boot relies on interfaces.",
    read: "09 MIN",
    href: "/blog/java/abstraction",
  },
  {
    id: "10",
    date: "DEC 04, 2026",
    tag: "OOP PILLAR 03",
    title: "Inheritance in Java: Reusing & Extending Behavior",
    excerpt:
      "Learn extends, constructor chaining with super(), method overriding with @Override, the Object base class, final classes, and when to prefer composition.",
    read: "09 MIN",
    href: "/blog/java/inheritance",
  },
  {
    id: "11",
    date: "DEC 04, 2026",
    tag: "OOP PILLAR 04",
    title: "Polymorphism in Java: Compile-Time vs. Runtime",
    excerpt:
      "Learn method overloading vs. method overriding, dynamic method dispatch, upcasting and safe instanceof downcasting, and replacing brittle if/else chains.",
    read: "09 MIN",
    href: "/blog/java/polymorphism",
  },
  {
    id: "12",
    date: "DEC 06, 2026",
    tag: "LANGUAGE FEATURE",
    title: "Interfaces in Java: Contracts, Default Methods & Lambdas",
    excerpt:
      "A complete guide to Java interfaces: contract rules, multiple inheritance, default/static/private methods, resolving diamond conflicts, functional interfaces, and sealed types.",
    read: "09 MIN",
    href: "/blog/java/interfaces",
  },
];

const breadcrumbs = [
  { link: "/blog", text: "Blog" },
  { link: "", text: "Java" },
];

export default function JavaBlogListPage() {
  return (
    <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-12 pb-20">
      {/* Header Section */}
      <section className="border-b pb-10 pt-8 md:pb-14 md:pt-10 lg:pt-12 border-(--border)">
        <Breadcrumb data={breadcrumbs} />
        <Reveal delay={40}>
          <div className="mt-8 max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-(--border-strong) bg-(--bg-2) px-3 py-1 text-[10px] font-mono tracking-[0.08em] text-(--text)">
              <span className="h-1.5 w-1.5 rounded-full bg-(--text)" />
              JAVA SERIES • {JAVA_POSTS.length} ARTICLES
            </div>
            <h1 className="mt-5 text-[34px] font-semibold leading-[1.08] tracking-[-0.03em] md:text-[46px] text-(--text)">
              Java Fundamentals &amp; OOP
            </h1>
            <p className="mt-4 text-[15px] leading-[1.65] text-(--text-2) md:text-[16px]">
              Step-by-step guides starting from how Java runs and core data types, all the way through
              Object-Oriented Programming, the Four Pillars, and modern Java interfaces.
            </p>
          </div>
        </Reveal>
      </section>

      {/* Ordered Article List */}
      <section className="mt-2">
        <div className="flex items-center justify-between border-b py-6 border-(--border)">
          <div className="flex items-center gap-3">
            <h2 className="text-[13px] font-semibold tracking-[0.08em] uppercase text-(--text)">
              Reading Order
            </h2>
            <span className="text-[11px] font-mono text-(--text-3)">
              / {JAVA_POSTS.length} LESSONS
            </span>
          </div>
          <span className="hidden md:inline text-[11px] font-mono text-(--text-3)">
            START FROM 01 →
          </span>
        </div>

        <div className="divide-y border-(--border)">
          {JAVA_POSTS.map((post, idx) => (
            <Reveal key={post.id} delay={idx * 40}>
              <article className="group relative flex gap-6 py-8 md:gap-8 md:py-9 transition-colors hover:bg-(--bg-2)/60 -mx-3 px-3 md:-mx-4 md:px-4 lg:-mx-6 lg:px-6 rounded-xl">
                <div className="hidden shrink-0 flex-col items-start gap-1 pt-1 md:flex w-[110px]">
                  <span className="text-[11px] font-mono font-semibold tracking-[0.08em] text-(--text)">
                    {post.id}
                  </span>
                  <span className="text-[11px] font-mono leading-[1.2] text-(--text-3)">
                    {post.date}
                  </span>
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex h-[20px] items-center rounded-sm border bg-(--bg) px-2 text-[10px] font-medium tracking-[0.08em] text-(--text-2) border-(--border)">
                      {post.tag}
                    </span>
                    <span className="text-[11px] font-mono text-(--text-3) md:hidden">
                      {post.id} • {post.date} • {post.read}
                    </span>
                    <span className="hidden text-[11px] font-mono text-(--text-3) md:inline">
                      {post.read}
                    </span>
                  </div>

                  <h3 className="mt-3 text-[20px] font-semibold leading-[1.2] tracking-[-0.02em] md:text-[22px] text-(--text)">
                    <Link
                      href={post.href}
                      className="hover:underline underline-offset-4 transition-all"
                    >
                      {post.title}
                    </Link>
                  </h3>

                  <p className="mt-2.5 max-w-[65ch] text-[14px] leading-[1.65] text-(--text-2)">
                    {post.excerpt}
                  </p>

                  <div className="mt-4 flex items-center gap-2 text-[11px] font-mono text-(--text-3)">
                    <span className="inline-block h-px w-6 bg-(--border-strong) group-hover:w-10 group-hover:bg-(--text) transition-all" />
                    <Link
                      href={post.href}
                      className="group-hover:text-(--text) transition-colors flex items-center gap-1 font-medium text-(--text-2)"
                    >
                      READ LESSON →
                    </Link>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="flex items-center justify-between border-y py-6 text-[11px] font-mono border-(--border)">
          <Link
            href="/blog"
            className="text-(--text-2) hover:text-(--text) hover:underline underline-offset-4"
          >
            ← BACK TO ALL BLOGS
          </Link>
          <Link
            href="/blog/java/introduction"
            className="text-(--text) hover:underline underline-offset-4"
          >
            START WITH LESSON 01 →
          </Link>
        </div>
      </section>
    </div>
  );
}
