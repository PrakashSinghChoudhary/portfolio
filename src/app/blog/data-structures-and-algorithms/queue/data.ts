export const date = "13 Dec 2026";

export const tableOfContent = [
  {
    num: "01",
    id: "what-is-a-queue",
    label: "FIFO, Pointers & Big O Complexity",
  },
  {
    num: "02",
    id: "build-queue-from-scratch",
    label: "Building a Queue from Scratch in Java",
  },
  {
    num: "03",
    id: "java-built-in-queue",
    label: "Built-In Java: Queue & ArrayDeque",
  },
  {
    num: "04",
    id: "stack-vs-queue",
    label: "Stack vs. Queue & Real-World Uses",
  },
  {
    num: "05",
    id: "checklist",
    label: "Quick Recap",
  },
];

export const calloutFifo = [
  {
    k: "FIFO: FIRST IN, FIRST OUT",
    d: "Think of a coffee shop line. The first person in line gets served first (dequeue), and every new customer joins at the back of the line (enqueue).",
    bad: false,
    title: "CORE CONCEPT",
  },
];

export const calloutOfferVsAdd = [
  {
    k: "offer() / poll() VS. add() / remove()",
    d: "Java's Queue interface gives you two sets of methods. offer() and poll() return false or null if a queue is full or empty, whereas add() and remove() throw an exception. Using offer(), poll(), and peek() avoids surprise crashes.",
    bad: false,
    title: "JAVA QUEUE API TIP",
  },
];

export const breadcrumbs = [
  { link: "/blog", text: "Blog" },
  { link: "/blog/data-structures-and-algorithms", text: "DSA in Java" },
  { link: "", text: "Queue" },
];

export const customQueueCode = `public class Queue {
    private Node first;
    private Node last;
    private int length;

    static class Node {
        int value;
        Node next;

        Node(int value) {
            this.value = value;
        }
    }

    public Queue(int value) {
        Node newNode = new Node(value);
        first = newNode;
        last = newNode;
        length = 1;
    }

    // Add to the back (last) -> O(1)
    public void enqueue(int value) {
        Node newNode = new Node(value);
        if (length == 0) {
            first = newNode;
            last = newNode;
        } else {
            last.next = newNode;
            last = newNode;
        }
        length++;
    }

    // Remove from the front (first) -> O(1)
    public Node dequeue() {
        if (length == 0) return null;
        Node temp = first;
        if (length == 1) {
            first = null;
            last = null;
        } else {
            first = first.next;
            temp.next = null;
        }
        length--;
        return temp;
    }

    public int peek() {
        if (length == 0) throw new IllegalStateException("Queue is empty");
        return first.value;
    }

    public int length() { return length; }

    public static void main(String[] args) {
        Queue line = new Queue(10);
        line.enqueue(20);
        line.enqueue(30);

        System.out.println("Front of line: " + line.peek());
        // Output: Front of line: 10

        System.out.println("Served: " + line.dequeue().value);
        // Output: Served: 10

        System.out.println("Next up: " + line.peek() + ", waiting=" + line.length());
        // Output: Next up: 20, waiting=2
    }
}`;

export const builtInQueueCode = `import java.util.ArrayDeque;
import java.util.Queue;

public class BuiltInQueueDemo {
    public static void main(String[] args) {
        Queue<String> jobs = new ArrayDeque<>();

        // Enqueue jobs at the back -> O(1)
        jobs.offer("send-welcome-email");
        jobs.offer("generate-invoice");
        jobs.offer("sync-analytics");

        // Peek without removing -> O(1)
        System.out.println("Next job: " + jobs.peek());
        // Output: Next job: send-welcome-email

        // Process FIFO order -> O(1) per poll()
        while (!jobs.isEmpty()) {
            System.out.println("Running: " + jobs.poll());
        }
        // Output: Running: send-welcome-email
        // Output: Running: generate-invoice
        // Output: Running: sync-analytics
    }
}`;

export const queueBigORows = [
  { op: "enqueue(value)", time: "O(1)", why: "Adds at 'last' pointer directly without scanning" },
  { op: "dequeue()", time: "O(1)", why: "Removes from 'first' pointer directly without shifting" },
  { op: "peek()", time: "O(1)", why: "Reads first.value in one step" },
  { op: "search(value)", time: "O(n)", why: "Must walk from first toward last sequentially" },
];
