export const date = "02 Jan 2027";

export const tableOfContent = [
  {
    num: "01",
    id: "animated-walkthrough",
    label: "Live Animation: Step Through Every Line",
  },
  {
    num: "02",
    id: "four-stage-breakdown",
    label: "Visual Pipeline & Why [freq, num] Order Matters",
  },
  {
    num: "03",
    id: "java-solution",
    label: "Complete Java Solution (LeetCode #347)",
  },
  {
    num: "04",
    id: "complexity-analysis",
    label: "Time & Space Complexity",
  },
  {
    num: "05",
    id: "checklist",
    label: "Quick Recap",
  },
];

export const calloutPipelineIdea = [
  {
    k: "COUNT FIRST, PAIR [FREQ, NUM], THEN SORT DESCENDING",
    d: "You cannot sort nums directly to find the most frequent numbers. First count occurrences in a HashMap, pack each (frequency, number) pair into a List<int[]>, sort highest-frequency first, and return the first k numbers.",
    bad: false,
    title: "LEETCODE #347 • MEDIUM",
  },
];

export const calloutIndexSwapTrap = [
  {
    k: "INDEX [0] = FREQUENCY, INDEX [1] = NUMBER",
    d: "Notice line 12: arr.add(new int[] {entry.getValue(), entry.getKey()}). The frequency sits at index [0] so arr.sort((a, b) -> b[0] - a[0]) sorts by count—while the result loop extracts arr.get(i)[1] to return the number itself!",
    bad: true,
    title: "DON'T MIX UP [0] AND [1]",
  },
];

export const breadcrumbs = [
  { link: "/blog", text: "Blog" },
  { link: "/blog/data-structures-and-algorithms", text: "DSA in Java" },
  { link: "", text: "Top K Frequent Elements" },
];

export const completeTopKCode = `import java.util.ArrayList;
import java.util.Arrays;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

public class Solution {
    public int[] topKFrequent(int[] nums, int k) {

        // 1. Count frequency of each number -> O(n)
        Map<Integer, Integer> count = new HashMap<>();
        for (int num : nums) {
            count.put(num, count.getOrDefault(num, 0) + 1);
        }

        // 2. Pack {frequency, number} pairs into a List -> O(u)
        List<int[]> arr = new ArrayList<>();
        for (Map.Entry<Integer, Integer> entry : count.entrySet()) {
            arr.add(new int[] {entry.getValue(), entry.getKey()});
        }

        // 3. Sort descending by frequency (index 0) -> O(u log u)
        arr.sort((a, b) -> b[0] - a[0]);

        // 4. Extract top k keys (index 1) -> O(k)
        int[] res = new int[k];
        for (int i = 0; i < k; i++) {
            res[i] = arr.get(i)[1];
        }
        return res;
    }

    public static void main(String[] args) {
        Solution sol = new Solution();

        int[] nums1 = { 1, 1, 1, 2, 2, 3, 4, 4, 4, 4 };
        System.out.println(Arrays.toString(sol.topKFrequent(nums1, 2)));
        // Output: [4, 1]

        int[] nums2 = { 1, 1, 1, 2, 2, 3 };
        System.out.println(Arrays.toString(sol.topKFrequent(nums2, 2)));
        // Output: [1, 2]
    }
}`;

export const complexityRows = [
  {
    stage: "1. Build HashMap count",
    time: "O(n)",
    space: "O(u)",
    notes: "n = nums.length; u = unique numbers (u ≤ n). Each getOrDefault/put is O(1) avg.",
  },
  {
    stage: "2. Pack List<int[]> arr",
    time: "O(u)",
    space: "O(u)",
    notes: "Stores one 2-element {freq, num} array per unique key.",
  },
  {
    stage: "3. arr.sort((a, b) -> b[0] - a[0])",
    time: "O(u log u)",
    space: "O(u) TimSort",
    notes: "Dominates runtime: O(n log n) worst case when all elements are unique.",
  },
  {
    stage: "4. Fill int[] res of size k",
    time: "O(k)",
    space: "O(k)",
    notes: "Reads arr.get(i)[1] for the first k elements (k ≤ u).",
  },
];
