export const date = "09 Dec 2026";

export const tableOfContent = [
  {
    num: "01",
    id: "linked-list-vs-array",
    label: "LinkedList vs. Array & Big O",
  },
  {
    num: "02",
    id: "node-and-constructor",
    label: "Under the Hood: Node & Constructor",
  },
  {
    num: "03",
    id: "append-and-prepend",
    label: "Adding Nodes: append() & prepend()",
  },
  {
    num: "04",
    id: "remove-first-and-last",
    label: "Removing Nodes: removeFirst() & removeLast()",
  },
  {
    num: "05",
    id: "index-operations",
    label: "Index Operations: get(), set(), insert(), remove()",
  },
  {
    num: "06",
    id: "reverse-linked-list",
    label: "Reversing In-Place: reverse()",
  },
  {
    num: "07",
    id: "complete-linkedlist-java",
    label: "Complete LinkedList.java Implementation",
  },
  {
    num: "08",
    id: "checklist",
    label: "Quick Recap",
  },
];

export const calloutWhatIsLinkedList = [
  {
    k: "NODES + POINTERS, NOT CONTIGUOUS INDEXES",
    d: "Unlike an array, a Singly Linked List does not store items side by side in memory. Each Node holds a value and a 'next' reference pointing to the next Node, with head at the front, tail at the back, and null at the end.",
    bad: false,
    title: "CORE CONCEPT",
  },
];

export const calloutRemoveLastTrap = [
  {
    k: "WHY removeLast() IS O(n)",
    d: "In a Singly Linked List, pointers only go forward (node.next). To remove the tail node, we cannot step backward from tail—we must walk from head with two pointers (pre and temp) until temp reaches tail.",
    bad: true,
    title: "POINTER RULE",
  },
];

export const breadcrumbs = [
  { link: "/blog", text: "Blog" },
  { link: "/blog/data-structures-and-algorithms/big-o", text: "DSA in Java" },
  { link: "", text: "LinkedList" },
];

export const nodeConstructorCode = `public class LinkedList {
    private Node head;
    private Node tail;
    private int length;

    public static class Node {
        int value;
        Node next;

        Node(int value) {
            this.value = value;
        }
    }

    // Constructor initializes the list with a single starting node
    public LinkedList(int value) {
        Node newNode = new Node(value);
        head = newNode;
        tail = newNode;
        length = 1;
    }
}`;

export const appendPrependCode = `// Add node to the END -> O(1)
public void append(int value) {
    Node newNode = new Node(value);
    if (length == 0) {
        head = newNode;
        tail = newNode;
    } else {
        tail.next = newNode;
        tail = newNode;
    }
    length++;
}

// Add node to the START -> O(1)
public void prepend(int value) {
    Node newNode = new Node(value);
    if (length == 0) {
        head = newNode;
        tail = newNode;
    } else {
        newNode.next = head;
        head = newNode;
    }
    length++;
}`;

export const removeFirstLastCode = `// Remove FIRST node -> O(1)
public Node removeFirst() {
    if (length == 0) return null;
    Node temp = head;
    head = head.next;
    temp.next = null; // Detach removed node for clean GC
    length--;
    if (length == 0) {
        tail = null;
    }
    return temp;
}

// Remove LAST node -> O(n) (must walk from head to find node before tail)
public Node removeLast() {
    if (length == 0) return null;
    Node temp = head;
    Node pre = head;
    while (temp.next != null) {
        pre = temp;
        temp = temp.next;
    }
    tail = pre;
    tail.next = null;
    length--;
    if (length == 0) {
        head = null;
        tail = null;
    }
    return temp;
}`;

export const indexOpsCode = `// Walk to index -> O(n)
public Node get(int index) {
    if (index < 0 || index >= length) return null;
    Node temp = head;
    for (int i = 0; i < index; i++) {
        temp = temp.next;
    }
    return temp;
}

// Update value at index -> O(n)
public boolean set(int index, int value) {
    Node temp = get(index);
    if (temp != null) {
        temp.value = value;
        return true;
    }
    return false;
}

// Insert new node at any index -> O(n)
public boolean insert(int index, int value) {
    if (index < 0 || index > length) return false;
    if (index == 0) {
        prepend(value);
        return true;
    }
    if (index == length) {
        append(value);
        return true;
    }
    Node newNode = new Node(value);
    Node temp = get(index - 1);
    newNode.next = temp.next;
    temp.next = newNode;
    length++;
    return true;
}

// Remove node at any index -> O(n)
public Node remove(int index) {
    if (index < 0 || index >= length) return null;
    if (index == 0) return removeFirst();
    if (index == length - 1) return removeLast();

    Node prev = get(index - 1);
    Node temp = prev.next;
    prev.next = temp.next;
    temp.next = null;
    length--;
    return temp;
}`;

export const reverseCode = `// Reverse entire list in-place -> O(n) time, O(1) space
public void reverse() {
    Node temp = head;
    head = tail;
    tail = temp;

    Node after;
    Node before = null;

    for (int i = 0; i < length; i++) {
        after = temp.next;   // 1. Save remaining list
        temp.next = before;  // 2. Flip pointer backward!
        before = temp;       // 3. Advance before
        temp = after;        // 4. Advance temp
    }
}`;

export const completeLinkedListCode = `public class LinkedList {
    private Node head;
    private Node tail;
    private int length;

    public static class Node {
        int value;
        Node next;

        Node(int value) {
            this.value = value;
        }
    }

    public LinkedList(int value) {
        Node newNode = new Node(value);
        head = newNode;
        tail = newNode;
        length = 1;
    }

    public void append(int value) {
        Node newNode = new Node(value);
        if (length == 0) {
            head = newNode;
            tail = newNode;
        } else {
            tail.next = newNode;
            tail = newNode;
        }
        length++;
    }

    public void prepend(int value) {
        Node newNode = new Node(value);
        if (length == 0) {
            head = newNode;
            tail = newNode;
        } else {
            newNode.next = head;
            head = newNode;
        }
        length++;
    }

    public Node removeLast() {
        if (length == 0) return null;
        Node temp = head;
        Node pre = head;
        while (temp.next != null) {
            pre = temp;
            temp = temp.next;
        }
        tail = pre;
        tail.next = null;
        length--;
        if (length == 0) {
            head = null;
            tail = null;
        }
        return temp;
    }

    public Node removeFirst() {
        if (length == 0) return null;
        Node temp = head;
        head = head.next;
        temp.next = null;
        length--;
        if (length == 0) {
            tail = null;
        }
        return temp;
    }

    public Node get(int index) {
        if (index < 0 || index >= length) return null;
        Node temp = head;
        for (int i = 0; i < index; i++) {
            temp = temp.next;
        }
        return temp;
    }

    public boolean set(int index, int value) {
        Node temp = get(index);
        if (temp != null) {
            temp.value = value;
            return true;
        }
        return false;
    }

    public boolean insert(int index, int value) {
        if (index < 0 || index > length) return false;
        if (index == 0) { prepend(value); return true; }
        if (index == length) { append(value); return true; }
        Node newNode = new Node(value);
        Node temp = get(index - 1);
        newNode.next = temp.next;
        temp.next = newNode;
        length++;
        return true;
    }

    public Node remove(int index) {
        if (index < 0 || index >= length) return null;
        if (index == 0) return removeFirst();
        if (index == length - 1) return removeLast();
        Node prev = get(index - 1);
        Node temp = prev.next;
        prev.next = temp.next;
        temp.next = null;
        length--;
        return temp;
    }

    public void reverse() {
        Node temp = head;
        head = tail;
        tail = temp;
        Node after;
        Node before = null;
        for (int i = 0; i < length; i++) {
            after = temp.next;
            temp.next = before;
            before = temp;
            temp = after;
        }
    }

    public void printList() {
        Node temp = head;
        StringBuilder sb = new StringBuilder();
        while (temp != null) {
            sb.append(temp.value).append(" -> ");
            temp = temp.next;
        }
        sb.append("null");
        System.out.println(sb);
    }

    public int getLength() { return length; }

    public static void main(String[] args) {
        LinkedList list = new LinkedList(10);
        list.append(20);
        list.append(30);
        list.prepend(5);
        list.printList();
        // Output: 5 -> 10 -> 20 -> 30 -> null

        list.insert(2, 15);
        list.set(0, 1);
        list.printList();
        // Output: 1 -> 10 -> 15 -> 20 -> 30 -> null

        list.remove(2);     // removes 15
        list.removeFirst(); // removes 1
        list.removeLast();  // removes 30
        list.printList();
        // Output: 10 -> 20 -> null

        list.append(30);
        list.reverse();
        list.printList();
        // Output: 30 -> 20 -> 10 -> null
    }
}`;
