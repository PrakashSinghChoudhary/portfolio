export const date = "13 Dec 2026";

export const tableOfContent = [
  {
    num: "01",
    id: "jdk-jre-jvm-layers",
    label: "JVM, JRE & JDK: What Each Layer Does",
  },
  {
    num: "02",
    id: "comparison-table",
    label: "Side-by-Side Comparison",
  },
  {
    num: "03",
    id: "bytecode-and-cafebabe",
    label: "From Hello.java to 0xCAFEBABE Bytecode",
  },
  {
    num: "04",
    id: "how-java-gets-faster",
    label: "Inside java Hello & Why JIT Gets Faster",
  },
  {
    num: "05",
    id: "checklist",
    label: "Quick Recap",
  },
];

export const calloutNestedBoxes = [
  {
    k: "ONE INSIDE ANOTHER: JDK > JRE > JVM",
    d: "Your CPU cannot read Java source code directly. Three nested layers bridge the gap: the JVM executes bytecode, the JRE adds Java's standard libraries so apps can run, and the JDK adds developer tools like javac so you can write and compile code.",
    bad: false,
    title: "CORE IDEA",
  },
];

export const calloutSameClassFile = [
  {
    k: "BYTECODE TARGETS THE JVM, NOT ONE CPU",
    d: "When javac compiles Hello.java into Hello.class, it produces bytecode—not Windows .exe or macOS machine code. Every valid .class file starts with the exact same 4 magic bytes: 0xCAFEBABE, ready to run on Windows, Mac, or Linux.",
    bad: false,
    title: "UNDER THE HOOD",
  },
];

export const breadcrumbs = [
  { link: "/blog", text: "Blog" },
  { link: "/blog/java", text: "Java" },
  { link: "", text: "JDK, JRE & JVM" },
];

export const compileAndInspectCode = `# 1. Compile source code (.java) into bytecode (.class) using the JDK's javac
javac Hello.java

# 2. Peek at the first 4 bytes of Hello.class (every Java class file starts with CAFEBABE!)
xxd -l 4 Hello.class
# Output: 00000000: cafe babe                                ....

# 3. Run the bytecode via the JVM
java Hello
# Output: Hello from the JVM!`;

export const jitWarmupDemoCode = `public class Hello {
    public static void main(String[] args) {
        System.out.println("Hello from the JVM!");
        // Output: Hello from the JVM!

        // A "hot" loop called thousands of times triggers the JIT Compiler:
        long sum = 0;
        for (int i = 1; i <= 100_000; i++) {
            sum += addOne(i);
        }
        System.out.println("Total: " + sum);
        // Output: Total: 5000150000
    }

    static int addOne(int x) {
        return x + 1; // Interpreted at first -> JIT-compiled to native CPU code once "hot"!
    }
}`;

export const layerComparisonRows = [
  {
    layer: "JVM (Java Virtual Machine)",
    contains: "ClassLoader, Bytecode Verifier, Interpreter, JIT Compiler, Garbage Collector",
    purpose: "Executes .class bytecode line by line and compiles hot code to native CPU instructions.",
    who: "Every Java app needs one at runtime (platform-dependent per OS).",
  },
  {
    layer: "JRE (Java Runtime Environment)",
    contains: "JVM + Java standard libraries (String, List, java.io, java.net)",
    purpose: "Provides the complete runtime environment needed to run compiled Java apps.",
    who: "End users or servers only running existing Java programs.",
  },
  {
    layer: "JDK (Java Development Kit)",
    contains: "JRE + Development tools (javac compiler, jdb debugger, jar, javadoc)",
    purpose: "Gives you everything required to write, compile, debug, and package Java code.",
    who: "Developers writing Java code (always install the JDK!).",
  },
];
