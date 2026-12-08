export const date = "04 Dec 2026";

export const tableOfContent = [
  {
    num: "01",
    id: "how-inheritance-works",
    label: "How 'extends' Works in Java",
  },
  {
    num: "02",
    id: "super-keyword",
    label: "The 'super' Keyword & Constructor Chaining",
  },
  {
    num: "03",
    id: "overriding-methods",
    label: "Customizing Behavior with @Override",
  },
  {
    num: "04",
    id: "final-and-object",
    label: "The 'final' Keyword & Cosmic Object Class",
  },
  {
    num: "05",
    id: "composition-over-inheritance",
    label: "When NOT to Inherit (Composition)",
  },
  {
    num: "06",
    id: "checklist",
    label: "Inheritance Checklist",
  },
];

export const calloutInheritance = [
  {
    k: "THE 'IS-A' RELATIONSHIP",
    d: "Use inheritance only when one thing genuinely IS A specialized type of another: a Car IS A Vehicle, a Manager IS AN Employee. Never use inheritance just to copy-paste random utility methods.",
    bad: false,
    title: "GOLDEN RULE",
  },
];

export const calloutDiamondProblem = [
  {
    k: "ONE PARENT CLASS ONLY",
    d: "In Java, a class can extend ONLY ONE parent class (class Dog extends Animal, Pet is a compile error!). Java keeps single inheritance on purpose to avoid ambiguity over which parent's fields or methods win.",
    bad: true,
    title: "JAVA RULE",
  },
];

export const breadcrumbs = [
  { link: "/blog", text: "Blog" },
  { link: "/blog/java/oop-four-pillars", text: "Java" },
  { link: "", text: "Inheritance" },
];

export const basicInheritanceCode = `// Parent class (Superclass)
class Vehicle {
    protected String brand;

    public Vehicle(String brand) {
        this.brand = brand;
    }

    public void startEngine() {
        System.out.println(brand + " engine started!");
    }
}

// Child class (Subclass) inherits 'brand' and 'startEngine()'
class Car extends Vehicle {
    private final int doors;

    public Car(String brand, int doors) {
        super(brand); // Calls Vehicle's constructor first!
        this.doors = doors;
    }

    public void honk() {
        System.out.println(brand + " (" + doors + " doors): Beep beep!");
    }
}

public class Main {
    public static void main(String[] args) {
        Car myCar = new Car("Toyota", 4);
        myCar.startEngine();
        // Output: Toyota engine started!

        myCar.honk();
        // Output: Toyota (4 doors): Beep beep!
    }
}`;

export const overrideAndSuperCode = `class Employee {
    protected String name;
    protected double baseSalary;

    public Employee(String name, double baseSalary) {
        this.name = name;
        this.baseSalary = baseSalary;
    }

    public double calculatePay() {
        return baseSalary;
    }
}

class Manager extends Employee {
    private final double bonus;

    public Manager(String name, double baseSalary, double bonus) {
        super(name, baseSalary);
        this.bonus = bonus;
    }

    // Reuse parent's calculatePay() using 'super', then add bonus!
    @Override
    public double calculatePay() {
        return super.calculatePay() + bonus;
    }
}

public class Main {
    public static void main(String[] args) {
        Employee dev = new Employee("Riya", 5000);
        Manager lead = new Manager("Arjun", 5000, 1500);

        System.out.println("Dev Pay: " + dev.calculatePay());
        // Output: Dev Pay: 5000.0

        System.out.println("Manager Pay: " + lead.calculatePay());
        // Output: Manager Pay: 6500.0
    }
}`;

export const finalKeywordCode = `// 'final class' means NO class can extend this (like Java's String class)
final class SecurityToken {
    private final String value;

    public SecurityToken(String value) {
        this.value = value;
    }

    public String getValue() {
        return value;
    }
}

// class CustomToken extends SecurityToken {} -> COMPILE ERROR!

class BaseService {
    // 'final method' means subclasses CANNOT override this rule
    public final void logAudit(String action) {
        System.out.println("[AUDIT] " + action);
    }
}`;

export const compositionExampleCode = `// Instead of: class Car extends Engine (nonsense! A Car is NOT an Engine)
// A Car HAS AN Engine -> Composition!
class Engine {
    public void ignite() {
        System.out.println("Engine running smoothly.");
    }
}

class Car {
    // Car holds an Engine object instead of inheriting from it
    private final Engine engine = new Engine();

    public void drive() {
        engine.ignite();
        System.out.println("Car is moving forward.");
    }
}

public class Main {
    public static void main(String[] args) {
        Car car = new Car();
        car.drive();
        // Output: Engine running smoothly.
        // Output: Car is moving forward.
    }
}`;
