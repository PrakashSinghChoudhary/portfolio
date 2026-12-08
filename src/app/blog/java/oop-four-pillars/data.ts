export const date = "04 Dec 2026";

export const tableOfContent = [
  {
    num: "01",
    id: "encapsulation",
    label: "1. Encapsulation (Protect Your Data)",
  },
  {
    num: "02",
    id: "abstraction",
    label: "2. Abstraction (Hide Complexity)",
  },
  {
    num: "03",
    id: "inheritance",
    label: "3. Inheritance (Reuse Shared Code)",
  },
  {
    num: "04",
    id: "polymorphism",
    label: "4. Polymorphism (One Name, Many Forms)",
  },
  {
    num: "05",
    id: "checklist",
    label: "4-Line Cheat Sheet",
  },
];

export const calloutOopIntro = [
  {
    k: "WHY FOUR PILLARS?",
    d: "Object-Oriented Programming (OOP) is built on four simple ideas that help keep large codebases organized, safe from accidental bugs, and easy to extend without rewriting everything from scratch.",
    bad: false,
    title: "THE BIG PICTURE",
  },
];

export const breadcrumbs = [
  { link: "/blog", text: "Blog" },
  { link: "/blog/java/oop-four-pillars", text: "Java" },
  { link: "", text: "OOP Four Pillars" },
];

export const encapsulationCode = `public class BankAccount {
    // Hidden safely inside the class using 'private'
    private double balance = 0;

    // Controlled way to add money
    public void deposit(double amount) {
        if (amount > 0) {
            balance += amount;
        }
    }

    // Controlled way to read the balance
    public double getBalance() {
        return balance;
    }
}

public class Main {
    public static void main(String[] args) {
        BankAccount account = new BankAccount();
        account.deposit(500);
        account.deposit(-100); // Ignored safely!

        System.out.println("Balance: " + account.getBalance());
        // Output: Balance: 500.0
    }
}`;

export const abstractionCode = `// You only define WHAT it can do—not HOW it works inside
interface CoffeeMaker {
    void brewCoffee();
}

class EspressoMachine implements CoffeeMaker {
    public void brewCoffee() {
        // Hidden internal steps: heat water, grind beans, pressurize
        System.out.println("Brewing fresh espresso...");
    }
}

public class Main {
    public static void main(String[] args) {
        CoffeeMaker machine = new EspressoMachine();
        machine.brewCoffee();
        // Output: Brewing fresh espresso...
    }
}`;

export const inheritanceCode = `// Parent class (shared traits)
class Animal {
    void eat() {
        System.out.println("This animal is eating.");
    }
}

// Child class inherits eat() automatically using 'extends'
class Dog extends Animal {
    void bark() {
        System.out.println("Woof! Woof!");
    }
}

public class Main {
    public static void main(String[] args) {
        Dog myDog = new Dog();
        myDog.eat();  // Inherited from Animal!
        // Output: This animal is eating.

        myDog.bark(); // Defined in Dog
        // Output: Woof! Woof!
    }
}`;

export const polymorphismCode = `class Animal {
    void makeSound() {
        System.out.println("Some animal sound");
    }
}

class Dog extends Animal {
    @Override
    void makeSound() {
        System.out.println("Woof!");
    }
}

class Cat extends Animal {
    @Override
    void makeSound() {
        System.out.println("Meow!");
    }
}

public class Main {
    public static void main(String[] args) {
        Animal pet1 = new Dog();
        Animal pet2 = new Cat();

        // Same method call, different behavior based on the object!
        pet1.makeSound();
        // Output: Woof!

        pet2.makeSound();
        // Output: Meow!
    }
}`;
