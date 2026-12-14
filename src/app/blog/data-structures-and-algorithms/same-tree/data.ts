export const date = "14 Dec 2026";

export const tableOfContent = [
  {
    num: "01",
    id: "animated-lockstep-trace",
    label: "Live Animation: Lockstep Comparison",
  },
  {
    num: "02",
    id: "three-cases-rule",
    label: "The 3 Cases at Every Node Pair (p, q)",
  },
  {
    num: "03",
    id: "recursive-dfs-java",
    label: "Approach 1: Recursive DFS in Java",
  },
  {
    num: "04",
    id: "iterative-bfs-java",
    label: "Approach 2: Iterative BFS with a Queue",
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

export const calloutLockstep = [
  {
    k: "BOTH SHAPE AND VALUES MUST MATCH",
    d: "Two binary trees are considered the same only if they are structurally identical AND every corresponding node holds the same value. Walk both trees side-by-side (p and q) rather than building separate lists first.",
    bad: false,
    title: "LEETCODE #100 • EASY",
  },
];

export const calloutNullOrderTrap = [
  {
    k: "CHECK p == null && q == null BEFORE p.val != q.val",
    d: "If you check p.val != q.val before checking for null, Java throws a NullPointerException the instant a leaf's child is null! Always check both-null first, then one-null, and only then compare values.",
    bad: true,
    title: "NULL ORDER MATTERS",
  },
];

export const breadcrumbs = [
  { link: "/blog", text: "Blog" },
  { link: "/blog/data-structures-and-algorithms", text: "DSA in Java" },
  { link: "", text: "Same Tree" },
];

export const recursiveSameTreeCode = `class TreeNode {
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
    public boolean isSameTree(TreeNode p, TreeNode q) {
        // 1. Both reached null at the same position -> valid match
        if (p == null && q == null) {
            return true;
        }

        // 2. Only one is null (shape mismatch) OR values differ
        if (p == null || q == null || p.val != q.val) {
            return false;
        }

        // 3. Both subtrees must match (short-circuits on false!)
        return isSameTree(p.left, q.left) && isSameTree(p.right, q.right);
    }

    public static void main(String[] args) {
        TreeNode p = new TreeNode(
            10,
            new TreeNode(5, new TreeNode(2, new TreeNode(1), null), new TreeNode(8)),
            new TreeNode(15, new TreeNode(12), new TreeNode(20))
        );

        TreeNode qSame = new TreeNode(
            10,
            new TreeNode(5, new TreeNode(2, new TreeNode(1), null), new TreeNode(8)),
            new TreeNode(15, new TreeNode(12), new TreeNode(20))
        );

        TreeNode qDiff = new TreeNode(
            10,
            new TreeNode(5, new TreeNode(2, new TreeNode(1), null), new TreeNode(99)),
            new TreeNode(15, new TreeNode(12), new TreeNode(20))
        );

        Solution sol = new Solution();
        System.out.println("Same?      " + sol.isSameTree(p, qSame));
        // Output: Same?      true

        System.out.println("Different? " + sol.isSameTree(p, qDiff));
        // Output: Different? false
    }
}`;

export const iterativeSameTreeCode = `import java.util.LinkedList;
import java.util.Queue;

public class BfsSameTree {
    public boolean isSameTree(TreeNode p, TreeNode q) {
        // Use LinkedList here because ArrayDeque forbids null elements!
        Queue<TreeNode> queue = new LinkedList<>();
        queue.offer(p);
        queue.offer(q);

        while (!queue.isEmpty()) {
            TreeNode first = queue.poll();
            TreeNode second = queue.poll();

            if (first == null && second == null) continue;
            if (first == null || second == null || first.val != second.val) {
                return false;
            }

            // Enqueue matching pairs together
            queue.offer(first.left);
            queue.offer(second.left);
            queue.offer(first.right);
            queue.offer(second.right);
        }
        return true;
    }
}`;

export const complexityRows = [
  {
    approach: "Recursive DFS",
    time: "O(min(N, M))",
    space: "O(min(H1, H2)) — Stack",
    notes: "Short-circuits as soon as any mismatch is hit. Cleanest 4-line solution.",
  },
  {
    approach: "Iterative BFS (LinkedList Queue)",
    time: "O(min(N, M))",
    space: "O(min(W1, W2)) — Queue",
    notes: "Avoids recursion stack limits; requires LinkedList (not ArrayDeque) to store null pairs.",
  },
];
