export const date = "08 Dec 2026";

export const tableOfContent = [
  {
    num: "01",
    id: "print-items-example",
    label: "The printItems(n) Java Example",
  },
  {
    num: "02",
    id: "why-it-is-o-of-n",
    label: "Why This Code Is O(n)",
  },
  {
    num: "03",
    id: "o-of-n-on-a-graph",
    label: "Visualizing O(n) on a Graph",
  },
  {
    num: "04",
    id: "another-simple-example",
    label: "Spotting O(n) in Everyday Code",
  },
  {
    num: "05",
    id: "checklist",
    label: "Quick Recap",
  },
];

export const calloutLinearTime = [
  {
    k: "WHY WE START WITH O(n)",
    d: "O(n) is not the fastest or the slowest Big O—it is simply the easiest one to picture. If n is 10, your code performs 10 operations. If n is 1,000, it performs 1,000 operations.",
    bad: false,
    title: "SIMPLE IDEA",
  },
];

export const breadcrumbs = [
  { link: "/blog", text: "Blog" },
  { link: "/blog/data-structures-and-algorithms/big-o", text: "DSA in Java" },
  { link: "", text: "O(n) Linear Time" },
];

export const printItemsCode = `public class Main {
    public static void printItems(int n) {
        for (int i = 0; i < n; i++) {
            System.out.println(i);
        }
    }

    public static void main(String[] args) {
        printItems(10);
        // Output:
        // 0
        // 1
        // 2
        // 3
        // 4
        // 5
        // 6
        // 7
        // 8
        // 9
        // Total printed: 10 items (10 operations)
    }
}`;

export const printNamesCode = `public class ShoppingList {
    public static void printAll(String[] items) {
        // Loop runs once for every item in the array -> O(n)
        for (String item : items) {
            System.out.println("- " + item);
        }
    }

    public static void main(String[] args) {
        String[] groceries = {"Milk", "Bread", "Eggs"};
        printAll(groceries);
        // Output: - Milk
        // Output: - Bread
        // Output: - Eggs
    }
}`;
