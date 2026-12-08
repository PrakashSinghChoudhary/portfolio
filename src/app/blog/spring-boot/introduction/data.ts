export const date = "04 Dec 2026";

export const tableOfContent = [
  {
    num: "01",
    id: "spring-vs-spring-boot",
    label: "Spring Framework vs. Spring Boot",
  },
  {
    num: "02",
    id: "core-pillars",
    label: "What Makes Spring Boot Special",
  },
  {
    num: "03",
    id: "first-spring-boot-app",
    label: "Your First Spring Boot App",
  },
  {
    num: "04",
    id: "simple-rest-api",
    label: "Building a Simple REST API",
  },
  {
    num: "05",
    id: "configuration",
    label: "Zero-XML Configuration",
  },
  {
    num: "06",
    id: "dependency-injection",
    label: "How Spring Wires Objects for You",
  },
  {
    num: "07",
    id: "checklist",
    label: "Beginner Checklist",
  },
];

export const calloutCoreIdea = [
  {
    k: "SPRING BOOT IS BUILT ON TOP OF SPRING",
    d: "Spring Boot does not replace the Spring Framework—it wraps it. You get all the power of Spring (Dependency Injection, Spring MVC, Data JPA) without spending days writing XML configuration or setting up external web servers.",
    bad: false,
    title: "CORE CONCEPT",
  },
];

export const calloutSpringVsBoot = [
  {
    k: "THE KITCHEN ANALOGY",
    d: "Using the Spring Framework alone is like setting up a restaurant kitchen from scratch: buying the oven, wiring the gas line, and calibrating the thermostat before cooking anything. Spring Boot gives you a ready-to-cook kitchen with the oven already pre-heated so you can focus purely on the recipe.",
    bad: false,
    title: "MENTAL MODEL",
  },
];

export const calloutNoNewKeyword = [
  {
    k: "LET SPRING CREATE YOUR OBJECTS",
    d: "In Spring Boot, you rarely write 'new GreetingService()' inside your controllers. By marking classes with @Service or @RestController, Spring creates the objects (called Beans) once and automatically passes them where needed.",
    bad: false,
    title: "DEPENDENCY INJECTION",
  },
];

export const breadcrumbs = [
  { link: "/blog", text: "Blog" },
  { link: "/blog/spring-boot/introduction", text: "Spring Boot" },
  { link: "", text: "Introduction" },
];

export const starterDependenciesCode = `// build.gradle - One starter gives you Web, JSON, Validation, and Tomcat!
plugins {
    id 'org.springframework.boot' version '3.4.0'
}

dependencies {
    // Includes Spring MVC + Embedded Tomcat + Jackson JSON
    implementation 'org.springframework.boot:spring-boot-starter-web'

    // Includes JUnit 5 + Mockito + Spring Test utilities
    testImplementation 'org.springframework.boot:spring-boot-starter-test'
}

// Result: No manual version matching required!
// Spring Boot automatically picks compatible versions for every library.`;

export const entryPointCode = `package com.example.demo;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class DemoApplication {
    public static void main(String[] args) {
        SpringApplication.run(DemoApplication.class, args);
    }
}

// Tomcat initialized with port 8080 (http)
// Started DemoApplication in 1.14 seconds`;

export const restControllerCode = `package com.example.demo;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

// Record to automatically serialize as JSON
record Greeting(String message, String framework) {}

@RestController
public class HelloController {

    @GetMapping("/hello")
    public Greeting sayHello(@RequestParam(defaultValue = "Developer") String name) {
        return new Greeting("Hello, " + name + "!", "Spring Boot");
    }
}

// Output when visiting GET http://localhost:8080/hello
// { "message": "Hello, Developer!", "framework": "Spring Boot" }
//
// Output when visiting GET http://localhost:8080/hello?name=Prakash
// { "message": "Hello, Prakash!", "framework": "Spring Boot" }`;

export const applicationPropertiesCode = `# src/main/resources/application.properties

# Change the default embedded Tomcat port (default is 8080)
server.port=9090

# Give your service a readable name
spring.application.name=orders-api

# Print cleaner SQL or debug logs during development
logging.level.org.springframework.web=INFO

# Output on restart:
# Tomcat started on port 9090 (http) with context path '/'`;

export const dependencyInjectionCode = `package com.example.demo;

import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

// 1. Mark business logic with @Service so Spring manages it
@Service
class QuoteService {
    public String getDailyQuote() {
        return "Keep it simple, make it work.";
    }
}

// 2. Ask for QuoteService in the constructor—Spring injects it automatically
@RestController
public class QuoteController {

    private final QuoteService quoteService;

    public QuoteController(QuoteService quoteService) {
        this.quoteService = quoteService;
    }

    @GetMapping("/quote")
    public String quote() {
        return quoteService.getDailyQuote();
    }
}

// Output when visiting GET http://localhost:9090/quote
// Keep it simple, make it work.`;
