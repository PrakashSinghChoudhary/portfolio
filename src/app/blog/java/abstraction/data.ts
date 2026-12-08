export const date = "04 Dec 2026";

export const tableOfContent = [
  {
    num: "01",
    id: "what-is-abstraction",
    label: "What Is Abstraction Really?",
  },
  {
    num: "02",
    id: "abstract-classes",
    label: "Abstract Classes (Shared Base + Rules)",
  },
  {
    num: "03",
    id: "interfaces",
    label: "Interfaces (Pure Contracts)",
  },
  {
    num: "04",
    id: "abstract-vs-interface",
    label: "Abstract Class vs. Interface",
  },
  {
    num: "05",
    id: "abstraction-in-spring-boot",
    label: "Why Spring Boot Loves Interfaces",
  },
  {
    num: "06",
    id: "checklist",
    label: "Abstraction Checklist",
  },
];

export const calloutAbstraction = [
  {
    k: "FOCUS ON 'WHAT', HIDE 'HOW'",
    d: "Abstraction means hiding complex internal details and exposing only the clean actions a user needs. When you drive a car, you use the steering wheel and pedals (the abstraction)—not the fuel injector valves (the implementation).",
    bad: false,
    title: "CORE IDEA",
  },
];

export const calloutCannotInstantiate = [
  {
    k: "YOU CANNOT DO 'new' ON AN ABSTRACT TYPE",
    d: "Both abstract classes and interfaces are incomplete blueprints on purpose. Java will stop you at compile time if you write new Shape() or new PaymentGateway()—you must create a concrete child class instead.",
    bad: true,
    title: "COMPILE RULE",
  },
];

export const breadcrumbs = [
  { link: "/blog", text: "Blog" },
  { link: "/blog/java/oop-four-pillars", text: "Java" },
  { link: "", text: "Abstraction" },
];

export const abstractClassCode = `// Abstract class: cannot be instantiated directly with "new Shape()"
abstract class Shape {
    String color;

    // Can have a normal constructor for shared fields
    Shape(String color) {
        this.color = color;
    }

    // Abstract method: NO body! Every child class MUST write its own.
    abstract double area();

    // Concrete method: shared by all shapes automatically
    void describe() {
        System.out.println(color + " shape with area: " + area());
    }
}

class Circle extends Shape {
    double radius;

    Circle(String color, double radius) {
        super(color);
        this.radius = radius;
    }

    @Override
    double area() {
        return 3.14 * radius * radius;
    }
}

public class Main {
    public static void main(String[] args) {
        Shape c = new Circle("Blue", 5);
        c.describe();
        // Output: Blue shape with area: 78.5
    }
}`;

export const interfaceCode = `// Interface: a clean 100% contract defining WHAT a payment gateway can do
interface PaymentGateway {
    void pay(double amount);

    // Java 8+ lets interfaces provide an optional default method
    default void printReceipt(double amount) {
        System.out.println("Receipt generated for $" + amount);
    }
}

class StripePayment implements PaymentGateway {
    @Override
    public void pay(double amount) {
        System.out.println("Charging $" + amount + " via Stripe API...");
    }
}

class PayPalPayment implements PaymentGateway {
    @Override
    public void pay(double amount) {
        System.out.println("Charging $" + amount + " via PayPal Checkout...");
    }
}

public class Main {
    public static void main(String[] args) {
        PaymentGateway gateway = new StripePayment();
        gateway.pay(99.0);
        // Output: Charging $99.0 via Stripe API...

        gateway.printReceipt(99.0);
        // Output: Receipt generated for $99.0
    }
}`;

export const multipleInterfacesCode = `interface Printable {
    void print();
}

interface Scannable {
    void scan();
}

// A class can implement MULTIPLE interfaces (impossible with classes!)
class OfficePrinter implements Printable, Scannable {
    @Override
    public void print() {
        System.out.println("Printing document...");
    }

    @Override
    public void scan() {
        System.out.println("Scanning document to PDF...");
    }
}

public class Main {
    public static void main(String[] args) {
        OfficePrinter device = new OfficePrinter();
        device.print();
        // Output: Printing document...

        device.scan();
        // Output: Scanning document to PDF...
    }
}`;

export const springAbstractionCode = `// Your checkout code depends ONLY on the PaymentGateway interface
class CheckoutService {
    private final PaymentGateway paymentGateway;

    public CheckoutService(PaymentGateway paymentGateway) {
        this.paymentGateway = paymentGateway;
    }

    public void completeOrder(double total) {
        paymentGateway.pay(total);
    }
}

public class Main {
    public static void main(String[] args) {
        // Swap Stripe for PayPal without touching CheckoutService at all!
        CheckoutService checkout = new CheckoutService(new PayPalPayment());
        checkout.completeOrder(49.50);
        // Output: Charging $49.5 via PayPal Checkout...
    }
}`;
