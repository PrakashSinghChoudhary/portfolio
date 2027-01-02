import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import Reveal from "@/components/Reveal";

type DsaPost = {
  id: string;
  date: string;
  tag: string;
  title: string;
  excerpt: string;
  read: string;
  href: string;
};

type DsaSection = {
  id: string;
  num: string;
  title: string;
  subtitle: string;
  emptyMessage?: string;
  posts: DsaPost[];
};

const BIG_O_POSTS: DsaPost[] = [
  {
    id: "01",
    date: "DEC 08, 2026",
    tag: "FOUNDATION",
    title: "Big O Notation: Time, Space & Bounds",
    excerpt:
      "Learn how to compare algorithms mathematically using Time and Space Complexity—plus visual breakdowns of Omega (Ω), Theta (Θ), and why Big O always means worst case.",
    read: "08 MIN",
    href: "/blog/data-structures-and-algorithms/big-o",
  },
  {
    id: "02",
    date: "DEC 08, 2026",
    tag: "LINEAR TIME",
    title: "Big O: O(n) Linear Time Explained Simply",
    excerpt:
      "Your first Big O notation made easy: trace a simple printItems(10) Java loop and see why O(n) always forms a straight proportional line on a graph.",
    read: "04 MIN",
    href: "/blog/data-structures-and-algorithms/o-n",
  },
  {
    id: "03",
    date: "DEC 08, 2026",
    tag: "SIMPLIFICATION",
    title: "Big O: Drop Constants Explained Simply",
    excerpt:
      "Why two sequential for-loops running n + n = 2n operations still simplify to O(n) in Big O notation, explained with simple Java examples and graphs.",
    read: "04 MIN",
    href: "/blog/data-structures-and-algorithms/drop-constants",
  },
  {
    id: "04",
    date: "DEC 08, 2026",
    tag: "QUADRATIC TIME",
    title: "Big O: O(n²) Quadratic Time Explained Simply",
    excerpt:
      "See how nested Java loops multiply to O(n²), printing 100 lines for n = 10, and why flattening O(n²) down to O(n) is a huge speedup.",
    read: "04 MIN",
    href: "/blog/data-structures-and-algorithms/o-n-squared",
  },
  {
    id: "05",
    date: "DEC 08, 2026",
    tag: "SIMPLIFICATION",
    title: "Big O: Drop Non-Dominants Explained Simply",
    excerpt:
      "Why O(n² + n) simplifies straight to O(n²)—trace nested loops plus a standalone loop in Java and see why smaller terms become irrelevant.",
    read: "04 MIN",
    href: "/blog/data-structures-and-algorithms/drop-non-dominants",
  },
  {
    id: "06",
    date: "DEC 08, 2026",
    tag: "CONSTANT TIME",
    title: "Big O: O(1) Constant Time Explained Simply",
    excerpt:
      "Discover O(1)—the fastest Big O complexity. See how addItems(n) stays constant from 10 to 1 billion, why O(2) simplifies to O(1), and how O(1) looks on a graph.",
    read: "04 MIN",
    href: "/blog/data-structures-and-algorithms/o-1",
  },
  {
    id: "07",
    date: "DEC 08, 2026",
    tag: "LOGARITHMIC TIME",
    title: "Big O: O(log n) Logarithmic Time Explained Simply",
    excerpt:
      "Learn why O(log n) is so fast—cut sorted arrays in half to search 8 items in 3 steps or 2+ billion items in just 31 steps, plus Binary Search in Java.",
    read: "05 MIN",
    href: "/blog/data-structures-and-algorithms/o-log-n",
  },
  {
    id: "08",
    date: "DEC 08, 2026",
    tag: "MULTI-INPUTS",
    title: "Big O: Different Terms for Inputs",
    excerpt:
      "Avoid the classic gotcha: why loops over two independent inputs (a and b) stay O(a + b) or O(a * b) instead of simplifying to O(n) or O(n²).",
    read: "04 MIN",
    href: "/blog/data-structures-and-algorithms/different-terms-for-inputs",
  },
];

const DATA_STRUCTURES_POSTS: DsaPost[] = [
  {
    id: "01",
    date: "DEC 13, 2026",
    tag: "LINEAR STRUCTURE",
    title: "Arrays in Data Structures: Memory, Operations & ArrayList",
    excerpt:
      "Understand why arrays power nearly every software system: contiguous memory, O(1) random access, shifting costs on insert/delete, and how Java ArrayList resizes dynamically.",
    read: "07 MIN",
    href: "/blog/data-structures-and-algorithms/arrays",
  },
  {
    id: "02",
    date: "DEC 09, 2026",
    tag: "LINEAR STRUCTURE",
    title: "LinkedList in Java: Structure, Operations & Full Class",
    excerpt:
      "Build a complete Singly LinkedList from scratch in Java with append, prepend, removeFirst, removeLast, get, set, insert, remove, and in-place reverse.",
    read: "10 MIN",
    href: "/blog/data-structures-and-algorithms/linked-list",
  },
  {
    id: "03",
    date: "DEC 13, 2026",
    tag: "LIFO STRUCTURE",
    title: "Stack in Java: LIFO, Implementation & ArrayDeque",
    excerpt:
      "Learn how the Stack data structure works under the hood, build a linked Stack from scratch in Java with push, pop, and peek, and use ArrayDeque cleanly.",
    read: "06 MIN",
    href: "/blog/data-structures-and-algorithms/stack",
  },
  {
    id: "04",
    date: "DEC 13, 2026",
    tag: "FIFO STRUCTURE",
    title: "Queue in Java: FIFO, Linked Implementation & ArrayDeque",
    excerpt:
      "Understand how Queues guarantee First-In, First-Out ordering in O(1) time with first and last pointers, build a Queue from scratch, and use Java's Queue interface.",
    read: "06 MIN",
    href: "/blog/data-structures-and-algorithms/queue",
  },
  {
    id: "05",
    date: "DEC 14, 2026",
    tag: "HIERARCHICAL • BST",
    title: "Trees & Binary Search Trees (BST) in Java",
    excerpt:
      "Understand how Tree data structures organize hierarchical data: root, leaves, Binary Search Trees, O(log n) lookup, insert/contains Java code, and BFS vs. DFS traversals.",
    read: "08 MIN",
    href: "/blog/data-structures-and-algorithms/tree",
  },
  {
    id: "06",
    date: "DEC 29, 2026",
    tag: "PREFIX TREE",
    title: "Trie (Prefix Tree) in Java: Visual Guide & Full Implementation",
    excerpt:
      "Build a complete Trie from scratch in Java (insert, search, startsWith, autocomplete, delete) with interactive animations, a live playground, and memory diagrams.",
    read: "09 MIN",
    href: "/blog/data-structures-and-algorithms/trie",
  },
];

const LEETCODE_POSTS: DsaPost[] = [
  {
    id: "01",
    date: "DEC 14, 2026",
    tag: "LEETCODE #226 • EASY",
    title: "Invert Binary Tree with Recursion in Java (Animated)",
    excerpt:
      "Watch step-by-step how recursive DFS flips a binary tree left-to-right in real time—complete with an interactive node animation, live JVM Call Stack view, and Big O analysis.",
    read: "06 MIN",
    href: "/blog/data-structures-and-algorithms/invert-binary-tree",
  },
  {
    id: "02",
    date: "DEC 14, 2026",
    tag: "LEETCODE #104 • EASY",
    title: "Maximum Depth of Binary Tree in Java (Animated)",
    excerpt:
      "Watch how DFS bubbles heights up from null leaves to compute 1 + max(left, right) on a 12-node tree—plus iterative level-order BFS with a Queue.",
    read: "06 MIN",
    href: "/blog/data-structures-and-algorithms/maximum-depth-of-binary-tree",
  },
  {
    id: "03",
    date: "DEC 14, 2026",
    tag: "LEETCODE #100 • EASY",
    title: "Same Tree in Java: Lockstep Recursion & BFS (Animated)",
    excerpt:
      "Watch two tree cursors compare structure and values side by side in lockstep—toggle between a full match (true) and early-exit mismatch short-circuiting (false).",
    read: "06 MIN",
    href: "/blog/data-structures-and-algorithms/same-tree",
  },
  {
    id: "04",
    date: "DEC 29, 2026",
    tag: "LEETCODE #208 • MEDIUM",
    title: "Implement Trie (Prefix Tree) in Java (Animated)",
    excerpt:
      "Step through LeetCode #208's official 'apple' / 'app' test sequence with an interactive animation, clean shared findNode() helper, and O(L) analysis.",
    read: "06 MIN",
    href: "/blog/data-structures-and-algorithms/implement-trie-prefix-tree",
  },
  {
    id: "05",
    date: "DEC 29, 2026",
    tag: "LEETCODE #211 • MEDIUM",
    title: "Design Add & Search Words Data Structure in Java (Animated)",
    excerpt:
      "Solve LeetCode #211 by combining a Trie with backtracking DFS for '.' wildcards—featuring an animated backtracking trace and full WordDictionary.java solution.",
    read: "06 MIN",
    href: "/blog/data-structures-and-algorithms/design-add-and-search-words-data-structure",
  },
  {
    id: "06",
    date: "JAN 02, 2027",
    tag: "LEETCODE #347 • MEDIUM",
    title: "Top K Frequent Elements in Java (Visual Guide)",
    excerpt:
      "Step visually through HashMap frequency counting, {freq, num} list packing, descending comparator sorting, and top-k extraction in Java.",
    read: "06 MIN",
    href: "/blog/data-structures-and-algorithms/top-k-frequent-elements",
  },
];

const SECTIONS: DsaSection[] = [
  {
    id: "big-o",
    num: "01",
    title: "Big O Notation",
    subtitle: "Measuring runtime efficiency, growth curves, and simplification rules.",
    posts: BIG_O_POSTS,
  },
  {
    id: "data-structures",
    num: "02",
    title: "Data Structures",
    subtitle: "Building foundational structures from scratch in Java and tracing every pointer.",
    posts: DATA_STRUCTURES_POSTS,
  },
  {
    id: "algorithms",
    num: "03",
    title: "Algorithms",
    subtitle: "Searching, sorting, recursion, dynamic programming, and graph traversals.",
    emptyMessage: "No algorithm articles published yet — sorting, recursion, and graph guides coming soon.",
    posts: [],
  },
  {
    id: "leetcode",
    num: "04",
    title: "LeetCode",
    subtitle: "Pattern-based walkthroughs and step-by-step Java problem solutions.",
    posts: LEETCODE_POSTS,
  },
];

const breadcrumbs = [
  { link: "/blog", text: "Blog" },
  { link: "", text: "Data Structures & Algorithms" },
];

export default function DsaBlogListPage() {
  const totalPosts = SECTIONS.reduce((sum, s) => sum + s.posts.length, 0);

  return (
    <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-12 pb-20">
      {/* Header Section */}
      <section className="border-b pb-10 pt-8 md:pb-14 md:pt-10 lg:pt-12 border-(--border)">
        <Breadcrumb data={breadcrumbs} />
        <Reveal delay={40}>
          <div className="mt-8 max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-(--border-strong) bg-(--bg-2) px-3 py-1 text-[10px] font-mono tracking-[0.08em] text-(--text)">
              <span className="h-1.5 w-1.5 rounded-full bg-(--text)" />
              DSA SERIES • {totalPosts} ARTICLES
            </div>
            <h1 className="mt-5 text-[34px] font-semibold leading-[1.08] tracking-[-0.03em] md:text-[46px] text-(--text)">
              Data Structures &amp; Algorithms in Java
            </h1>
            <p className="mt-4 text-[15px] leading-[1.65] text-(--text-2) md:text-[16px]">
              Organized into four tracks: start with Big O analysis, build core Data Structures from scratch, explore
              classic Algorithms, and apply them to LeetCode problems.
            </p>

            {/* Quick Section Jump Pills */}
            <div className="mt-6 flex flex-wrap gap-2">
              {SECTIONS.map((section) => (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  className="inline-flex items-center gap-1.5 rounded-full border border-(--border) bg-(--bg) px-3.5 py-1.5 text-[12px] font-medium text-(--text-2) hover:border-(--border-strong) hover:text-(--text) transition-colors"
                >
                  <span className="font-mono text-[10px] text-(--text-3)">{section.num}</span>
                  <span>{section.title}</span>
                  <span className="font-mono text-[10px] text-(--text-3)">({section.posts.length})</span>
                </a>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* Sections */}
      <div className="space-y-14 mt-10">
        {SECTIONS.map((section) => (
          <section key={section.id} id={section.id} className="scroll-mt-24">
            <div className="flex flex-col gap-1 border-b pb-5 border-(--border) md:flex-row md:items-end md:justify-between">
              <div>
                <div className="flex items-center gap-3">
                  <span className="text-[11px] font-mono text-(--text-3)">SECTION {section.num}</span>
                  <span className="text-[11px] font-mono text-(--text-3)">
                    / {section.posts.length} {section.posts.length === 1 ? "ARTICLE" : "ARTICLES"}
                  </span>
                </div>
                <h2 className="mt-1.5 text-[22px] font-semibold tracking-[-0.02em] md:text-[26px] text-(--text)">
                  {section.title}
                </h2>
              </div>
              <p className="text-[13px] text-(--text-2) max-w-[46ch]">{section.subtitle}</p>
            </div>

            {section.posts.length === 0 ? (
              <Reveal delay={40}>
                <div className="mt-6 rounded-xl border border-dashed border-(--border-strong) bg-(--bg-2)/50 px-6 py-10 text-center">
                  <div className="text-[11px] font-mono uppercase tracking-[0.1em] text-(--text-3)">
                    COMING SOON
                  </div>
                  <p className="mt-2 text-[14px] text-(--text-2)">{section.emptyMessage}</p>
                </div>
              </Reveal>
            ) : (
              <div className="divide-y border-(--border)">
                {section.posts.map((post, idx) => (
                  <Reveal key={post.id} delay={idx * 35}>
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
                            READ ARTICLE →
                          </Link>
                        </div>
                      </div>
                    </article>
                  </Reveal>
                ))}
              </div>
            )}
          </section>
        ))}
      </div>

      {/* Bottom Archive Nav */}
      <div className="mt-14 flex items-center justify-between border-y py-6 text-[11px] font-mono border-(--border)">
        <Link
          href="/blog"
          className="text-(--text-2) hover:text-(--text) hover:underline underline-offset-4"
        >
          ← BACK TO ALL BLOGS
        </Link>
        <Link
          href="/blog/data-structures-and-algorithms/big-o"
          className="text-(--text) hover:underline underline-offset-4"
        >
          START WITH BIG O →
        </Link>
      </div>
    </div>
  );
}
