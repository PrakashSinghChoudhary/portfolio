export const date = "08 Dec 2026";

export const tableOfContent = [
  {
    num: "01",
    id: "two-inputs-trap",
    label: "The Classic Interview Gotcha",
  },
  {
    num: "02",
    id: "sequential-a-plus-b",
    label: "Sequential Loops: O(a + b)",
  },
  {
    num: "03",
    id: "nested-a-times-b",
    label: "Nested Loops: O(a * b)",
  },
  {
    num: "04",
    id: "real-world-example",
    label: "Real-World Java Example",
  },
  {
    num: "05",
    id: "checklist",
    label: "Quick Recap",
  },
];

export const calloutInterviewTrap = [
  {
    k: "DO NOT CALL BOTH INPUTS 'n'",
    d: "If a method takes two independent inputs (a and b), you cannot say both loops are O(n), add them to O(2n), and drop the constant to O(n). Algebraically, a does not equal b!",
    bad: true,
    title: "INTERVIEW GOTCHA",
  },
];

export const calloutRuleSummary = [
  {
    k: "DIFFERENT TERMS FOR INPUTS",
    d: "Use a separate variable name for each independent input size. Two loops running a and b times sequentially simplify only as far as O(a + b). Nested inside each other, they become O(a * b).",
    bad: false,
    title: "BIG O RULE",
  },
];

export const breadcrumbs = [
  { link: "/blog", text: "Blog" },
  { link: "/blog/data-structures-and-algorithms/big-o", text: "DSA in Java" },
  { link: "", text: "Different Terms for Inputs" },
];

export const sequentialTwoInputsCode = `public class Main {
    // Now we pass TWO different arguments: a and b
    public static void printItems(int a, int b) {
        // Loop 1 runs 'a' times -> O(a)
        for (int i = 0; i < a; i++) {
            System.out.println(i);
        }

        // Loop 2 runs 'b' times -> O(b)
        for (int j = 0; j < b; j++) {
            System.out.println(j);
        }
    }

    public static void main(String[] args) {
        printItems(1, 5);
        // Output:
        // Loop 1: 0             (1 operation)
        // Loop 2: 0, 1, 2, 3, 4 (5 operations)
        // Total time complexity: O(a + b) — NOT O(n)!
    }
}`;

export const nestedTwoInputsCode = `public class NestedDifferentInputs {
    public static void printPairs(int a, int b) {
        // Outer loop runs 'a' times, inner loop runs 'b' times
        for (int i = 0; i < a; i++) {
            for (int j = 0; j < b; j++) {
                System.out.println(i + " " + j);
            }
        }
    }

    public static void main(String[] args) {
        printPairs(2, 3);
        // Output:
        // 0 0, 0 1, 0 2
        // 1 0, 1 1, 1 2
        // Total = 2 * 3 = 6 operations -> O(a * b) (NOT O(n^2)!)
    }
}`;

export const realWorldArraysCode = `public class CompareLists {
    public static void printReport(String[] customers, String[] orders) {
        for (String c : customers) {       // O(c)
            System.out.println("Customer: " + c);
        }
        for (String o : orders) {          // O(o)
            System.out.println("Order: " + o);
        }
        // Combined time complexity: O(c + o)
    }

    public static void main(String[] args) {
        printReport(new String[]{"Asha"}, new String[]{"ORD-1", "ORD-2", "ORD-3"});
        // Output:
        // Customer: Asha
        // Order: ORD-1
        // Order: ORD-2
        // Order: ORD-3
    }
}`;
