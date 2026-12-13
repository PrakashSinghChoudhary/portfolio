export const date = "13 Dec 2026";

export const tableOfContent = [
  {
    num: "01",
    id: "how-arrays-work",
    label: "Contiguous Memory & O(1) Access",
  },
  {
    num: "02",
    id: "time-complexity",
    label: "Array Operations & Big O",
  },
  {
    num: "03",
    id: "static-arrays-in-java",
    label: "Static Arrays & Common Operations",
  },
  {
    num: "04",
    id: "dynamic-arrays-arraylist",
    label: "Dynamic Arrays: Java ArrayList",
  },
  {
    num: "05",
    id: "arrays-vs-linkedlist",
    label: "Static Array vs. ArrayList vs. LinkedList",
  },
  {
    num: "06",
    id: "checklist",
    label: "Quick Recap",
  },
];

export const calloutContiguousMemory = [
  {
    k: "CONTIGUOUS MEMORY, INSTANT ACCESS",
    d: "An array reserves one continuous block of RAM divided into equal-sized slots. Because every element has the exact same byte size, Java calculates the memory address of index i in one math step—making arr[i] O(1) regardless of array size.",
    bad: false,
    title: "CORE CONCEPT",
  },
];

export const calloutIndexOutOfBounds = [
  {
    k: "VALID INDEXES: 0 TO length - 1",
    d: "Arrays are zero-indexed in Java. An array of length 5 has valid indexes 0, 1, 2, 3, and 4. Accessing index -1 or 5 throws ArrayIndexOutOfBoundsException at runtime.",
    bad: true,
    title: "CLASSIC TRAP",
  },
];

export const breadcrumbs = [
  { link: "/blog", text: "Blog" },
  { link: "/blog/data-structures-and-algorithms", text: "DSA in Java" },
  { link: "", text: "Arrays" },
];

export const arrayBasicsCode = `import java.util.Arrays;

public class ArrayBasics {
    public static void main(String[] args) {
        // 1. Fixed size with default zeros: [0, 0, 0, 0]
        int[] scores = new int[4];
        scores[0] = 88;
        scores[1] = 94;

        // 2. Or initialize directly with known values
        int[] nums = { 10, 20, 30, 40, 50 };

        // Read & update by index -> O(1)
        System.out.println("Index 3: " + nums[3]);
        // Output: Index 3: 40

        nums[2] = 99;
        System.out.println("Length: " + nums.length + ", Array: " + Arrays.toString(nums));
        // Output: Length: 5, Array: [10, 20, 99, 40, 50]

        // Linear Search -> O(n)
        int target = 40;
        int foundAt = -1;
        for (int i = 0; i < nums.length; i++) {
            if (nums[i] == target) {
                foundAt = i;
                break;
            }
        }
        System.out.println("Found " + target + " at index " + foundAt);
        // Output: Found 40 at index 3
    }
}`;

export const arrayShiftCode = `import java.util.Arrays;

public class ArrayShifting {
    public static void main(String[] args) {
        // Suppose we maintain a fixed array of capacity 4 with 3 active elements:
        int[] arr = { 10, 20, 30, 0 };
        int size = 3;

        // INSERT 99 at index 1 -> shift elements right first (O(n))
        int insertIndex = 1;
        for (int i = size; i > insertIndex; i--) {
            arr[i] = arr[i - 1];
        }
        arr[insertIndex] = 99;
        size++;
        System.out.println("After insert: " + Arrays.toString(arr));
        // Output: After insert: [10, 99, 20, 30]

        // REMOVE element at index 1 -> shift elements left (O(n))
        int removeIndex = 1;
        for (int i = removeIndex; i < size - 1; i++) {
            arr[i] = arr[i + 1];
        }
        arr[size - 1] = 0; // clear trailing slot
        size--;
        System.out.println("After remove: " + Arrays.toString(arr));
        // Output: After remove: [10, 20, 30, 0]
    }
}`;

export const dynamicArrayCode = `import java.util.ArrayList;

public class DynamicArrayDemo {
    public static void main(String[] args) {
        // ArrayList manages a resizable backing array for you
        ArrayList<String> tasks = new ArrayList<>();

        // Append to end -> Amortized O(1)
        tasks.add("Learn Big O");
        tasks.add("Master Arrays");
        tasks.add("Build LinkedList");

        // Read & update by index -> O(1)
        System.out.println("First: " + tasks.get(0));
        // Output: First: Learn Big O

        tasks.set(1, "Practice Arrays");

        // Insert or remove at index 0 -> O(n) because elements still shift
        tasks.remove(0);

        System.out.println("Size=" + tasks.size() + ", List=" + tasks);
        // Output: Size=2, List=[Practice Arrays, Build LinkedList]
    }
}`;

export const bigORows = [
  { op: "Access by Index (arr[i])", staticArr: "O(1)", dynamicArr: "O(1)", why: "Direct offset calculation in contiguous memory" },
  { op: "Update by Index (arr[i] = x)", staticArr: "O(1)", dynamicArr: "O(1)", why: "Direct address overwrite" },
  { op: "Search (Unsorted)", staticArr: "O(n)", dynamicArr: "O(n)", why: "May inspect every element sequentially" },
  { op: "Search (Sorted + Binary Search)", staticArr: "O(log n)", dynamicArr: "O(log n)", why: "Halves search space each step via random access" },
  { op: "Append to End", staticArr: "N/A (Fixed)", dynamicArr: "O(1)*", why: "Amortized O(1); occasional O(n) resize copy" },
  { op: "Insert at Start / Middle", staticArr: "O(n)", dynamicArr: "O(n)", why: "Must shift elements right to open a slot" },
  { op: "Remove at Start / Middle", staticArr: "O(n)", dynamicArr: "O(n)", why: "Must shift elements left to close the gap" },
];
