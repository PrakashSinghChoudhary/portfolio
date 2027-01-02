"use client";
import { useState } from "react";
import Link from "next/link";
import CodeBlock from "@/components/CodeBlock";
import Reveal from "@/components/Reveal";

export type Post = {
  id: string;
  date: string;
  isoDate: string;
  tag: string;
  topicGroup: string;
  title: string;
  excerpt: string;
  read: string;
  href: string;
  featured?: boolean;
};

const POSTS: Post[] = [
  {
    id: "01",
    date: "NOV 12, 2026",
    isoDate: "2026-11-12",
    tag: "CREATIONAL PATTERNS",
    topicGroup: "Creational Patterns",
    title: "Singleton Pattern: Taming the Global Instance",
    excerpt:
      "How to implement thread-safe, reflection-proof singletons in Java, why global state creates testing nightmares, and how to refactor cleanly toward Dependency Injection.",
    read: "10 MIN",
    href: "/blog/system-design/creational-patterns/singleton",
    featured: true,
  },
  {
    id: "02",
    date: "NOV 12, 2026",
    isoDate: "2026-11-12",
    tag: "CREATIONAL PATTERNS",
    topicGroup: "Creational Patterns",
    title: "Factory Method: Decoupling Object Creation",
    excerpt:
      "Stop hardcoding 'new' in your business logic. Let creator subclasses and parameterized registry factories handle dynamic instantiations cleanly without tight coupling.",
    read: "12 MIN",
    href: "/blog/system-design/creational-patterns/factory-method",
  },
  {
    id: "03",
    date: "NOV 11, 2026",
    isoDate: "2026-11-11",
    tag: "SYSTEM DESIGN",
    topicGroup: "System Design",
    title: "Load Balancer: High-Availability Traffic Distribution",
    excerpt:
      "How Layer 4 and Layer 7 load balancers orchestrate incoming user requests across server fleets to prevent bottlenecks and eliminate single points of failure.",
    read: "13 MIN",
    href: "/blog/system-design/general/load-balancer",
  },
  {
    id: "04",
    date: "NOV 05, 2026",
    isoDate: "2026-11-05",
    tag: "SYSTEM DESIGN",
    topicGroup: "System Design",
    title: "API Gateway: The Architectural Shield",
    excerpt:
      "Centralizing authentication, rate limiting, request routing, and payload aggregation in front of monolithic and microservices backends.",
    read: "14 MIN",
    href: "/blog/system-design/general/api-gateway",
  },
  {
    id: "05",
    date: "NOV 07, 2026",
    isoDate: "2026-11-07",
    tag: "DISTRIBUTED SYSTEMS",
    topicGroup: "Distributed Systems",
    title: "CAP Theorem: Making Distributed Trade-Offs",
    excerpt:
      "When network partitions inevitably occur, who gets sacrificed: consistency or availability? Real-world analysis from MongoDB to Cassandra.",
    read: "09 MIN",
    href: "/blog/system-design/database/cap-theorem",
  },
  {
    id: "06",
    date: "NOV 20, 2026",
    isoDate: "2026-11-20",
    tag: "REACT",
    topicGroup: "React",
    title: "Understanding State & the useState Hook in React",
    excerpt:
      "A simple, visual guide to React state: why regular variables don't trigger re-renders, how useState works under the hood, updater functions, and avoiding common mutation traps.",
    read: "09 MIN",
    href: "/blog/react/use-state-hook",
  },
  {
    id: "07",
    date: "DEC 04, 2026",
    isoDate: "2026-12-04",
    tag: "SPRING BOOT",
    topicGroup: "Spring Boot",
    title: "Introduction to Spring Boot: From Spring Framework to First API",
    excerpt:
      "A simple, beginner-friendly guide to Spring Boot: why it exists, how it differs from the classic Spring Framework, auto-configuration and starters, and building your first REST endpoint.",
    read: "08 MIN",
    href: "/blog/spring-boot/introduction",
  },
  {
    id: "08",
    date: "DEC 04, 2026",
    isoDate: "2026-12-04",
    tag: "SPRING BOOT",
    topicGroup: "Spring Boot",
    title: "Spring Boot Project Setup & Folder Structure",
    excerpt:
      "Bootstrapping a Spring Boot REST API with start.spring.io, choosing Maven vs. Gradle, organizing packages cleanly, and avoiding component scanning 404 traps.",
    read: "09 MIN",
    href: "/blog/spring-boot/project-setup-and-folder-structure",
  },
  {
    id: "09",
    date: "DEC 04, 2026",
    isoDate: "2026-12-04",
    tag: "JAVA",
    topicGroup: "Java",
    title: "Classes in Java: Blueprints for Your Code",
    excerpt:
      "A beginner-friendly guide to Java classes using everyday analogies—learn fields, methods, constructors, and the 'this' keyword without the jargon.",
    read: "05 MIN",
    href: "/blog/java/classes",
  },
  {
    id: "10",
    date: "DEC 04, 2026",
    isoDate: "2026-12-04",
    tag: "JAVA",
    topicGroup: "Java",
    title: "Objects in Java: Bringing Classes to Life",
    excerpt:
      "Understand the difference between a class and an object, creating instances with 'new', using dot notation, and how object variables behave in memory.",
    read: "05 MIN",
    href: "/blog/java/objects",
  },
  {
    id: "11",
    date: "DEC 04, 2026",
    isoDate: "2026-12-04",
    tag: "JAVA",
    topicGroup: "Java",
    title: "The Four Pillars of OOP in Java (Made Simple)",
    excerpt:
      "A gentle, jargon-free walkthrough of Encapsulation, Abstraction, Inheritance, and Polymorphism in Java with real-world analogies and bite-sized examples.",
    read: "07 MIN",
    href: "/blog/java/oop-four-pillars",
  },
  {
    id: "12",
    date: "DEC 05, 2026",
    isoDate: "2026-12-05",
    tag: "JAVA",
    topicGroup: "Java",
    title: "Encapsulation",
    excerpt:
      "An easy-to-follow guide to encapsulation: hiding data with private fields, protecting and validating data and ensuring that a class can guarantee its own correctness, so no other code has to know how to keep it valid.",
    read: "06 MIN",
    href: "/blog/java/encapsulation",
  },
  {
    id: "13",
    date: "DEC 04, 2026",
    isoDate: "2026-12-04",
    tag: "JAVA",
    topicGroup: "Java",
    title: "Abstraction",
    excerpt:
      "Understand how abstract classes and interfaces hide complexity, when to choose each one, multiple interface implementation, and how Spring Boot relies on interfaces.",
    read: "09 MIN",
    href: "/blog/java/abstraction",
  },
  {
    id: "14",
    date: "DEC 04, 2026",
    isoDate: "2026-12-04",
    tag: "JAVA",
    topicGroup: "Java",
    title: "Inheritance in Java: Reusing & Extending Behavior",
    excerpt:
      "Learn extends, constructor chaining with super(), method overriding with @Override, the Object base class, final classes, and when to prefer composition.",
    read: "09 MIN",
    href: "/blog/java/inheritance",
  },
  {
    id: "15",
    date: "DEC 04, 2026",
    isoDate: "2026-12-04",
    tag: "JAVA",
    topicGroup: "Java",
    title: "Polymorphism in Java: Compile-Time vs. Runtime",
    excerpt:
      "Learn method overloading vs. method overriding, dynamic method dispatch, upcasting and safe instanceof downcasting, and replacing brittle if/else chains.",
    read: "09 MIN",
    href: "/blog/java/polymorphism",
  },
  {
    id: "16",
    date: "DEC 06, 2026",
    isoDate: "2026-12-06",
    tag: "JAVA",
    topicGroup: "Java",
    title: "Interfaces in Java: Contracts, Default Methods & Lambdas",
    excerpt:
      "A complete guide to Java interfaces: contract rules, multiple inheritance, default/static/private methods, resolving diamond conflicts, functional interfaces, and sealed types.",
    read: "09 MIN",
    href: "/blog/java/interfaces",
  },
  {
    id: "17",
    date: "DEC 06, 2026",
    isoDate: "2026-12-06",
    tag: "STRUCTURAL PATTERNS",
    topicGroup: "Structural Patterns",
    title: "Adapter Pattern in Java: Bridging Incompatible Interfaces",
    excerpt:
      "Connect incompatible legacy classes and third-party SDKs cleanly using the Object Adapter pattern in Java without modifying your core business logic.",
    read: "07 MIN",
    href: "/blog/system-design/structural-patterns/adapter",
  },
  {
    id: "18",
    date: "DEC 08, 2026",
    isoDate: "2026-12-08",
    tag: "DSA",
    topicGroup: "Data Structures & Algorithms",
    title: "Big O Notation: Time, Space & Bounds",
    excerpt:
      "Learn how to compare algorithms mathematically using Time and Space Complexity—plus visual breakdowns of Omega (Ω), Theta (Θ), and why Big O always means worst case.",
    read: "08 MIN",
    href: "/blog/data-structures-and-algorithms/big-o",
  },
  {
    id: "19",
    date: "DEC 08, 2026",
    isoDate: "2026-12-08",
    tag: "DSA",
    topicGroup: "Data Structures & Algorithms",
    title: "Big O: O(n) Linear Time Explained Simply",
    excerpt:
      "Your first Big O notation made easy: trace a simple printItems(10) Java loop and see why O(n) always forms a straight proportional line on a graph.",
    read: "04 MIN",
    href: "/blog/data-structures-and-algorithms/o-n",
  },
  {
    id: "20",
    date: "DEC 08, 2026",
    isoDate: "2026-12-08",
    tag: "DSA",
    topicGroup: "Data Structures & Algorithms",
    title: "Big O: Drop Constants Explained Simply",
    excerpt:
      "Why two sequential for-loops running n + n = 2n operations still simplify to O(n) in Big O notation, explained with simple Java examples and graphs.",
    read: "04 MIN",
    href: "/blog/data-structures-and-algorithms/drop-constants",
  },
  {
    id: "21",
    date: "DEC 08, 2026",
    isoDate: "2026-12-08",
    tag: "DSA",
    topicGroup: "Data Structures & Algorithms",
    title: "Big O: O(n²) Quadratic Time Explained Simply",
    excerpt:
      "See how nested Java loops multiply to O(n²), printing 100 lines for n = 10, and why flattening O(n²) down to O(n) is a huge speedup.",
    read: "04 MIN",
    href: "/blog/data-structures-and-algorithms/o-n-squared",
  },
  {
    id: "22",
    date: "DEC 08, 2026",
    isoDate: "2026-12-08",
    tag: "DSA",
    topicGroup: "Data Structures & Algorithms",
    title: "Big O: Drop Non-Dominants Explained Simply",
    excerpt:
      "Why O(n² + n) simplifies straight to O(n²)—trace nested loops plus a standalone loop in Java and see why smaller terms become irrelevant.",
    read: "04 MIN",
    href: "/blog/data-structures-and-algorithms/drop-non-dominants",
  },
  {
    id: "23",
    date: "DEC 08, 2026",
    isoDate: "2026-12-08",
    tag: "DSA",
    topicGroup: "Data Structures & Algorithms",
    title: "Big O: O(1) Constant Time Explained Simply",
    excerpt:
      "Discover O(1)—the fastest Big O complexity. See how addItems(n) stays constant from 10 to 1 billion, why O(2) simplifies to O(1), and how O(1) looks on a graph.",
    read: "04 MIN",
    href: "/blog/data-structures-and-algorithms/o-1",
  },
  {
    id: "24",
    date: "DEC 08, 2026",
    isoDate: "2026-12-08",
    tag: "DSA",
    topicGroup: "Data Structures & Algorithms",
    title: "Big O: O(log n) Logarithmic Time Explained Simply",
    excerpt:
      "Learn why O(log n) is so fast—cut sorted arrays in half to search 8 items in 3 steps or 2+ billion items in just 31 steps, plus Binary Search in Java.",
    read: "05 MIN",
    href: "/blog/data-structures-and-algorithms/o-log-n",
  },
  {
    id: "25",
    date: "DEC 08, 2026",
    isoDate: "2026-12-08",
    tag: "DSA",
    topicGroup: "Data Structures & Algorithms",
    title: "Big O: Different Terms for Inputs",
    excerpt:
      "Avoid the classic interview gotcha: why loops over two independent inputs (a and b) stay O(a + b) or O(a * b) instead of simplifying to O(n) or O(n²).",
    read: "04 MIN",
    href: "/blog/data-structures-and-algorithms/different-terms-for-inputs",
  },
  {
    id: "26",
    date: "DEC 09, 2026",
    isoDate: "2026-12-09",
    tag: "DSA",
    topicGroup: "Data Structures & Algorithms",
    title: "LinkedList in Java: Structure, Operations & Full Class",
    excerpt:
      "Build a complete Singly LinkedList from scratch in Java with append, prepend, removeFirst, removeLast, get, set, insert, remove, and in-place reverse.",
    read: "10 MIN",
    href: "/blog/data-structures-and-algorithms/linked-list",
  },
  {
    id: "27",
    date: "DEC 10, 2026",
    isoDate: "2026-12-10",
    tag: "SYSTEM DESIGN",
    topicGroup: "System Design",
    title: "Database Indexing in System Design",
    excerpt:
      "How B-Tree indexes turn slow full-table scans into sub-millisecond lookups—covering clustered vs. secondary indexes, composite leftmost prefix rules, and write trade-offs.",
    read: "09 MIN",
    href: "/blog/system-design/database/database-indexing",
  },
  {
    id: "28",
    date: "DEC 13, 2026",
    isoDate: "2026-12-13",
    tag: "JAVA",
    topicGroup: "Java",
    title: "Variables & Data Types in Java",
    excerpt:
      "A beginner-friendly guide to storing data in Java: variables and final constants, all 8 primitive types, primitive vs. reference memory behavior, and safe type casting.",
    read: "06 MIN",
    href: "/blog/java/variables-and-data-types",
  },
  {
    id: "29",
    date: "DEC 13, 2026",
    isoDate: "2026-12-13",
    tag: "JAVA",
    topicGroup: "Java",
    title: "Introduction to Java: How It Works & Your First Program",
    excerpt:
      "A simple starting guide to Java: why companies rely on it, what JDK, JRE, and JVM actually mean, and how to compile and run your first HelloWorld program.",
    read: "05 MIN",
    href: "/blog/java/introduction",
  },
  {
    id: "30",
    date: "DEC 13, 2026",
    isoDate: "2026-12-13",
    tag: "JAVA",
    topicGroup: "Java",
    title: "JVM Architecture & How It Works",
    excerpt:
      "A clear, complete guide to the Java Virtual Machine: how ClassLoaders load and verify bytecode, how Heap, Metaspace, and Stack memory work, and how the JIT compiler and GC execute code.",
    read: "09 MIN",
    href: "/blog/java/jvm-architecture",
  },
  {
    id: "31",
    date: "DEC 13, 2026",
    isoDate: "2026-12-13",
    tag: "DSA",
    topicGroup: "Data Structures & Algorithms",
    title: "Arrays in Data Structures: Memory, Operations & ArrayList",
    excerpt:
      "Understand why arrays power nearly every software system: contiguous memory, O(1) random access, shifting costs on insert/delete, and how Java ArrayList resizes dynamically.",
    read: "07 MIN",
    href: "/blog/data-structures-and-algorithms/arrays",
  },
  {
    id: "32",
    date: "DEC 13, 2026",
    isoDate: "2026-12-13",
    tag: "DSA",
    topicGroup: "Data Structures & Algorithms",
    title: "Stack in Java: LIFO, Implementation & ArrayDeque",
    excerpt:
      "Learn how the Stack data structure works under the hood, build a linked Stack from scratch in Java with push, pop, and peek, and use ArrayDeque cleanly.",
    read: "06 MIN",
    href: "/blog/data-structures-and-algorithms/stack",
  },
  {
    id: "33",
    date: "DEC 13, 2026",
    isoDate: "2026-12-13",
    tag: "DSA",
    topicGroup: "Data Structures & Algorithms",
    title: "Queue in Java: FIFO, Linked Implementation & ArrayDeque",
    excerpt:
      "Understand how Queues guarantee First-In, First-Out ordering in O(1) time with first and last pointers, build a Queue from scratch, and use Java's Queue interface.",
    read: "06 MIN",
    href: "/blog/data-structures-and-algorithms/queue",
  },
  {
    id: "34",
    date: "DEC 13, 2026",
    isoDate: "2026-12-13",
    tag: "JAVA",
    topicGroup: "Java",
    title: "JDK, JRE & JVM: How Java Really Runs Your Code",
    excerpt:
      "See how the JDK, JRE, and JVM fit together, what javac compiles Hello.java into (0xCAFEBABE bytecode!), and why the JIT compiler makes Java faster as it runs.",
    read: "05 MIN",
    href: "/blog/java/jdk-jre-jvm",
  },
  {
    id: "35",
    date: "DEC 14, 2026",
    isoDate: "2026-12-14",
    tag: "DSA • LEETCODE",
    topicGroup: "Data Structures & Algorithms",
    title: "Invert Binary Tree with Recursion in Java (Animated)",
    excerpt:
      "Watch step-by-step how recursive DFS flips a binary tree left-to-right in real time—complete with an interactive node animation, live JVM Call Stack view, and Big O analysis.",
    read: "06 MIN",
    href: "/blog/data-structures-and-algorithms/invert-binary-tree",
  },
  {
    id: "36",
    date: "DEC 14, 2026",
    isoDate: "2026-12-14",
    tag: "DSA • LEETCODE",
    topicGroup: "Data Structures & Algorithms",
    title: "Maximum Depth of Binary Tree in Java (Animated)",
    excerpt:
      "Watch how DFS bubbles heights up from null leaves to compute 1 + max(left, right) on a 12-node tree—plus iterative level-order BFS with a Queue.",
    read: "06 MIN",
    href: "/blog/data-structures-and-algorithms/maximum-depth-of-binary-tree",
  },
  {
    id: "37",
    date: "DEC 14, 2026",
    isoDate: "2026-12-14",
    tag: "DSA",
    topicGroup: "Data Structures & Algorithms",
    title: "Trees & Binary Search Trees (BST) in Java",
    excerpt:
      "Understand how Tree data structures organize hierarchical data: root, leaves, Binary Search Trees, O(log n) lookup, insert/contains Java code, and BFS vs. DFS traversals.",
    read: "08 MIN",
    href: "/blog/data-structures-and-algorithms/tree",
  },
  {
    id: "38",
    date: "DEC 14, 2026",
    isoDate: "2026-12-14",
    tag: "DSA • LEETCODE",
    topicGroup: "Data Structures & Algorithms",
    title: "Same Tree in Java: Lockstep Recursion & BFS (Animated)",
    excerpt:
      "Watch two tree cursors compare structure and values side by side in lockstep—toggle between a full match (true) and early-exit mismatch short-circuiting (false).",
    read: "06 MIN",
    href: "/blog/data-structures-and-algorithms/same-tree",
  },
  {
    id: "39",
    date: "DEC 29, 2026",
    isoDate: "2026-12-29",
    tag: "DSA",
    topicGroup: "Data Structures & Algorithms",
    title: "Trie (Prefix Tree) in Java: Visual Guide & Full Implementation",
    excerpt:
      "Build a complete Trie from scratch in Java (insert, search, startsWith, autocomplete, delete) with interactive animations, a live playground, and memory diagrams.",
    read: "09 MIN",
    href: "/blog/data-structures-and-algorithms/trie",
  },
  {
    id: "40",
    date: "DEC 29, 2026",
    isoDate: "2026-12-29",
    tag: "DSA • LEETCODE",
    topicGroup: "Data Structures & Algorithms",
    title: "Implement Trie (Prefix Tree) in Java — LeetCode #208 (Animated)",
    excerpt:
      "Step through LeetCode #208's official 'apple' / 'app' test sequence with an interactive animation, clean shared findNode() helper, and O(L) analysis.",
    read: "06 MIN",
    href: "/blog/data-structures-and-algorithms/implement-trie-prefix-tree",
  },
  {
    id: "41",
    date: "DEC 29, 2026",
    isoDate: "2026-12-29",
    tag: "DSA • LEETCODE",
    topicGroup: "Data Structures & Algorithms",
    title: "Design Add & Search Words Data Structure in Java — LeetCode #211 (Animated)",
    excerpt:
      "Solve LeetCode #211 by combining a Trie with backtracking DFS for '.' wildcards—featuring an animated backtracking trace and full WordDictionary.java solution.",
    read: "06 MIN",
    href: "/blog/data-structures-and-algorithms/design-add-and-search-words-data-structure",
  },
  {
    id: "42",
    date: "JAN 02, 2027",
    isoDate: "2027-01-02",
    tag: "DSA • LEETCODE",
    topicGroup: "Data Structures & Algorithms",
    title: "Top K Frequent Elements in Java — LeetCode #347 (Visual Guide)",
    excerpt:
      "Step visually through HashMap frequency counting, {freq, num} list packing, descending comparator sorting, and top-k extraction in Java.",
    read: "06 MIN",
    href: "/blog/data-structures-and-algorithms/top-k-frequent-elements",
  },
];

const TOPICS = [
  { name: "All", count: 42 },
  { name: "Creational Patterns", count: 2 },
  { name: "Structural Patterns", count: 1 },
  { name: "System Design", count: 3 },
  { name: "Distributed Systems", count: 1 },
  { name: "React", count: 1 },
  { name: "Spring Boot", count: 2 },
  { name: "Java", count: 12 },
  { name: "Data Structures & Algorithms", count: 20 },
];

const SINGLETON_HERO_CODE = `public class DatabaseConnectionPool {
  private static volatile DatabaseConnectionPool instance;
  private final String poolId;
  private int activeConnections = 0;

  private DatabaseConnectionPool() {
    this.poolId = java.util.UUID.randomUUID().toString().substring(0, 7);
  }

  public static DatabaseConnectionPool getInstance() {
    if (instance == null) {
      synchronized (DatabaseConnectionPool.class) {
        if (instance == null) {
          instance = new DatabaseConnectionPool();
        }
      }
    }
    return instance;
  }

  public String query(String sql) {
    activeConnections++;
    return "OK (pool=" + poolId + ")";
  }
}

DatabaseConnectionPool db1 = DatabaseConnectionPool.getInstance();
DatabaseConnectionPool db2 = DatabaseConnectionPool.getInstance();
System.out.println(db1 == db2); // Output: true`;

const SIDEBAR_SNIPPET_CODE = `enum Provider { STRIPE, PAYPAL }

Map<Provider, Supplier<PaymentProcessor>> registry = new EnumMap<>(Provider.class);

registry.put(Provider.STRIPE, StripeProcessor::new);
registry.put(Provider.PAYPAL, PayPalProcessor::new);

public PaymentProcessor getProcessor(Provider provider) {
  Supplier<PaymentProcessor> factory = registry.get(provider);
  if (factory == null) {
    throw new IllegalArgumentException("Unsupported: " + provider);
  }
  return factory.get();
}`;

export default function BlogPage() {
  const [activeTopic, setActiveTopic] = useState("All");

  const featured = POSTS.find((p) => p.featured)!;

  const postsToShow =
    activeTopic === "All"
      ? POSTS.filter((p) => !p.featured)
      : POSTS.filter(
        (p) => p.topicGroup.toLowerCase() === activeTopic.toLowerCase()
      );

  return (
    <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-12">
      {/* FEATURED HERO SECTION */}
      <section className="grid grid-cols-12 gap-0 border-b pb-16 pt-10 md:pt-16 lg:pt-[72px] border-(--border)">
        {/* Left Meta & Headline */}
        <div className="col-span-12 lg:col-span-5 lg:pr-12">
          <Reveal delay={40}>
            <div className="flex flex-wrap items-center gap-3 text-[11px] font-mono tracking-[0.1em] text-(--text-3)">
              <span className="inline-flex items-center gap-2 rounded-full border border-(--border-strong) bg-(--bg-2) px-2.5 py-[3px] text-[10px] font-medium tracking-[0.08em] text-(--text)">
                <span className="h-1.5 w-1.5 rounded-full bg-(--text)" />
                FEATURED ARTICLE
              </span>
              <span>{featured.date}</span>
              <span className="h-[1px] w-6 bg-(--border-strong)" />
              <span className="text-(--text-2)">{featured.read}</span>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <h1 className="mt-6 text-[36px] font-semibold leading-[1.05] tracking-[-0.03em] md:text-[46px] lg:text-[50px] text-(--text)">
              <Link
                href={featured.href}
                className="hover:underline underline-offset-4 transition-all"
              >
                {featured.title}
              </Link>
            </h1>
          </Reveal>

          <Reveal delay={160}>
            <p className="mt-5 text-[15px] leading-[1.65] text-(--text-2) md:text-[16px]">
              {featured.excerpt}
            </p>
          </Reveal>

          <Reveal delay={220}>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href={featured.href}
                className="group inline-flex h-[36px] items-center gap-2 rounded-full bg-(--text) px-5 text-[12px] font-medium tracking-[-0.01em] text-(--bg) transition-opacity hover:opacity-90"
              >
                Read Full Article
                <span className="transition-transform group-hover:translate-x-[2px]">
                  →
                </span>
              </Link>
              <span className="text-[11px] font-mono tracking-[0.08em] text-(--text-3)">
                {featured.tag}
              </span>
            </div>
          </Reveal>

          <Reveal delay={280}>
            <div className="mt-12 hidden lg:flex items-center gap-2 text-[11px] font-mono text-(--text-3)">
              <div className="h-px w-12 bg-(--border-strong)" />
              SCROLL FOR ARCHIVE
            </div>
          </Reveal>
        </div>

        {/* Right Code Block */}
        <div className="col-span-12 mt-10 lg:col-span-7 lg:mt-0 lg:pl-8">
          <Reveal delay={120}>
            <CodeBlock
              filename="DatabaseConnectionPool.java"
              langLabel="Java"
              code={SINGLETON_HERO_CODE}
              className="my-0 shadow-xs"
            />
          </Reveal>
        </div>
      </section>

      {/* MAIN CONTENT + SIDEBAR */}
      <div className="grid grid-cols-12 gap-0">
        {/* Main Article List */}
        <main
          id="writing"
          className="col-span-12 lg:col-span-8 lg:border-r lg:pr-10 border-(--border)"
        >
          {/* List Header */}
          <Reveal delay={0}>
            <div className="flex items-center justify-between border-b py-6 border-(--border)">
              <div className="flex items-center gap-3">
                <h2 className="text-[13px] font-semibold tracking-[0.08em] uppercase">
                  Articles &amp; Essays
                </h2>
                <span className="text-[11px] font-mono text-(--text-3)">
                  / {postsToShow.length} {postsToShow.length === 1 ? "POST" : "POSTS"}
                </span>
              </div>
              <div className="hidden items-center gap-2 md:flex text-[11px] font-mono text-(--text-3)">
                <span>SORT:</span>
                <span className="text-(--text) underline decoration-(--border-strong) underline-offset-4">
                  CHRONOLOGICAL
                </span>
              </div>
            </div>
          </Reveal>

          {/* Article List Items */}
          <div className="divide-y border-(--border)">
            {postsToShow.map((post, idx) => (
              <Reveal key={post.id} delay={idx * 50}>
                <article
                  className="group relative flex gap-6 py-8 md:gap-8 md:py-10 transition-colors hover:bg-(--bg-2)/60 -mx-3 px-3 md:-mx-4 md:px-4 lg:-mx-6 lg:px-6 rounded-xl"
                >
                  {/* Desktop Meta Column */}
                  <div className="hidden shrink-0 flex-col items-start gap-1 pt-1 md:flex w-[100px]">
                    <span className="text-[10px] font-mono tracking-[0.08em] text-(--text-3)">
                      {post.id}
                    </span>
                    <span className="text-[11px] font-mono leading-[1.2] text-(--text-3)">
                      {post.date}
                    </span>
                  </div>

                  {/* Article Content */}
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex h-[20px] items-center rounded-sm border bg-(--bg) px-2 text-[10px] font-medium tracking-[0.08em] text-(--text-2) border-(--border)">
                        {post.tag}
                      </span>
                      <span className="text-[11px] font-mono text-(--text-3) md:hidden">
                        {post.date} • {post.read}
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

                    <p className="mt-2.5 max-w-[56ch] text-[14px] leading-[1.65] text-(--text-2)">
                      {post.excerpt}
                    </p>

                    <div className="mt-4 flex items-center gap-2 text-[11px] font-mono text-(--text-3)">
                      <span className="inline-block h-px w-6 bg-(--border-strong) group-hover:w-10 group-hover:bg-(--text) transition-all" />
                      <Link
                        href={post.href}
                        className="group-hover:text-(--text) transition-colors flex items-center gap-1 font-medium text-(--text-2)"
                      >
                        READ ARTICLE →
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          {/* Bottom Archive Nav */}
          <Reveal delay={0}>
            <div className="flex items-center justify-between border-y py-6 text-[11px] font-mono border-(--border)">
              <span className="text-(--text-3)">ENGINEERING ARCHIVE</span>
              <div className="flex gap-4">
                <a
                  href="#writing"
                  className="hover:text-(--text) hover:underline underline-offset-4"
                >
                  TOP OF ARCHIVE ↑
                </a>
                <Link
                  href="/"
                  className="hover:text-(--text) hover:underline underline-offset-4"
                >
                  HOME PORTFOLIO →
                </Link>
              </div>
            </div>
          </Reveal>
        </main>

        {/* Sidebar */}
        <aside
          id="about"
          className="col-span-12 lg:col-span-4 lg:pl-10 pt-10 lg:pt-0"
        >
          <div className="lg:sticky lg:top-[80px]">
            {/* Author / Engineering Profile */}
            <Reveal delay={40}>
              <div className="border-b py-8 border-(--border)">
                <div className="flex items-start gap-4">
                  <div className="h-10 w-10 shrink-0 rounded-full border-2 border-(--text) bg-(--bg-2) flex items-center justify-center font-mono text-[13px] font-bold text-(--text)">
                    P
                  </div>
                  <div>
                    <h4 className="text-[14px] font-semibold tracking-[-0.01em] text-(--text)">
                      Prakash Choudhary
                    </h4>
                    <p className="mt-1 font-mono text-[11px] text-(--text-2)">
                      Senior Full-Stack Engineer
                    </p>
                    <p className="mt-2.5 max-w-[30ch] text-[13px] leading-[1.6] text-(--text-2)">
                      Notes on distributed systems, design patterns, and full-stack software architecture with React, TypeScript, and Express.js.
                    </p>
                    <div className="mt-3 flex gap-2 font-mono text-[11px]">
                      <a
                        href="https://github.com/PrakashSinghChoudhary"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline underline-offset-4 decoration-(--border-strong) hover:text-(--text) transition-colors"
                      >
                        GITHUB
                      </a>
                      <span className="text-(--border-strong)">/</span>
                      <Link
                        href="/"
                        className="underline underline-offset-4 decoration-(--border-strong) hover:text-(--text) transition-colors"
                      >
                        PORTFOLIO
                      </Link>
                      <span className="text-(--border-strong)">/</span>
                      <a
                        href="/Prakash_Singh_Choudhary_Resume.pdf"
                        download="Prakash_Singh_Choudhary_Resume.pdf"
                        className="underline underline-offset-4 decoration-(--border-strong) hover:text-(--text) transition-colors"
                      >
                        RESUME
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Topic Filter Pills */}
            <Reveal delay={100}>
              <div className="border-b py-8 border-(--border)">
                <h4 className="text-[11px] font-semibold tracking-[0.12em] uppercase text-(--text-3)">
                  TOPICS
                </h4>
                <div className="mt-4 flex flex-wrap gap-2">
                  {TOPICS.map((t) => (
                    <button
                      key={t.name}
                      onClick={() => {
                        setActiveTopic(t.name);
                        document.getElementById("writing")?.scrollIntoView({
                          behavior: "smooth",
                          block: "start",
                        });
                      }}
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-[6px] text-[12px] font-[450] tracking-[-0.01em] transition-all cursor-pointer ${activeTopic === t.name
                        ? "bg-(--text) text-(--bg) border-(--text)"
                        : "bg-(--bg) text-(--text-2) border-(--border) hover:border-(--border-strong) hover:text-(--text)"
                        }`}
                    >
                      {t.name}
                      <span
                        className={`text-[10px] font-mono ${activeTopic === t.name
                          ? "text-(--bg)/80"
                          : "text-(--text-3)"
                          }`}
                      >
                        {t.count}
                      </span>
                    </button>
                  ))}
                </div>
                {activeTopic !== "All" && (
                  <div className="mt-3 text-[11px] font-mono text-(--text-3)">
                    Filtering by{" "}
                    <span className="text-(--text) font-medium">{activeTopic}</span> —{" "}
                    <button
                      onClick={() => setActiveTopic("All")}
                      className="underline underline-offset-4 hover:text-(--text) cursor-pointer"
                    >
                      show all
                    </button>
                  </div>
                )}
              </div>
            </Reveal>

            {/* Sidebar Latest Snippet */}
            <Reveal delay={160}>
              <div id="snippets" className="py-8">
                <div className="flex items-center justify-between">
                  <h4 className="text-[11px] font-semibold tracking-[0.12em] uppercase text-(--text-3)">
                    LATEST PATTERN SNIPPET
                  </h4>
                  <Link
                    href="/blog/system-design/creational-patterns/factory-method"
                    className="text-[10px] font-mono text-(--text-2) hover:text-(--text) hover:underline"
                  >
                    Factory Method →
                  </Link>
                </div>
                <CodeBlock
                  filename="PaymentRegistry.java"
                  langLabel="Java"
                  code={SIDEBAR_SNIPPET_CODE}
                  className="mt-4 mb-0"
                />
              </div>
            </Reveal>
          </div>
        </aside>
      </div>
    </div>
  );
}
