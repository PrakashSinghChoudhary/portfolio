export const date = "04 Dec 2026";

export const tableOfContent = [
  {
    num: "01",
    id: "what-is-a-class",
    label: "What Is a Class?",
  },
  {
    num: "02",
    id: "fields-and-methods",
    label: "Fields and Methods",
  },
  {
    num: "03",
    id: "constructors",
    label: "Constructors: Setting Starting Values",
  },
  {
    num: "04",
    id: "this-keyword",
    label: "The 'this' Keyword Made Simple",
  },
  {
    num: "05",
    id: "checklist",
    label: "Quick Recap",
  },
];

export const calloutBlueprint = [
  {
    k: "A CLASS IS JUST A BLUEPRINT",
    d: "Think of a class like an architect's floor plan for a house. The floor plan is not a real house you can live in—it simply describes how many rooms and doors each house will have once you build it.",
    bad: false,
    title: "SIMPLE IDEA",
  },
];

export const breadcrumbs = [
  { link: "/blog", text: "Blog" },
  { link: "/blog/java/classes", text: "Java" },
  { link: "", text: "Classes" },
];

export const basicClassCode = `public class Car {
    // 1. Fields (what a Car HAS)
    String brand;
    int speed;

    // 2. Method (what a Car DOES)
    void drive() {
        System.out.println(brand + " is driving at " + speed + " km/h");
    }
}

// Using the Car class in main():
public class Main {
    public static void main(String[] args) {
        Car myCar = new Car();
        myCar.brand = "Toyota";
        myCar.speed = 60;

        myCar.drive();
        // Output: Toyota is driving at 60 km/h
    }
}`;

export const constructorCode = `public class Car {
    String brand;
    int speed;

    // Constructor: runs automatically when you use "new Car(...)"
    public Car(String carBrand, int startSpeed) {
        brand = carBrand;
        speed = startSpeed;
    }

    void drive() {
        System.out.println(brand + " is driving at " + speed + " km/h");
    }
}

public class Main {
    public static void main(String[] args) {
        // Now we can set values in one clean line!
        Car car1 = new Car("Honda", 80);
        Car car2 = new Car("Ford", 50);

        car1.drive();
        // Output: Honda is driving at 80 km/h

        car2.drive();
        // Output: Ford is driving at 50 km/h
    }
}`;

export const thisKeywordCode = `public class Student {
    String name;
    int age;

    // Parameter names match the field names (common in Java!)
    public Student(String name, int age) {
        this.name = name; // this.name = field | name = parameter
        this.age = age;
    }

    void introduce() {
        System.out.println("Hi, I am " + this.name + " and I am " + this.age);
    }
}

public class Main {
    public static void main(String[] args) {
        Student s = new Student("Aarav", 20);
        s.introduce();
        // Output: Hi, I am Aarav and I am 20
    }
}`;
