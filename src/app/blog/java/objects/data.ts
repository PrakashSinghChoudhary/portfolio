export const date = "04 Dec 2026";

export const tableOfContent = [
  {
    num: "01",
    id: "class-vs-object",
    label: "Class vs. Object",
  },
  {
    num: "02",
    id: "creating-objects",
    label: "Creating Objects with 'new'",
  },
  {
    num: "03",
    id: "using-dot-notation",
    label: "Using Fields & Methods with Dot (.)",
  },
  {
    num: "04",
    id: "object-references",
    label: "How Object Variables Work (Remote Analogy)",
  },
  {
    num: "05",
    id: "checklist",
    label: "Quick Recap",
  },
];

export const calloutObject = [
  {
    k: "FROM BLUEPRINT TO REAL THING",
    d: "If a class is a cookie cutter, an object is the actual cookie you can eat. You only need one cookie cutter (class), and you can stamp out as many separate cookies (objects) as you like.",
    bad: false,
    title: "SIMPLE IDEA",
  },
];

export const calloutNullTrap = [
  {
    k: "WHAT IS NULL?",
    d: "When an object variable is set to null, it means the variable isn't pointing to any real object yet (like an unpaired TV remote). Calling a method on null crashes your program with a NullPointerException.",
    bad: true,
    title: "WATCH OUT",
  },
];

export const breadcrumbs = [
  { link: "/blog", text: "Blog" },
  { link: "/blog/java/objects", text: "Java" },
  { link: "", text: "Objects" },
];

export const creatingObjectsCode = `class Dog {
    String name;
    int age;

    Dog(String name, int age) {
        this.name = name;
        this.age = age;
    }

    void bark() {
        System.out.println(name + " says: Woof!");
    }
}

public class Main {
    public static void main(String[] args) {
        // Creating two separate Dog objects from one Dog class
        Dog dog1 = new Dog("Buddy", 3);
        Dog dog2 = new Dog("Max", 5);

        System.out.println(dog1.name + " is " + dog1.age);
        // Output: Buddy is 3

        System.out.println(dog2.name + " is " + dog2.age);
        // Output: Max is 5
    }
}`;

export const dotNotationCode = `public class Main {
    public static void main(String[] args) {
        Dog myDog = new Dog("Coco", 2);

        // 1. Read a field using dot (.)
        System.out.println(myDog.name);
        // Output: Coco

        // 2. Update a field using dot (.)
        myDog.age = 3;
        System.out.println("New age: " + myDog.age);
        // Output: New age: 3

        // 3. Call a method using dot (.)
        myDog.bark();
        // Output: Coco says: Woof!
    }
}`;

export const referenceAnalogyCode = `public class Main {
    public static void main(String[] args) {
        Dog first = new Dog("Rocky", 4);

        // 'second' points to the EXACT SAME Dog object in memory!
        Dog second = first;

        // Changing the name using 'second' also changes it for 'first'
        second.name = "Charlie";

        System.out.println("first.name: " + first.name);
        // Output: first.name: Charlie

        System.out.println("second.name: " + second.name);
        // Output: second.name: Charlie
    }
}`;
