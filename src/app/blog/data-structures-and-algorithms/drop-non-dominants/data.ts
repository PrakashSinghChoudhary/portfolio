export const date = "08 Dec 2026";

export const tableOfContent = [
  {
    num: "01",
    id: "nested-plus-single-loop",
    label: "Nested Loops + Standalone Loop",
  },
  {
    num: "02",
    id: "why-drop-non-dominants",
    label: "Why n² + n Becomes O(n²)",
  },
  {
    num: "03",
    id: "visualizing-dominant-terms",
    label: "Visualizing Why Smaller Terms Vanish",
  },
  {
    num: "04",
    id: "more-examples",
    label: "More Simplification Examples",
  },
  {
    num: "05",
    id: "checklist",
    label: "Quick Recap",
  },
];

export const calloutDropNonDominants = [
  {
    k: "KEEP ONLY THE BIGGEST TERM",
    d: "When an algorithm has multiple parts—like O(n² + n)—one term grows much faster than the others. That fastest-growing term is the dominant term, and we drop everything smaller.",
    bad: false,
    title: "BIG O RULE",
  },
];

export const breadcrumbs = [
  { link: "/blog", text: "Blog" },
  { link: "/blog/data-structures-and-algorithms/big-o", text: "DSA in Java" },
  { link: "", text: "Drop Non-Dominants" },
];

export const nestedPlusSingleCode = `public class Main {
    public static void printItems(int n) {
        // Part 1: Nested loops -> O(n^2)
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < n; j++) {
                System.out.println(i + " " + j);
            }
        }

        // Part 2: Standalone loop -> O(n)
        for (int k = 0; k < n; k++) {
            System.out.println(k);
        }
    }

    public static void main(String[] args) {
        printItems(10);
        // Output:
        // Part 1 prints 0 0 ... 9 9  (100 operations -> n^2)
        // Part 2 prints 0 ... 9      (10 operations  -> n)
        // Total = O(n^2 + n) -> Drop non-dominant n -> O(n^2)!
    }
}`;

export const scalingComparisonCode = `public class DominantCheck {
    public static void main(String[] args) {
        long n = 100;
        long dominant = n * n;  // 10,000 operations
        long nonDominant = n;   // 100 operations

        System.out.println("n = 100 -> n^2: " + dominant + " vs n: " + nonDominant);
        // Output: n = 100 -> n^2: 10000 vs n: 100

        n = 1_000_000;
        System.out.println("n = 1M  -> n^2: " + (n * n) + " vs n: " + n);
        // Output: n = 1M  -> n^2: 1000000000000 vs n: 1000000
    }
}`;
