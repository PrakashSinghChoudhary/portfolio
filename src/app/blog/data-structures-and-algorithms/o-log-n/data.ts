export const date = "08 Dec 2026";

export const tableOfContent = [
  {
    num: "01",
    id: "halving-sorted-array",
    label: "Cutting a Sorted Array in Half",
  },
  {
    num: "02",
    id: "binary-search-java",
    label: "O(log n) Binary Search in Java",
  },
  {
    num: "03",
    id: "understanding-logarithms",
    label: "Logarithms Made Simple (log₂)",
  },
  {
    num: "04",
    id: "graph-and-n-log-n",
    label: "O(log n) on a Graph & Sorting (n log n)",
  },
  {
    num: "05",
    id: "checklist",
    label: "Quick Recap",
  },
];

export const calloutSortedRequirement = [
  {
    k: "THE DATA MUST BE SORTED",
    d: "Cutting an array in half only works if the data is already sorted. Because items are in order, checking the middle instantly tells you which half can safely be thrown away forever.",
    bad: false,
    title: "PREREQUISITE",
  },
];

export const breadcrumbs = [
  { link: "/blog", text: "Blog" },
  { link: "/blog/data-structures-and-algorithms/big-o", text: "DSA in Java" },
  { link: "", text: "O(log n) Logarithmic Time" },
];

export const binarySearchCode = `public class BinarySearchDemo {
    public static int binarySearch(int[] sorted, int target) {
        int left = 0;
        int right = sorted.length - 1;
        int steps = 0;

        while (left <= right) {
            steps++;
            int mid = left + (right - left) / 2;

            if (sorted[mid] == target) {
                System.out.println("Found " + target + " in " + steps + " step(s)");
                return mid;
            }
            if (target < sorted[mid]) {
                right = mid - 1; // Discard the entire right half!
            } else {
                left = mid + 1;  // Discard the entire left half!
            }
        }
        return -1;
    }

    public static void main(String[] args) {
        int[] nums = {1, 2, 3, 4, 5, 6, 7, 8};
        binarySearch(nums, 1);
        // Output: Found 1 in 3 step(s)
        // Step 1 checks 4 (cuts [5,6,7,8]), Step 2 checks 2 (cuts [3]), Step 3 finds 1!
    }
}`;
