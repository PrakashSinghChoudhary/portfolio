export const date = "13 Dec 2026";

export const tableOfContent = [
  {
    num: "01",
    id: "what-is-a-stack",
    label: "LIFO & Big O Complexity",
  },
  {
    num: "02",
    id: "build-stack-from-scratch",
    label: "Building a Stack from Scratch in Java",
  },
  {
    num: "03",
    id: "java-built-in-stack",
    label: "Built-In Java: ArrayDeque vs. Legacy Stack",
  },
  {
    num: "04",
    id: "real-world-uses",
    label: "Where Stacks Are Used",
  },
  {
    num: "05",
    id: "checklist",
    label: "Quick Recap",
  },
];

export const calloutLifo = [
  {
    k: "LIFO: LAST IN, FIRST OUT",
    d: "Think of a stack of dinner plates. You always place a new plate on the top, and you always take the top plate off first. You never pull a plate out from the middle.",
    bad: false,
    title: "CORE CONCEPT",
  },
];

export const calloutLegacyStack = [
  {
    k: "PREFER ArrayDeque OVER java.util.Stack",
    d: "Java's legacy java.util.Stack class inherits from Vector, which synchronizes every method and hurts single-threaded speed. In modern Java, always use Deque<T> stack = new ArrayDeque<>() instead.",
    bad: true,
    title: "MODERN JAVA BEST PRACTICE",
  },
];

export const breadcrumbs = [
  { link: "/blog", text: "Blog" },
  { link: "/blog/data-structures-and-algorithms", text: "DSA in Java" },
  { link: "", text: "Stack" },
];

export const customStackCode = `public class Stack {
    private Node top;
    private int height;

    static class Node {
        int value;
        Node next;

        Node(int value) {
            this.value = value;
        }
    }

    public Stack(int value) {
        top = new Node(value);
        height = 1;
    }

    // Add to the top -> O(1)
    public void push(int value) {
        Node newNode = new Node(value);
        newNode.next = top; // point new node down to current top
        top = newNode;      // move top up
        height++;
    }

    // Remove and return the top item -> O(1)
    public Node pop() {
        if (height == 0) return null;
        Node temp = top;
        top = top.next;     // step top down one node
        temp.next = null;   // detach removed node
        height--;
        return temp;
    }

    // Look at the top item without removing it -> O(1)
    public int peek() {
        if (height == 0) throw new IllegalStateException("Stack is empty");
        return top.value;
    }

    public int height() { return height; }

    public static void main(String[] args) {
        Stack myStack = new Stack(10);
        myStack.push(20);
        myStack.push(30);

        System.out.println("Top item: " + myStack.peek());
        // Output: Top item: 30

        System.out.println("Popped: " + myStack.pop().value);
        // Output: Popped: 30

        System.out.println("New top: " + myStack.peek() + ", height=" + myStack.height());
        // Output: New top: 20, height=2
    }
}`;

export const builtInArrayDequeCode = `import java.util.ArrayDeque;
import java.util.Deque;

public class BuiltInStackDemo {
    public static void main(String[] args) {
        Deque<String> history = new ArrayDeque<>();

        // push, peek, pop all run in O(1)
        history.push("home");
        history.push("blog");
        history.push("dsa/stack");

        System.out.println("Current page: " + history.peek());
        // Output: Current page: dsa/stack

        // Clicking the browser Back button
        String closed = history.pop();
        System.out.println("Left: " + closed + " -> Back to: " + history.peek());
        // Output: Left: dsa/stack -> Back to: blog
    }
}`;

export const stackBigORows = [
  { op: "push(value)", time: "O(1)", why: "Only links newNode.next = top and updates top" },
  { op: "pop()", time: "O(1)", why: "Only moves top = top.next and returns the old top" },
  { op: "peek()", time: "O(1)", why: "Reads top.value directly without modifying links" },
  { op: "search(value)", time: "O(n)", why: "No random access—must walk down from top" },
];
