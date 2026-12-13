export const date = "13 Dec 2026";

export const tableOfContent = [
  {
    num: "01",
    id: "variables-and-final",
    label: "Variables, Assignment & final",
  },
  {
    num: "02",
    id: "eight-primitive-types",
    label: "The 8 Primitive Data Types",
  },
  {
    num: "03",
    id: "primitive-vs-reference",
    label: "Primitive vs. Reference Types",
  },
  {
    num: "04",
    id: "type-casting",
    label: "Type Casting & Integer Division",
  },
  {
    num: "05",
    id: "checklist",
    label: "Quick Recap",
  },
];

export const calloutLabeledBox = [
  {
    k: "A VARIABLE IS A LABELED BOX",
    d: "Think of a variable as a storage box with a label on the front (its name) and a rule about what fits inside (its data type). Because Java is statically typed, you pick the type when creating the box—catching mismatches before your code ever runs.",
    bad: false,
    title: "SIMPLE IDEA",
  },
];

export const calloutIntDivision = [
  {
    k: "WATCH OUT FOR INTEGER DIVISION",
    d: "Dividing two int values throws away the decimal part! In Java, 5 / 2 evaluates to 2, not 2.5. Cast at least one side to double (or write 5.0 / 2) whenever you want decimals.",
    bad: true,
    title: "COMMON GOTCHA",
  },
];

export const breadcrumbs = [
  { link: "/blog", text: "Blog" },
  { link: "/blog/java", text: "Java" },
  { link: "", text: "Variables & Data Types" },
];

export const variablesBasicsCode = `public class Main {
    public static void main(String[] args) {
        // 1. Declare and assign in one step: type name = value;
        int score = 85;
        String player = "Aarav";

        // 2. Variables can change over time
        score = 92;
        System.out.println(player + ": " + score);
        // Output: Aarav: 92

        // 3. Use 'final' when a value must never change (constant)
        final int MAX_LIVES = 3;
        // MAX_LIVES = 4; // Compile error! Cannot reassign a final variable

        // 4. Local type inference with 'var' (Java 10+)
        var level = "Beginner"; // Java infers String from the right-hand side
        System.out.println("Lives=" + MAX_LIVES + ", Level=" + level);
        // Output: Lives=3, Level=Beginner
    }
}`;

export const primitiveTypesCode = `public class PrimitiveShowcase {
    public static void main(String[] args) {
        // Whole numbers
        byte smallNum = 120;                 // 1 byte  (-128 to 127)
        short year = 2026;                   // 2 bytes (-32,768 to 32,767)
        int population = 1_400_000;          // 4 bytes (default whole number type)
        long views = 9_500_000_000L;         // 8 bytes (note the 'L' suffix)

        // Decimal numbers
        float discount = 12.5f;              // 4 bytes (note the 'f' suffix)
        double price = 499.99;               // 8 bytes (default decimal type)

        // Single character & true/false
        char grade = 'A';                    // 2 bytes (single quotes!)
        boolean isLoggedIn = true;           // true or false

        System.out.println("Views: " + views + ", Price: " + price);
        // Output: Views: 9500000000, Price: 499.99

        System.out.println("Grade: " + grade + ", Logged in: " + isLoggedIn);
        // Output: Grade: A, Logged in: true
    }
}`;

export const primitiveVsReferenceCode = `import java.util.Arrays;

public class MemoryBehavior {
    public static void main(String[] args) {
        // PRIMITIVES store their own independent copy
        int a = 10;
        int b = a;
        b = 99;
        System.out.println("a=" + a + ", b=" + b);
        // Output: a=10, b=99  (changing b did NOT affect a)

        // REFERENCE TYPES store a pointer to the same object/array
        int[] nums1 = { 1, 2, 3 };
        int[] nums2 = nums1; // copies the address, NOT the array
        nums2[0] = 99;

        System.out.println("nums1=" + Arrays.toString(nums1));
        // Output: nums1=[99, 2, 3]  (both point to the same array!)

        // A reference variable can also hold 'null' (pointing to nothing)
        String middleName = null;
        System.out.println(middleName);
        // Output: null
    }
}`;

export const castingCode = `public class CastingDemo {
    public static void main(String[] args) {
        // 1. Widening (automatic, safe: smaller type -> larger type)
        int items = 5;
        double exactItems = items; // int fits comfortably inside double
        System.out.println(exactItems);
        // Output: 5.0

        // 2. Narrowing (manual cast required: may lose data!)
        double total = 99.95;
        int wholeRupees = (int) total; // drops .95, does NOT round!
        System.out.println(wholeRupees);
        // Output: 99

        // 3. Integer division vs. double division
        int a = 5;
        int b = 2;
        System.out.println("5 / 2 = " + (a / b));
        // Output: 5 / 2 = 2

        System.out.println("(double) 5 / 2 = " + ((double) a / b));
        // Output: (double) 5 / 2 = 2.5
    }
}`;

export const primitiveRows = [
  { type: "byte", size: "1 byte", stores: "Tiny whole numbers (-128 to 127)", example: "byte age = 25;" },
  { type: "short", size: "2 bytes", stores: "Small whole numbers (-32,768 to 32,767)", example: "short port = 8080;" },
  { type: "int", size: "4 bytes", stores: "Whole numbers (~±2.1 billion) — default", example: "int users = 50_000;" },
  { type: "long", size: "8 bytes", stores: "Very large whole numbers (needs L)", example: "long id = 9_000_000_000L;" },
  { type: "float", size: "4 bytes", stores: "Decimals (~6–7 digits, needs f)", example: "float rate = 4.5f;" },
  { type: "double", size: "8 bytes", stores: "Precise decimals (~15 digits) — default", example: "double price = 19.99;" },
  { type: "char", size: "2 bytes", stores: "One Unicode character (single quotes)", example: "char grade = 'A';" },
  { type: "boolean", size: "1 bit*", stores: "Logical flag (only true or false)", example: "boolean active = true;" },
];
