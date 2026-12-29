export const date = "29 Dec 2026";

export const tableOfContent = [
  {
    num: "01",
    id: "interactive-trie-animation",
    label: "Animated Trace & Live Trie Playground",
  },
  {
    num: "02",
    id: "how-trie-works",
    label: "How a Trie Stores Prefixes & TrieNode Memory",
  },
  {
    num: "03",
    id: "big-o-comparison",
    label: "Trie vs. HashSet vs. Sorted Array (Big O)",
  },
  {
    num: "04",
    id: "complete-trie-java",
    label: "Complete Trie Implementation in Java",
  },
  {
    num: "05",
    id: "unicode-hashmap-variant",
    label: "Handling Unicode & Large Alphabets",
  },
  {
    num: "06",
    id: "checklist",
    label: "Quick Recap",
  },
];

export const calloutPrefixSharing = [
  {
    k: "ONE CHARACTER PER EDGE, PREFIXES SHARED",
    d: "A Trie (pronounced 'try', from retrieval) stores strings character-by-character from root to leaf. Words starting with the same letters share the exact same upper nodes, making prefix lookups O(L) regardless of how many million words exist.",
    bad: false,
    title: "CORE IDEA",
  },
];

export const calloutDeleteTrap = [
  {
    k: "CAREFUL WHEN DELETING A WORD FROM A TRIE",
    d: "Never blindly null out 'car' just because you deleted 'card'—they share nodes c -> a -> r! Flip isEndOfWord = false at the end of the deleted word first, and only prune nodes upward if they have zero children and are not another word's end.",
    bad: true,
    title: "DELETION RULE",
  },
];

export const breadcrumbs = [
  { link: "/blog", text: "Blog" },
  { link: "/blog/data-structures-and-algorithms", text: "DSA in Java" },
  { link: "", text: "Trie (Prefix Tree)" },
];

export const completeTrieJavaCode = `import java.util.ArrayList;
import java.util.List;

public class Trie {
    private static class TrieNode {
        TrieNode[] children = new TrieNode[26]; // slots 'a'..'z'
        boolean isEndOfWord = false;
    }

    private final TrieNode root = new TrieNode();

    // 1. Insert a lowercase word -> O(L), where L = word.length()
    public void insert(String word) {
        TrieNode curr = root;
        for (char ch : word.toCharArray()) {
            int idx = ch - 'a';
            if (curr.children[idx] == null) {
                curr.children[idx] = new TrieNode();
            }
            curr = curr.children[idx];
        }
        curr.isEndOfWord = true;
    }

    // Helper: walk down the Trie for any string (returns null if path breaks)
    private TrieNode findNode(String str) {
        TrieNode curr = root;
        for (char ch : str.toCharArray()) {
            int idx = ch - 'a';
            if (curr.children[idx] == null) {
                return null;
            }
            curr = curr.children[idx];
        }
        return curr;
    }

    // 2. Exact word check -> O(L)
    public boolean search(String word) {
        TrieNode node = findNode(word);
        return node != null && node.isEndOfWord;
    }

    // 3. Prefix check -> O(L)
    public boolean startsWith(String prefix) {
        return findNode(prefix) != null;
    }

    // 4. Autocomplete all words starting with prefix -> O(L + K)
    public List<String> autocomplete(String prefix) {
        List<String> results = new ArrayList<>();
        TrieNode start = findNode(prefix);
        if (start == null) return results;

        collectWords(start, new StringBuilder(prefix), results);
        return results;
    }

    private void collectWords(TrieNode node, StringBuilder path, List<String> results) {
        if (node.isEndOfWord) {
            results.add(path.toString());
        }
        for (int i = 0; i < 26; i++) {
            if (node.children[i] != null) {
                path.append((char) ('a' + i));
                collectWords(node.children[i], path, results);
                path.deleteCharAt(path.length() - 1); // backtrack
            }
        }
    }

    // 5. Delete a word safely without breaking shared prefixes -> O(L)
    public void delete(String word) {
        deleteHelper(root, word, 0);
    }

    private boolean deleteHelper(TrieNode node, String word, int depth) {
        if (depth == word.length()) {
            if (!node.isEndOfWord) return false;
            node.isEndOfWord = false;
            return isEmpty(node); // prune only if no children remain
        }
        int idx = word.charAt(depth) - 'a';
        TrieNode child = node.children[idx];
        if (child == null) return false;

        boolean shouldPrune = deleteHelper(child, word, depth + 1);
        if (shouldPrune) {
            node.children[idx] = null;
            return !node.isEndOfWord && isEmpty(node);
        }
        return false;
    }

    private boolean isEmpty(TrieNode node) {
        for (TrieNode child : node.children) {
            if (child != null) return false;
        }
        return true;
    }

    public static void main(String[] args) {
        Trie trie = new Trie();
        for (String w : new String[]{"car", "card", "care", "cat", "dog"}) {
            trie.insert(w);
        }

        System.out.println("search(\\"ca\\"): " + trie.search("ca"));
        // Output: search("ca"): false

        System.out.println("startsWith(\\"ca\\"): " + trie.startsWith("ca"));
        // Output: startsWith("ca"): true

        System.out.println("autocomplete(\\"car\\"): " + trie.autocomplete("car"));
        // Output: autocomplete("car"): [car, card, care]

        trie.delete("card");
        System.out.println("after delete(\\"card\\"): " + trie.autocomplete("car"));
        // Output: after delete("card"): [car, care]
    }
}`;

export const hashMapTrieVariantCode = `import java.util.HashMap;
import java.util.Map;

class FlexibleTrieNode {
    // Use a Map instead of TrieNode[26] for Unicode, digits, or punctuation
    Map<Character, FlexibleTrieNode> children = new HashMap<>();
    boolean isEndOfWord = false;
}`;

export const trieBigORows = [
  {
    op: "insert(word)",
    trie: "O(L)",
    hashSet: "O(L)",
    sortedArray: "O(N · L)",
    notes: "L = word length; Trie allocates at most L nodes",
  },
  {
    op: "search(word)",
    trie: "O(L)",
    hashSet: "O(L)",
    sortedArray: "O(L log N)",
    notes: "Trie avoids hash collisions completely",
  },
  {
    op: "startsWith(prefix)",
    trie: "O(L)",
    hashSet: "O(N · L)",
    sortedArray: "O(L log N)",
    notes: "HashSet must scan all N stored words!",
  },
  {
    op: "autocomplete(prefix)",
    trie: "O(L + K)",
    hashSet: "O(N · L)",
    sortedArray: "O(L log N + K)",
    notes: "K = total characters across matching results",
  },
  {
    op: "delete(word)",
    trie: "O(L)",
    hashSet: "O(L)",
    sortedArray: "O(N · L)",
    notes: "Unmarks isEndOfWord and prunes unused tail nodes",
  },
];
