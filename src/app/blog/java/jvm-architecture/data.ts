export const date = "13 Dec 2026";

export const tableOfContent = [
  {
    num: "01",
    id: "what-is-jvm",
    label: "What Is the JVM & How It Fits In",
  },
  {
    num: "02",
    id: "classloader-subsystem",
    label: "ClassLoader Subsystem (Load, Link, Init)",
  },
  {
    num: "03",
    id: "runtime-data-areas",
    label: "Runtime Data Areas: Shared vs. Per-Thread",
  },
  {
    num: "04",
    id: "execution-engine-and-gc",
    label: "Execution Engine: Interpreter, JIT & GC",
  },
  {
    num: "05",
    id: "jni-and-native",
    label: "JNI & Native Method Interface",
  },
  {
    num: "06",
    id: "checklist",
    label: "Quick Recap",
  },
];

export const calloutBytecodeBridge = [
  {
    k: "BYTECODE IS THE BRIDGE",
    d: "The JVM never reads your .java source code directly. First, javac converts your code into .class bytecode. Then the JVM acts as a software computer that translates that bytecode into native CPU instructions for whatever OS it runs on.",
    bad: false,
    title: "CORE IDEA",
  },
];

export const calloutStackVsHeap = [
  {
    k: "STACKOVERFLOWERROR VS. OUTOFMEMORYERROR",
    d: "Deep or infinite recursion fills up a thread's fixed JVM Stack and throws StackOverflowError. Creating too many live objects that fill the Heap (and cannot be garbage-collected) throws OutOfMemoryError: Java heap space.",
    bad: true,
    title: "TWO CLASSIC MEMORY ERRORS",
  },
];

export const breadcrumbs = [
  { link: "/blog", text: "Blog" },
  { link: "/blog/java", text: "Java" },
  { link: "", text: "JVM Architecture" },
];

export const classLoaderCode = `public class ClassLoaderDemo {

    // Preparation phase sets 'count = 0' first;
    // Initialization phase sets 'count = 10' and runs the static block.
    static int count = 10;

    static {
        System.out.println("Static block ran during Initialization! count=" + count);
    }

    public static void main(String[] args) {
        // 1. Loaded by Bootstrap ClassLoader (written in C/C++, printed as null)
        System.out.println("String loader  : " + String.class.getClassLoader());
        // Output: String loader  : null

        // 2. Loaded by Platform ClassLoader (e.g., java.sql classes)
        System.out.println("SQL Date loader: " + java.sql.Date.class.getClassLoader());
        // Output: SQL Date loader: jdk.internal.loader.ClassLoaders$PlatformClassLoader@...

        // 3. Loaded by Application ClassLoader (your classpath classes)
        System.out.println("App loader     : " + ClassLoaderDemo.class.getClassLoader());
        // Output: App loader     : jdk.internal.loader.ClassLoaders$AppClassLoader@...
    }
}`;

export const stackVsHeapCode = `class Order {
    int amount; // Lives inside the Order object on the HEAP

    Order(int amount) {
        this.amount = amount;
    }
}

public class MemoryTrace {
    public static void main(String[] args) {
        // 'orderId' (primitive) and 'myOrder' (reference) live in main()'s STACK frame.
        int orderId = 101;
        Order myOrder = new Order(500); // 'new Order(500)' lives on the HEAP

        printSummary(orderId, myOrder);
        // Once printSummary() returns, its stack frame is popped immediately.
    }

    static void printSummary(int id, Order order) {
        // A new STACK frame is pushed for printSummary() with 'id' and 'order'
        System.out.println("Order #" + id + " = Rs." + order.amount);
        // Output: Order #101 = Rs.500
    }
}`;

export const runtimeAreasRows = [
  {
    area: "Heap",
    scope: "Shared (All Threads)",
    stores: "All objects created with 'new', instance fields, and arrays.",
    gc: "Yes (Young + Old Gen)",
  },
  {
    area: "Metaspace (Method Area)",
    scope: "Shared (All Threads)",
    stores: "Class metadata, method bytecode, static variables, runtime constant pool.",
    gc: "Native OS memory",
  },
  {
    area: "JVM Stack",
    scope: "Private (Per Thread)",
    stores: "LIFO stack frames: local variables, operand stack, return addresses.",
    gc: "Auto-popped on return",
  },
  {
    area: "PC Register",
    scope: "Private (Per Thread)",
    stores: "Address of the currently executing JVM instruction for that thread.",
    gc: "N/A",
  },
  {
    area: "Native Method Stack",
    scope: "Private (Per Thread)",
    stores: "Call frames for native C/C++ methods invoked through JNI.",
    gc: "OS-managed",
  },
];
