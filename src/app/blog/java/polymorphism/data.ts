export const date = "04 Dec 2026";

export const tableOfContent = [
  {
    num: "01",
    id: "what-is-polymorphism",
    label: "One Action, Many Forms",
  },
  {
    num: "02",
    id: "compile-time-overloading",
    label: "Compile-Time: Method Overloading",
  },
  {
    num: "03",
    id: "runtime-overriding",
    label: "Runtime: Method Overriding & Dynamic Dispatch",
  },
  {
    num: "04",
    id: "upcasting-downcasting",
    label: "Upcasting, Downcasting & instanceof",
  },
  {
    num: "05",
    id: "killing-if-else-chains",
    label: "Replacing Messy if/else Chains",
  },
  {
    num: "06",
    id: "checklist",
    label: "Polymorphism Checklist",
  },
];

export const calloutPolymorphism = [
  {
    k: "COMPILE-TIME VS. RUNTIME",
    d: "Polymorphism comes in two flavors in Java: Method Overloading (Java picks the right method at compile time based on arguments) and Method Overriding (Java picks the right method at runtime based on the actual object in memory).",
    bad: false,
    title: "KEY DISTINCTION",
  },
];

export const calloutCastingTrap = [
  {
    k: "WATCH OUT FOR ClassCastException",
    d: "Never force-cast a parent reference down to a child class without checking first! If an Animal holds a Cat and you write (Dog) animal, your program crashes at runtime. Always check with 'instanceof' first.",
    bad: true,
    title: "CASTING SAFETY",
  },
];

export const breadcrumbs = [
  { link: "/blog", text: "Blog" },
  { link: "/blog/java/oop-four-pillars", text: "Java" },
  { link: "", text: "Polymorphism" },
];

export const overloadingCode = `class Calculator {
    // 1. Add two integers
    int add(int a, int b) {
        return a + b;
    }

    // 2. Same name, THREE integers (different parameter count)
    int add(int a, int b, int c) {
        return a + b + c;
    }

    // 3. Same name, TWO doubles (different parameter types)
    double add(double a, double b) {
        return a + b;
    }
}

public class Main {
    public static void main(String[] args) {
        Calculator calc = new Calculator();

        System.out.println(calc.add(2, 3));
        // Output: 5

        System.out.println(calc.add(2, 3, 4));
        // Output: 9

        System.out.println(calc.add(2.5, 3.5));
        // Output: 6.0
    }
}`;

export const runtimePolymorphismCode = `interface Notification {
    void send(String message);
}

class EmailNotification implements Notification {
    @Override
    public void send(String message) {
        System.out.println("Sending EMAIL: " + message);
    }
}

class SmsNotification implements Notification {
    @Override
    public void send(String message) {
        System.out.println("Sending SMS: " + message);
    }
}

public class Main {
    public static void main(String[] args) {
        // Parent/Interface type holding different child objects!
        Notification[] alerts = {
            new EmailNotification(),
            new SmsNotification()
        };

        // Java picks the right send() method automatically at runtime
        for (Notification alert : alerts) {
            alert.send("Order shipped!");
        }
        // Output: Sending EMAIL: Order shipped!
        // Output: Sending SMS: Order shipped!
    }
}`;

export const upAndDowncastingCode = `class Animal {
    void eat() {
        System.out.println("Eating...");
    }
}

class Dog extends Animal {
    void fetch() {
        System.out.println("Fetching the ball!");
    }
}

public class Main {
    public static void main(String[] args) {
        // 1. Upcasting (Always safe and automatic)
        Animal pet = new Dog();
        pet.eat();
        // Output: Eating...

        // pet.fetch(); -> Compile error! Animal reference only sees Animal methods.

        // 2. Safe Downcasting using modern Java pattern matching (Java 16+)
        if (pet instanceof Dog dog) {
            dog.fetch();
        }
        // Output: Fetching the ball!
    }
}`;

export const eliminateIfElseCode = `// ✅ Clean Polymorphic Design: adding PushNotification needs ZERO changes here!
class AlertDispatcher {
    public void notifyAllChannels(java.util.List<Notification> channels, String text) {
        for (Notification channel : channels) {
            channel.send(text);
        }
    }
}

// Imagine adding PushNotification later:
class PushNotification implements Notification {
    @Override
    public void send(String message) {
        System.out.println("Sending PUSH: " + message);
    }
}

public class Main {
    public static void main(String[] args) {
        var dispatcher = new AlertDispatcher();
        var channels = java.util.List.of(
            new EmailNotification(),
            new PushNotification()
        );

        dispatcher.notifyAllChannels(channels, "Welcome aboard!");
        // Output: Sending EMAIL: Welcome aboard!
        // Output: Sending PUSH: Welcome aboard!
    }
}`;
