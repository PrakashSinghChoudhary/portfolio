export const date = "08 Dec 2026";

export const tableOfContent = [
  {
    num: "01",
    id: "what-is-big-o",
    label: "What Is Big O Notation?",
  },
  {
    num: "02",
    id: "time-complexity",
    label: "Time Complexity: Operations, Not Seconds",
  },
  {
    num: "03",
    id: "space-complexity",
    label: "Space Complexity: The Memory Trade-Off",
  },
  {
    num: "04",
    id: "omega-theta-big-o",
    label: "Greek Bounds: Omega (Ω), Theta (Θ) & Big O",
  },
  {
    num: "05",
    id: "always-worst-case",
    label: "Why Big O Is Always Worst Case",
  },
  {
    num: "06",
    id: "growth-curves",
    label: "Common Big O Curves Visualized",
  },
  {
    num: "07",
    id: "checklist",
    label: "Quick Recap",
  },
];

export const calloutBigO = [
  {
    k: "HARDWARE-INDEPENDENT COMPARISON",
    d: "Big O compares two pieces of code mathematically by counting how many operations they perform as the input grows—ignoring how fast or slow your laptop CPU happens to be.",
    bad: false,
    title: "CORE IDEA",
  },
];

export const calloutWorstCaseMyth = [
  {
    k: "NO SUCH THING AS 'BEST-CASE BIG O'",
    d: "People often casually ask 'What is your best-case or average Big O?'. Technically, best case is Omega (Ω) and average case is Theta (Θ). Big O (Omicron) strictly represents the worst-case upper bound.",
    bad: true,
    title: "INTERVIEW CLARIFICATION",
  },
];

export const breadcrumbs = [
  { link: "/blog", text: "Blog" },
  { link: "/blog/data-structures-and-algorithms/big-o", text: "DSA in Java" },
  { link: "", text: "Big O Notation" },
];

export const timeComplexityCode = `public class SumComparison {
    // Code 1: Math formula -> ALWAYS 1 step, even if n = 1,000,000 -> O(1)
    static long sumFast(long n) {
        return n * (n + 1) / 2;
    }

    // Code 2: For loop -> runs 'n' operations -> O(n)
    static long sumLoop(long n) {
        long total = 0;
        for (long i = 1; i <= n; i++) {
            total += i; // Runs n times!
        }
        return total;
    }

    public static void main(String[] args) {
        long n = 1_000_000;
        System.out.println("Code 1 (1 operation)        : " + sumFast(n));
        // Output: Code 1 (1 operation)        : 500000500000

        System.out.println("Code 2 (1,000,000 ops)      : " + sumLoop(n));
        // Output: Code 2 (1,000,000 ops)      : 500000500000
    }
}`;

export const spaceTradeOffCode = `import java.util.HashSet;
import java.util.Set;

public class DuplicateCheck {
    // Option A: Fast Time O(n), but uses extra HashSet memory -> Space O(n)
    static boolean hasDuplicateFast(int[] nums) {
        Set<Integer> seen = new HashSet<>();
        for (int num : nums) {
            if (!seen.add(num)) {
                return true;
            }
        }
        return false;
    }

    // Option B: Minimal Memory -> Space O(1), but slower nested loops -> Time O(n^2)
    static boolean hasDuplicateLowMemory(int[] nums) {
        for (int i = 0; i < nums.length; i++) {
            for (int j = i + 1; j < nums.length; j++) {
                if (nums[i] == nums[j]) {
                    return true;
                }
            }
        }
        return false;
    }

    public static void main(String[] args) {
        int[] sample = {3, 1, 4, 2, 4};
        System.out.println("Fast time (extra RAM): " + hasDuplicateFast(sample));
        // Output: Fast time (extra RAM): true

        System.out.println("Low memory (slower)  : " + hasDuplicateLowMemory(sample));
        // Output: Low memory (slower)  : true
    }
}`;

export const omegaThetaBigOCode = `public class LinearSearchBounds {
    static int findIndex(int[] nums, int target) {
        int steps = 0;
        for (int i = 0; i < nums.length; i++) {
            steps++;
            if (nums[i] == target) {
                System.out.println("Found " + target + " in " + steps + " step(s)");
                return i;
            }
        }
        System.out.println("Target " + target + " not found after " + steps + " step(s)");
        return -1;
    }

    public static void main(String[] args) {
        int[] nums = {1, 2, 3, 4, 5, 6, 7};

        findIndex(nums, 1); // Best Case    -> Omega: Ω(1)
        // Output: Found 1 in 1 step(s)

        findIndex(nums, 4); // Average Case -> Theta: Θ(n)
        // Output: Found 4 in 4 step(s)

        findIndex(nums, 7); // Worst Case   -> Big O: O(n)
        // Output: Found 7 in 7 step(s)
    }
}`;
