export const date = "29 Dec 2026";

export const tableOfContent = [
  {
    num: "01",
    id: "animated-leetcode-example",
    label: "Live Animation: Official LeetCode #208 Trace",
  },
  {
    num: "02",
    id: "shared-helper-pattern",
    label: "Why search() & startsWith() Share One Helper",
  },
  {
    num: "03",
    id: "leetcode-208-solution",
    label: "Complete Java Solution (LeetCode #208)",
  },
  {
    num: "04",
    id: "time-and-space-complexity",
    label: "Time & Space Complexity",
  },
  {
    num: "05",
    id: "checklist",
    label: "Quick Recap",
  },
];

export const calloutSharedHelper = [
  {
    k: "ONE SHARED HELPER POWERS search() AND startsWith()",
    d: "Both search(word) and startsWith(prefix) walk the exact same character path from root. Factor that walk into findNode(str): startsWith returns node != null, while search returns node != null && node.isEnd.",
    bad: false,
    title: "LEETCODE #208 • MEDIUM",
  },
];

export const calloutPrefixVsWordTrap = [
  {
    k: "DON'T FORGET THE isEnd FLAG ON EVERY WORD",
    d: "After insert(\"apple\"), nodes 'a' -> 'p' -> 'p' already exist in memory. Checking node != null would wrongly say \"app\" is a stored word unless you also verify node.isEnd == true!",
    bad: true,
    title: "CLASSIC EDGE CASE",
  },
];

export const breadcrumbs = [
  { link: "/blog", text: "Blog" },
  { link: "/blog/data-structures-and-algorithms", text: "DSA in Java" },
  { link: "", text: "Implement Trie (Prefix Tree)" },
];

export const leetCodeTrieCode = `class Trie {
    private static class Node {
        Node[] children = new Node[26]; // LeetCode guarantees lowercase 'a'..'z'
        boolean isEnd = false;
    }

    private final Node root;

    public Trie() {
        root = new Node();
    }

    // Time: O(L) where L = word.length()
    public void insert(String word) {
        Node curr = root;
        for (int i = 0; i < word.length(); i++) {
            int idx = word.charAt(i) - 'a';
            if (curr.children[idx] == null) {
                curr.children[idx] = new Node();
            }
            curr = curr.children[idx];
        }
        curr.isEnd = true;
    }

    // Time: O(L)
    public boolean search(String word) {
        Node node = findNode(word);
        return node != null && node.isEnd;
    }

    // Time: O(L)
    public boolean startsWith(String prefix) {
        return findNode(prefix) != null;
    }

    private Node findNode(String str) {
        Node curr = root;
        for (int i = 0; i < str.length(); i++) {
            int idx = str.charAt(i) - 'a';
            if (curr.children[idx] == null) {
                return null;
            }
            curr = curr.children[idx];
        }
        return curr;
    }

    public static void main(String[] args) {
        Trie trie = new Trie();
        trie.insert("apple");

        System.out.println(trie.search("apple"));   // Output: true
        System.out.println(trie.search("app"));     // Output: false
        System.out.println(trie.startsWith("app")); // Output: true

        trie.insert("app");
        System.out.println(trie.search("app"));     // Output: true
    }
}`;

export const complexityRows = [
  {
    method: "Trie() constructor",
    time: "O(1)",
    space: "O(1)",
    detail: "Allocates a single empty root Node.",
  },
  {
    method: "insert(word)",
    time: "O(L)",
    space: "O(L) worst case",
    detail: "Creates at most L new nodes when no characters are shared.",
  },
  {
    method: "search(word)",
    time: "O(L)",
    space: "O(1)",
    detail: "Walks L child slots in constant time per character + checks isEnd.",
  },
  {
    method: "startsWith(prefix)",
    time: "O(L)",
    space: "O(1)",
    detail: "Walks L child slots in constant time per character without extra memory.",
  },
];
