export const date = "13 Dec 2026";

export const tableOfContent = [
  {
    num: "01",
    id: "why-java",
    label: "Why Java?",
  },
  {
    num: "02",
    id: "jdk-jre-jvm",
    label: "JDK, JRE & JVM Explained Simply",
  },
  {
    num: "03",
    id: "first-program",
    label: "Your First Java Program",
  },
  {
    num: "04",
    id: "compile-and-run",
    label: "Compiling and Running Java",
  },
  {
    num: "05",
    id: "checklist",
    label: "Quick Recap",
  },
];

export const calloutWora = [
  {
    k: "WRITE ONCE, RUN ANYWHERE",
    d: "In C or C++, code compiled for Windows won't run on macOS without recompiling. Java compiles your code once into portable 'bytecode' (.class), and the JVM runs that exact same file on Windows, Mac, or Linux.",
    bad: false,
    title: "CORE IDEA",
  },
];

export const breadcrumbs = [
  { link: "/blog", text: "Blog" },
  { link: "/blog/java", text: "Java" },
  { link: "", text: "Introduction" },
];

export const helloWorldCode = `// File name MUST match the public class name: HelloWorld.java
public class HelloWorld {

    // The main() method is the starting point of every Java program
    public static void main(String[] args) {
        System.out.println("Hello, Java!");
        // Output: Hello, Java!

        System.out.println(2 + 3);
        // Output: 5
    }
}`;

export const terminalCommandsCode = `# Check your installed Java version
java -version

# Step 1: Compile HelloWorld.java into bytecode (creates HelloWorld.class)
javac HelloWorld.java

# Step 2: Run the compiled program on the JVM
java HelloWorld
# Output: Hello, Java!
# Output: 5

# Shortcut (Java 11+): run a single .java file directly in one step
java HelloWorld.java`;
