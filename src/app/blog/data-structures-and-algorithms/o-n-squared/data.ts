export const date = "08 Dec 2026";

export const tableOfContent = [
  {
    num: "01",
    id: "nested-loops-example",
    label: "Putting One Loop Inside Another",
  },
  {
    num: "02",
    id: "why-it-is-n-squared",
    label: "Counting Operations: 10 × 10 = 100",
  },
  {
    num: "03",
    id: "quadratic-on-graph",
    label: "O(n²) vs. O(n) on a Graph",
  },
  {
    num: "04",
    id: "checklist",
    label: "Quick Recap",
  },
];

export const calloutQuadratic = [
  {
    k: "NESTED LOOPS MULTIPLY",
    d: "In Drop Constants, two loops side by side added together (n + n = 2n → O(n)). When you nest one loop inside another, they multiply: n × n = n² → O(n²).",
    bad: false,
    title: "KEY DIFFERENCE",
  },
];

export const breadcrumbs = [
  { link: "/blog", text: "Blog" },
  { link: "/blog/data-structures-and-algorithms/big-o", text: "DSA in Java" },
  { link: "", text: "O(n²) Quadratic Time" },
];

export const nestedLoopsCode = `public class Main {
    public static void printItems(int n) {
        // Outer loop runs n times
        for (int i = 0; i < n; i++) {
            // Inner loop runs n times for EACH iteration of i!
            for (int j = 0; j < n; j++) {
                System.out.println(i + " " + j);
            }
        }
    }

    public static void main(String[] args) {
        printItems(10);
        // Output starts at:
        // 0 0
        // 0 1
        // 0 2
        // ...
        // Output ends at:
        // 9 8
        // 9 9
        // Total lines printed: 100 (10 * 10 = n^2 operations)
    }
}`;
