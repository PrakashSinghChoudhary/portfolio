export const date = "08 Dec 2026";

export const tableOfContent = [
  {
    num: "01",
    id: "add-items-example",
    label: "The addItems(n) Java Example",
  },
  {
    num: "02",
    id: "o-of-two-becomes-o-of-one",
    label: "Why n + n + n Is Still O(1)",
  },
  {
    num: "03",
    id: "constant-time-graph",
    label: "Visualizing O(1) on a Graph",
  },
  {
    num: "04",
    id: "everyday-o1-examples",
    label: "Everyday O(1) Operations in Java",
  },
  {
    num: "05",
    id: "checklist",
    label: "Quick Recap",
  },
];

export const calloutConstantTime = [
  {
    k: "OPERATIONS STAY CONSTANT",
    d: "O(1) is called Constant Time. It does not mean your code executes only 1 literal line—it means that as the input size n grows from 10 to 1 billion, the number of operations stays completely constant.",
    bad: false,
    title: "CORE IDEA",
  },
];

export const breadcrumbs = [
  { link: "/blog", text: "Blog" },
  { link: "/blog/data-structures-and-algorithms/big-o", text: "DSA in Java" },
  { link: "", text: "O(1) Constant Time" },
];

export const addItemsOneOpCode = `public class Main {
    // Performs just ONE addition operation, no matter how big 'n' is!
    public static int addItems(int n) {
        return n + n;
    }

    public static void main(String[] args) {
        System.out.println(addItems(10));
        // Output: 20 (1 operation)

        System.out.println(addItems(1_000_000_000));
        // Output: 2000000000 (Still 1 operation -> O(1)!)
    }
}`;

export const addItemsTwoOpsCode = `public class Main {
    // Now we do TWO additions: n + n + n -> O(2) simplifies to O(1)!
    public static int addItems(int n) {
        return n + n + n;
    }

    public static void main(String[] args) {
        System.out.println(addItems(10));
        // Output: 30 (2 operations -> constant O(1))

        System.out.println(addItems(500_000_000));
        // Output: 1500000000 (Still 2 operations -> constant O(1))
    }
}`;

export const everydayO1Code = `import java.util.HashMap;
import java.util.Map;

public class EverydayConstantTime {
    public static void main(String[] args) {
        int[] numbers = {10, 20, 30, 40, 50};

        // 1. Array lookup by index -> O(1)
        System.out.println("Index 2: " + numbers[2]);
        // Output: Index 2: 30

        // 2. HashMap lookup by key -> O(1) average
        Map<String, Integer> scores = new HashMap<>();
        scores.put("Asha", 95);
        System.out.println("Asha's score: " + scores.get("Asha"));
        // Output: Asha's score: 95
    }
}`;
