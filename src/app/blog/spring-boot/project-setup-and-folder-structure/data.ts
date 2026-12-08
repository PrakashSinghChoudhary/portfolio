export const date = "04 Dec 2026";

export const tableOfContent = [
  {
    num: "01",
    id: "spring-initializr",
    label: "Bootstrapping with Spring Initializr",
  },
  {
    num: "02",
    id: "maven-vs-gradle",
    label: "Maven vs. Gradle (pom.xml vs build.gradle)",
  },
  {
    num: "03",
    id: "folder-structure",
    label: "Standard Folder & Resource Layout",
  },
  {
    num: "04",
    id: "package-organization",
    label: "Layer vs. Feature Package Structure",
  },
  {
    num: "05",
    id: "component-scanning",
    label: "How @SpringBootApplication Scans Code",
  },
  {
    num: "06",
    id: "running-and-packaging",
    label: "Running & Packaging as a Fat JAR",
  },
  {
    num: "07",
    id: "checklist",
    label: "Project Setup Checklist",
  },
];

export const calloutConvention = [
  {
    k: "FOLLOW THE STANDARD LAYOUT",
    d: "Spring Boot works like magic largely because it knows exactly where to look for files. Java source lives in src/main/java, config lives in src/main/resources, and tests live in src/test/java. Stick to this layout and zero extra wiring is needed.",
    bad: false,
    title: "CONVENTION OVER CONFIGURATION",
  },
];

export const calloutScanTrap = [
  {
    k: "THE SIBLING PACKAGE 404 TRAP",
    d: "@SpringBootApplication only scans the package it lives in and packages below it. If your main class sits in com.example.orders.app while your controller sits in com.example.orders.controller, Spring will ignore your controller completely and every request will return 404 Not Found.",
    bad: true,
    title: "COMMON BEGINNER BUG",
  },
];

export const breadcrumbs = [
  { link: "/blog", text: "Blog" },
  { link: "/blog/spring-boot/introduction", text: "Spring Boot" },
  { link: "", text: "Project Setup & Folder Structure" },
];

export const pomXmlCode = `<project xmlns="http://maven.apache.org/POM/4.0.0">
    <modelVersion>4.0.0</modelVersion>

    <!-- 1. Parent POM gives you curated dependency versions -->
    <parent>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-parent</artifactId>
        <version>3.4.0</version>
    </parent>

    <groupId>com.example</groupId>
    <artifactId>orders-api</artifactId>
    <version>0.0.1-SNAPSHOT</version>

    <properties>
        <java.version>21</java.version>
    </properties>

    <!-- 2. Notice you do NOT specify versions on starters -->
    <dependencies>
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-web</artifactId>
        </dependency>

        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-test</artifactId>
            <scope>test</scope>
        </dependency>
    </dependencies>

    <!-- 3. Packages your app + embedded Tomcat into one executable JAR -->
    <build>
        <plugins>
            <plugin>
                <groupId>org.springframework.boot</groupId>
                <artifactId>spring-boot-maven-plugin</artifactId>
            </plugin>
        </plugins>
    </build>
</project>`;

export const buildGradleCode = `// build.gradle (Groovy DSL) - Shorter, script-based alternative to pom.xml
plugins {
    id 'java'
    id 'org.springframework.boot' version '3.4.0'
    id 'io.spring.dependency-management' version '1.1.6'
}

group = 'com.example'
version = '0.0.1-SNAPSHOT'

java {
    toolchain {
        languageVersion = JavaLanguageVersion.of(21)
    }
}

repositories {
    mavenCentral()
}

dependencies {
    // Starter version is managed automatically by the Spring Boot plugin
    implementation 'org.springframework.boot:spring-boot-starter-web'
    testImplementation 'org.springframework.boot:spring-boot-starter-test'
}

tasks.named('test') {
    useJUnitPlatform()
}`;

export const folderTreeCode = `orders-api/
├── mvnw / mvnw.cmd                  # Maven Wrapper (no global Maven needed!)
├── pom.xml                          # Dependencies, Java version, & build plugins
└── src/
    ├── main/
    │   ├── java/
    │   │   └── com/example/orders/
    │   │       └── OrdersApiApplication.java   # Entry point (@SpringBootApplication)
    │   └── resources/
    │       ├── application.properties          # App config (ports, DB URLs, logs)
    │       ├── static/                         # Static files (CSS, JS, images)
    │       └── templates/                      # Server HTML templates (Thymeleaf, etc.)
    └── test/
        └── java/
            └── com/example/orders/
                └── OrdersApiApplicationTests.java  # Automated unit & integration tests`;

export const packageLayoutsCode = `# Option A: Package by Layer (Great for small APIs & learning)
com.example.orders/
├── OrdersApiApplication.java
├── controller/
│   ├── OrderController.java
│   └── UserController.java
├── service/
│   ├── OrderService.java
│   └── UserService.java
├── repository/
│   ├── OrderRepository.java
│   └── UserRepository.java
├── model/
│   ├── Order.java
│   └── User.java
└── dto/
    ├── CreateOrderRequest.java
    └── OrderResponse.java

# Option B: Package by Feature (Scales better as your API grows)
com.example.orders/
├── OrdersApiApplication.java
├── order/
│   ├── OrderController.java
│   ├── OrderService.java
│   ├── OrderRepository.java
│   ├── Order.java
│   └── OrderDto.java
└── user/
    ├── UserController.java
    ├── UserService.java
    ├── UserRepository.java
    ├── User.java
    └── UserDto.java`;

export const componentScanCode = `// ✅ CORRECT: Main class sits at the ROOT package (com.example.orders)
// Spring scans com.example.orders AND every sub-package beneath it!

// File: src/main/java/com/example/orders/OrdersApiApplication.java
package com.example.orders;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class OrdersApiApplication {
    public static void main(String[] args) {
        SpringApplication.run(OrdersApiApplication.class, args);
    }
}

// File: src/main/java/com/example/orders/controller/HealthController.java
package com.example.orders.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class HealthController {
    @GetMapping("/health")
    public String health() {
        return "OK";
    }
}

// Output when visiting GET http://localhost:8080/health -> 200 OK: "OK"`;

export const brokenPackageCode = `// ❌ BROKEN: Main class placed in a sub-package (com.example.orders.app)
// Spring ONLY scans com.example.orders.app.*
// It completely MISSES com.example.orders.controller.*!

com.example.orders/
├── app/
│   └── OrdersApiApplication.java     // Scans ONLY com.example.orders.app
└── controller/
    └── HealthController.java         // Sibling package -> IGNORED by Spring!

// Output when visiting GET http://localhost:8080/health:
// 404 Not Found (Spring never registered HealthController)`;

export const runCommandsCode = `# 1. Run directly during development (using Maven Wrapper)
./mvnw spring-boot:run
# Output: Tomcat started on port 8080 (http) with context path '/'
# Output: Started OrdersApiApplication in 1.18 seconds

# Or if you chose Gradle:
./gradlew bootRun

# 2. Build a single self-contained Fat JAR for deployment
./mvnw clean package
# Output: Building jar: target/orders-api-0.0.1-SNAPSHOT.jar

# 3. Run the packaged JAR anywhere Java 21 is installed (no Maven needed!)
java -jar target/orders-api-0.0.1-SNAPSHOT.jar
# Output: Started OrdersApiApplication in 1.12 seconds`;
