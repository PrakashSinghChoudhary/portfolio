export const date = "14 Dec 2026";

export const tableOfContent = [
  {
    num: "01",
    id: "tree-terminology-and-types",
    label: "Tree Anatomy & Binary Tree Types",
  },
  {
    num: "02",
    id: "binary-search-tree-big-o",
    label: "Binary Search Tree (BST) & Big O",
  },
  {
    num: "03",
    id: "build-bst-in-java",
    label: "Building a BST in Java: insert() & contains()",
  },
  {
    num: "04",
    id: "tree-traversals",
    label: "Tree Traversals: BFS & DFS (Pre / In / Post)",
  },
  {
    num: "05",
    id: "checklist",
    label: "Quick Recap",
  },
];

export const calloutForkedLinkedList = [
  {
    k: "A TREE IS A LINKED LIST THAT FORKS",
    d: "In a Singly LinkedList, each Node has a value and one 'next' pointer. In a Binary Tree, each Node simply swaps 'next' for two child pointers: 'left' and 'right', starting from 'root' instead of 'head'.",
    bad: false,
    title: "CORE IDEA",
  },
];

export const calloutSkewedTreeTrap = [
  {
    k: "WHY BST LOOKUP CAN DEGRADE TO O(n)",
    d: "Inserting already-sorted values (18, 21, 27, 47) into an unbalanced BST puts every node on the right branch—collapsing the tree into a straight LinkedList! Self-balancing trees (like AVL or Red-Black Trees used in Java's TreeMap) fix this.",
    bad: true,
    title: "WORST-CASE GOTCHA",
  },
];

export const breadcrumbs = [
  { link: "/blog", text: "Blog" },
  { link: "/blog/data-structures-and-algorithms", text: "DSA in Java" },
  { link: "", text: "Trees & BST" },
];

export const bstImplementationCode = `public class BinarySearchTree {
    private Node root;

    static class Node {
        int value;
        Node left;
        Node right;

        Node(int value) {
            this.value = value;
        }
    }

    // Insert a value while keeping left < parent < right -> Avg O(log n)
    public boolean insert(int value) {
        Node newNode = new Node(value);
        if (root == null) {
            root = newNode;
            return true;
        }

        Node temp = root;
        while (true) {
            if (value == temp.value) return false; // ignore duplicates
            if (value < temp.value) {
                if (temp.left == null) {
                    temp.left = newNode;
                    return true;
                }
                temp = temp.left;
            } else {
                if (temp.right == null) {
                    temp.right = newNode;
                    return true;
                }
                temp = temp.right;
            }
        }
    }

    // Search for a value -> Avg O(log n)
    public boolean contains(int value) {
        Node temp = root;
        while (temp != null) {
            if (value < temp.value) {
                temp = temp.left;
            } else if (value > temp.value) {
                temp = temp.right;
            } else {
                return true; // found!
            }
        }
        return false;
    }

    public static void main(String[] args) {
        BinarySearchTree bst = new BinarySearchTree();
        for (int n : new int[]{47, 21, 76, 18, 27, 52, 82}) {
            bst.insert(n);
        }

        System.out.println("Contains 27: " + bst.contains(27));
        // Output: Contains 27: true

        System.out.println("Contains 99: " + bst.contains(99));
        // Output: Contains 99: false
    }
}`;

export const treeTraversalsCode = `import java.util.ArrayDeque;
import java.util.ArrayList;
import java.util.List;
import java.util.Queue;

// Inside BinarySearchTree:
public List<Integer> bfs() {
    List<Integer> results = new ArrayList<>();
    if (root == null) return results;

    Queue<Node> queue = new ArrayDeque<>();
    queue.offer(root);

    while (!queue.isEmpty()) {
        Node curr = queue.poll();
        results.add(curr.value);
        if (curr.left != null) queue.offer(curr.left);
        if (curr.right != null) queue.offer(curr.right);
    }
    return results;
    // Output on [47,21,76,18,27,52,82]: [47, 21, 76, 18, 27, 52, 82]
}

// DFS In-Order (Left -> Root -> Right) prints any BST in sorted order!
public void inOrder(Node node, List<Integer> out) {
    if (node == null) return;
    inOrder(node.left, out);
    out.add(node.value);
    inOrder(node.right, out);
    // Output on [47,21,76,18,27,52,82]: [18, 21, 27, 47, 52, 76, 82]
}`;

export const bstBigORows = [
  {
    op: "insert(value)",
    avgBst: "O(log n)",
    worstBst: "O(n)",
    linkedList: "O(1) head/tail",
  },
  {
    op: "contains(value) / search",
    avgBst: "O(log n)",
    worstBst: "O(n)",
    linkedList: "O(n)",
  },
  {
    op: "remove(value)",
    avgBst: "O(log n)",
    worstBst: "O(n)",
    linkedList: "O(n) by value",
  },
  {
    op: "In-Order Sorted Scan",
    avgBst: "O(n)",
    worstBst: "O(n)",
    linkedList: "N/A (Unsorted)",
  },
];
