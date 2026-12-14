export const date = "14 Dec 2026";

export const tableOfContent = [
  {
    num: "01",
    id: "animated-walkthrough",
    label: "Live Animation: Watch Recursion Swap",
  },
  {
    num: "02",
    id: "recursive-intuition",
    label: "How Recursion Solves It in 3 Steps",
  },
  {
    num: "03",
    id: "java-solution",
    label: "Complete Java Solution (LeetCode #226)",
  },
  {
    num: "04",
    id: "time-and-space-complexity",
    label: "Time & Space Complexity (Big O)",
  },
  {
    num: "05",
    id: "checklist",
    label: "Quick Recap",
  },
];

export const calloutMirrorIdea = [
  {
    k: "MIRRORING LEFT ↔ RIGHT AT EVERY NODE",
    d: "Inverting a binary tree simply means flipping it like a mirror: for every single node in the tree, swap its left child and right child. Do that recursively down to null leaves and the entire tree flips cleanly.",
    bad: false,
    title: "LEETCODE #226 • EASY",
  },
];

export const calloutSwapTrap = [
  {
    k: "WHY YOU NEED A temp VARIABLE",
    d: "If you write root.left = root.right without saving root.left in temp first, the original left subtree is lost immediately! Always hold one side in TreeNode temp before overwriting.",
    bad: true,
    title: "COMMON BUG TO AVOID",
  },
];

export const breadcrumbs = [
  { link: "/blog", text: "Blog" },
  { link: "/blog/data-structures-and-algorithms", text: "DSA in Java" },
  { link: "", text: "Invert Binary Tree" },
];

export const leetCodeInvertCode = `import java.util.LinkedList;
import java.util.Queue;

class TreeNode {
    int val;
    TreeNode left;
    TreeNode right;

    TreeNode(int val) {
        this.val = val;
    }

    TreeNode(int val, TreeNode left, TreeNode right) {
        this.val = val;
        this.left = left;
        this.right = right;
    }
}

public class Solution {
    public TreeNode invertTree(TreeNode root) {
        // 1. Base case: empty subtree has nothing to swap
        if (root == null) {
            return null;
        }

        // 2. Swap left and right children at this node
        TreeNode temp = root.left;
        root.left = root.right;
        root.right = temp;

        // 3. Recursively invert both subtrees
        invertTree(root.left);
        invertTree(root.right);

        return root;
    }

    public static void main(String[] args) {
        TreeNode root = new TreeNode(
            10,
            new TreeNode(
                5,
                new TreeNode(2, new TreeNode(1), new TreeNode(3)),
                new TreeNode(7, null, new TreeNode(9))
            ),
            new TreeNode(
                15,
                new TreeNode(12, new TreeNode(11), null),
                new TreeNode(20, new TreeNode(18), new TreeNode(25))
            )
        );

        System.out.println("Before: " + levelOrder(root));
        // Output: Before: [10, 5, 15, 2, 7, 12, 20, 1, 3, 9, 11, 18, 25]

        TreeNode inverted = new Solution().invertTree(root);
        System.out.println("After : " + levelOrder(inverted));
        // Output: After : [10, 15, 5, 20, 12, 7, 2, 25, 18, 11, 9, 3, 1]
    }

    static String levelOrder(TreeNode root) {
        StringBuilder sb = new StringBuilder("[");
        Queue<TreeNode> q = new LinkedList<>();
        if (root != null) q.offer(root);

        while (!q.isEmpty()) {
            TreeNode curr = q.poll();
            if (sb.length() > 1) sb.append(", ");
            sb.append(curr.val);
            if (curr.left != null) q.offer(curr.left);
            if (curr.right != null) q.offer(curr.right);
        }
        return sb.append("]").toString();
    }
}`;

export const bottomUpVariantCode = `public TreeNode invertTreeBottomUp(TreeNode root) {
    if (root == null) {
        return null;
    }

    // Invert children first, then attach them on opposite sides
    TreeNode leftInverted = invertTreeBottomUp(root.left);
    TreeNode rightInverted = invertTreeBottomUp(root.right);

    root.left = rightInverted;
    root.right = leftInverted;

    return root;
}`;
