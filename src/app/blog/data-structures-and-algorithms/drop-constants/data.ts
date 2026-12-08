export const date = "08 Dec 2026";

export const tableOfContent = [
  {
    num: "01",
    id: "two-loops-example",
    label: "Adding a Second For Loop",
  },
  {
    num: "02",
    id: "why-we-drop-constants",
    label: "Why O(2n) Becomes O(n)",
  },
  {
    num: "03",
    id: "drop-constants-graph",
    label: "Visualizing Drop Constants",
  },
  {
    num: "04",
    id: "more-constant-examples",
    label: "Other Constants You Should Drop",
  },
  {
    num: "05",
    id: "checklist",
    label: "Quick Recap",
  },
];

export const calloutDropConstants = [
  {
    k: "THE FIRST SIMPLIFICATION RULE",
    d: "In Big O notation, we always drop constant multipliers like 2, 10, or 100. Whether your method executes n operations or 2n operations, you simplify it and write O(n).",
    bad: false,
    title: "BIG O RULE",
  },
];

export const calloutExceptionNote = [
  {
    k: "DO NOT DROP EXPONENTS!",
    d: "Only drop constants multiplied or added to n (like 2n or n + 5). Never drop an exponent like n²—O(n²) is a curved explosion, completely different from O(n).",
    bad: true,
    title: "IMPORTANT",
  },
];

export const breadcrumbs = [
  { link: "/blog", text: "Blog" },
  { link: "/blog/data-structures-and-algorithms/big-o", text: "DSA in Java" },
  { link: "", text: "Drop Constants" },
];

export const twoLoopsCode = `public class Main {
    public static void printItems(int n) {
        // Loop 1: runs n times (0 through n-1)
        for (int i = 0; i < n; i++) {
            System.out.println(i);
        }

        // Loop 2: runs another n times (0 through n-1)
        for (int j = 0; j < n; j++) {
            System.out.println(j);
        }
    }

    public static void main(String[] args) {
        printItems(10);
        // Output:
        // Loop 1 prints: 0, 1, 2, 3, 4, 5, 6, 7, 8, 9  (10 operations)
        // Loop 2 prints: 0, 1, 2, 3, 4, 5, 6, 7, 8, 9  (10 operations)
        // Total = n + n = 2n = 20 operations -> Simplify O(2n) to O(n)!
    }
}`;

export const extraConstantsCode = `public class OrderReport {
    public static void printSummary(String[] orders) {
        // 2 fixed operations
        System.out.println("=== Daily Orders ===");
        System.out.println("Total count: " + orders.length);

        // n operations
        for (String order : orders) {
            System.out.println("Order: " + order);
        }

        // n operations
        for (String order : orders) {
            System.out.println("Verified: " + order);
        }
    }

    public static void main(String[] args) {
        String[] orders = {"ORD-1", "ORD-2", "ORD-3"};
        printSummary(orders);
        // Total operations: 2 + n + n = 2n + 2
        // Drop the constants (2* and +2) -> Simply O(n)!
    }
}`;
