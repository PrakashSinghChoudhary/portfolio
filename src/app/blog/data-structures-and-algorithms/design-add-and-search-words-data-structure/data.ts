export const date = "29 Dec 2026";

export const tableOfContent = [
  {
    num: "01",
    id: "animated-wildcard-dfs",
    label: "Live Animation: Trie + Wildcard '.' Backtracking",
  },
  {
    num: "02",
    id: "why-dot-needs-recursion",
    label: "Exact Match vs. Wildcard Branching",
  },
  {
    num: "03",
    id: "java-solution",
    label: "Complete Java Solution (WordDictionary)",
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

export const calloutWildcardIdea = [
  {
    k: "TRIE + RECURSIVE DFS ON '.'",
    d: "Adding a word is identical to a standard Trie. When searching, normal letters follow one deterministic slot node.children[ch - 'a'], while a '.' wildcard uses DFS to try every non-null child until one branch returns true.",
    bad: false,
    title: "LEETCODE #211 • MEDIUM",
  },
];

export const calloutReturnTrueTrap = [
  {
    k: "NEVER RETURN dfs(...) DIRECTLY INSIDE THE '.' LOOP",
    d: "If you write return dfs(word, idx + 1, child) inside the loop over 26 children, the VERY FIRST failed branch returns false and skips all remaining letters! Only return true immediately if a child succeeds; return false after the loop finishes.",
    bad: true,
    title: "BACKTRACKING BUG TO AVOID",
  },
];

export const breadcrumbs = [
  { link: "/blog", text: "Blog" },
  { link: "/blog/data-structures-and-algorithms", text: "DSA in Java" },
  { link: "", text: "Add & Search Words (WordDictionary)" },
];

export const wordDictionaryCode = `class WordDictionary {
    private static class Node {
        Node[] children = new Node[26];
        boolean isEnd = false;
    }

    private final Node root;

    public WordDictionary() {
        root = new Node();
    }

    // Standard Trie insertion -> O(L)
    public void addWord(String word) {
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

    public boolean search(String word) {
        return dfs(word, 0, root);
    }

    private boolean dfs(String word, int index, Node node) {
        // Base case: reached end of search pattern
        if (index == word.length()) {
            return node.isEnd;
        }

        char ch = word.charAt(index);

        // Case 1: Wildcard '.' -> branch across all existing children
        if (ch == '.') {
            for (Node child : node.children) {
                if (child != null && dfs(word, index + 1, child)) {
                    return true; // short-circuit on first match!
                }
            }
            return false; // none of the branches matched
        }

        // Case 2: Exact character -> single deterministic step
        Node next = node.children[ch - 'a'];
        return next != null && dfs(word, index + 1, next);
    }

    public static void main(String[] args) {
        WordDictionary dict = new WordDictionary();
        dict.addWord("bad");
        dict.addWord("dad");
        dict.addWord("mad");
        dict.addWord("box");

        System.out.println(dict.search("pad")); // Output: false
        System.out.println(dict.search("bad")); // Output: true
        System.out.println(dict.search(".ad")); // Output: true
        System.out.println(dict.search("b..")); // Output: true
        System.out.println(dict.search("b.x")); // Output: true
    }
}`;

export const complexityRows = [
  {
    op: "addWord(word)",
    time: "O(L)",
    space: "O(L) new nodes",
    detail: "Standard Trie insertion of length L = word.length().",
  },
  {
    op: "search(word) — no '.'",
    time: "O(L)",
    space: "O(L) call stack",
    detail: "Follows 1 deterministic path from root.",
  },
  {
    op: "search(word) — with '.'",
    time: "O(26^d · L) / O(M)",
    space: "O(L) call stack",
    detail: "d = number of dots (≤ 2 on LeetCode → ≤ 676 branches), capped by total Trie nodes M.",
  },
];
