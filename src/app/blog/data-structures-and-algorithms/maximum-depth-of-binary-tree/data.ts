export const date = "14 Dec 2026";

export const tableOfContent = [
  {
    num: "01",
    id: "animated-dfs-walkthrough",
    label: "Live Animation: Bottom-Up DFS Height",
  },
  {
    num: "02",
    id: "recursive-intuition",
    label: "Thinking Bottom-Up: 1 + max(left, right)",
  },
  {
    num: "03",
    id: "recursive-dfs-java",
    label: "Approach 1: Recursive DFS in Java",
  },
  {
    num: "04",
    id: "iterative-bfs-java",
    label: "Approach 2: Iterative BFS (Level-Order Queue)",
  },
  {
    num: "05",
    id: "complexity-comparison",
    label: "Time & Space Complexity",
  },
  {
    num: "06",
    id: "checklist",
    label: "Quick Recap",
  },
];

export const calloutCountNodes = [
  {
    k: "COUNT NODES, NOT EDGES",
    d: "LeetCode #104 defines maximum depth as the number of nodes along the longest path from the root node down to the farthest leaf node. An empty tree (null) has depth 0, and a single-node tree has depth 1.",
    bad: false,
    title: "LEETCODE #104 • EASY",
  },
];

export const calloutSnapshotQueueSize = [
  {
    k: "WHY int levelSize = queue.size(); IS ESSENTIAL IN BFS",
    d: "As you poll nodes from the current level, you enqueue their children onto the very same queue. Capturing levelSize BEFORE the inner loop freezes the boundary of one tree level so depth increments exactly once per layer.",
    bad: true,
    title: "BFS LEVEL TRAP",
  },
];

export const breadcrumbs = [
  { link: "/blog", text: "Blog" },
  { link: "/blog/data-structures-and-algorithms", text: "DSA in Java" },
  { link: "", text: "Maximum Depth of Binary Tree" },
];

export const recursiveDfsCode = `class TreeNode {
    int val;
    TreeNode left;
    TreeNode right;

    TreeNode(int val) { this.val = val; }
    TreeNode(int val, TreeNode left, TreeNode right) {
        this.val = val;
        this.left = left;
        this.right = right;
    }
}

public class Solution {
    public int maxDepth(TreeNode root) {
        // 1. Base case: an empty subtree adds 0 to depth
        if (root == null) {
            return 0;
        }

        // 2. Ask left and right subtrees for their max depths
        int leftDepth = maxDepth(root.left);
        int rightDepth = maxDepth(root.right);

        // 3. Add 1 for the current node + the deeper branch
        return 1 + Math.max(leftDepth, rightDepth);
    }

    public static void main(String[] args) {
        TreeNode root = new TreeNode(
            10,
            new TreeNode(5, new TreeNode(2, new TreeNode(1), null), new TreeNode(8)),
            new TreeNode(
                20,
                new TreeNode(15, new TreeNode(12), null),
                new TreeNode(28, new TreeNode(24), new TreeNode(35, null, new TreeNode(40)))
            )
        );

        System.out.println("Max Depth (DFS): " + new Solution().maxDepth(root));
        // Output: Max Depth (DFS): 5
    }
}`;

export const iterativeBfsCode = `import java.util.ArrayDeque;
import java.util.Queue;

public class BfsMaxDepth {
    public int maxDepth(TreeNode root) {
        if (root == null) return 0;

        Queue<TreeNode> queue = new ArrayDeque<>();
        queue.offer(root);
        int depth = 0;

        while (!queue.isEmpty()) {
            // Snapshot how many nodes belong to THIS level
            int levelSize = queue.size();
            depth++;

            for (int i = 0; i < levelSize; i++) {
                TreeNode curr = queue.poll();
                if (curr.left != null) queue.offer(curr.left);
                if (curr.right != null) queue.offer(curr.right);
            }
        }
        return depth;
    }
}`;

export const complexityRows = [
  {
    approach: "Recursive DFS",
    time: "O(n)",
    space: "O(h) — Call Stack",
    notes: "Shortest code (4 lines). O(log n) balanced, O(n) worst-case skewed chain.",
  },
  {
    approach: "Iterative BFS (Queue)",
    time: "O(n)",
    space: "O(w) — Max Level Width",
    notes: "Avoids StackOverflowError on ultra-deep trees; holds up to n/2 nodes on balanced bottom level.",
  },
];
