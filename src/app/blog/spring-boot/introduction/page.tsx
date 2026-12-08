"use client";

import ArticleAside from "@/components/ArticleAside";
import ArticleDescription from "@/components/ArticleDescription";
import ArticleTitle from "@/components/ArticleTitle";
import Aside from "@/components/Aside";
import Author from "@/components/Author";
import BulletList from "@/components/BulletList";
import Pointer from "@/components/Pointer";
import { useEffect, useState, useRef } from "react";
import {
  applicationPropertiesCode,
  breadcrumbs,
  calloutCoreIdea,
  calloutNoNewKeyword,
  calloutSpringVsBoot,
  date,
  dependencyInjectionCode,
  entryPointCode,
  restControllerCode,
  starterDependenciesCode,
  tableOfContent,
} from "./data";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleMeta from "@/components/ArticleMeta";
import Checklist from "@/components/Checklist";
import NumberedList from "@/components/NumberedList";
import Blockquote from "@/components/Blockquote";
import Code from "@/components/Code";
import Note from "@/components/Note";
import Callout from "@/components/Callout";
import CodeBlock from "@/components/CodeBlock";

export default function SpringBootIntroductionPage() {
  const [activeId, setActiveId] = useState(tableOfContent[0]?.id);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!contentRef.current) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-20% 0px -60% 0px", threshold: 0.1 },
    );

    const headings = contentRef.current.querySelectorAll("h2[id]");
    headings.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-12">
      <section className="border-b pb-10 pt-8 md:pb-14 md:pt-10 lg:pt-12 border-(--border)">
        <Breadcrumb data={breadcrumbs} />
        <div className="mt-8 grid grid-cols-12 gap-0">
          <div className="col-span-12 lg:col-span-8">
            <ArticleMeta
              date={date}
              text="Spring Boot • Backend Fundamentals"
              timeToRead="08 MINS"
            />
            <ArticleTitle title="Introduction to Spring Boot: From Spring Framework to First API" />
            <ArticleDescription
              content="A simple, beginner-friendly guide to Spring Boot. Learn what Spring Boot actually is, how it differs from the classic Spring Framework, and how to write your first REST endpoint in minutes."
            />
            <Author date={date} />
          </div>
          <ArticleAside
            tableOfContent={tableOfContent}
            tags={["Java", "Spring Boot", "Spring Framework", "Backend", "REST API"]}
          />
        </div>
      </section>

      <div className="grid grid-cols-12 gap-0">
        <main
          ref={contentRef}
          className="col-span-12 lg:col-span-8 lg:border-r lg:pr-10 pb-16 border-(--border)"
        >
          {/* Introductory Section */}
          <div className="prose max-w-none pt-8">
            <p className="main-content">
              If you are starting backend development with Java, <strong>Spring Boot</strong> is almost certainly
              the first name you will hear. It powers everything from small startup microservices to massive banking
              and e-commerce backends.
            </p>
            <p className="main-content">
              Before Spring Boot existed, building a simple Java web server required painful setup: writing hundreds
              of lines of XML files, manually hunting down compatible library versions, packaging a{" "}
              <Code code=".war" /> file, and installing an external web server like Apache Tomcat just to print
              &ldquo;Hello World&rdquo;.
            </p>
            <p className="main-content">
              <strong>Spring Boot</strong> fixes all of that. It takes the battle-tested Spring Framework and adds
              sensible defaults, an embedded web server, and automatic setup so you can go from zero to a running
              REST API in minutes.
            </p>
          </div>

          <Callout data={calloutCoreIdea} />

          {/* Section 01: Spring Framework vs. Spring Boot */}
          <Pointer {...tableOfContent[0]} />
          <p className="content">
            A common point of confusion for beginners is thinking Spring Framework and Spring Boot are two competing
            tools. In reality, Spring Boot is simply an <strong>opinionated layer built on top of the Spring Framework</strong>.
          </p>

          <Callout data={calloutSpringVsBoot} />

          <BulletList
            title="Spring Framework vs. Spring Boot at a Glance"
            list={[
              <>
                <strong>Purpose:</strong> The <strong>Spring Framework</strong> provides the core building blocks
                (Dependency Injection, Spring MVC, Transactions). <strong>Spring Boot</strong> packages those blocks
                with smart defaults so everything works immediately out of the box.
              </>,
              <>
                <strong>Configuration:</strong> Spring Framework requires you to explicitly configure beans,
                view resolvers, and JSON converters in XML or Java classes. Spring Boot uses{" "}
                <strong>Auto-Configuration</strong> to set these up automatically.
              </>,
              <>
                <strong>Server Setup:</strong> With plain Spring, you typically deploy your app into a separately
                installed server (like Tomcat or Jetty). Spring Boot includes an <strong>embedded Tomcat server</strong>{" "}
                inside your app, so you run it with a single command.
              </>,
              <>
                <strong>Dependency Management:</strong> Plain Spring forces you to pick and match individual library
                versions carefully so they do not conflict. Spring Boot gives you <strong>Starters</strong> that group
                tested, compatible libraries together.
              </>,
            ]}
          />

          <Blockquote
            name="Spring Boot Philosophy"
            content="Make it easy to create stand-alone, production-grade Spring-based applications that you can 'just run'."
          />

          {/* Section 02: What Makes Spring Boot Special */}
          <Pointer {...tableOfContent[1]} />
          <p className="content">
            Spring Boot achieves its speed and simplicity through three signature features:
          </p>

          <NumberedList
            heading="The Three Pillars of Spring Boot"
            list={[
              <>
                <strong>Starter Dependencies:</strong> Instead of adding 10 separate libraries for web routing,
                JSON parsing, logging, and a web server, you add a single starter like{" "}
                <Code code="spring-boot-starter-web" />.
              </>,
              <>
                <strong>Auto-Configuration:</strong> Spring Boot inspects the libraries you added. If it sees{" "}
                <Code code="spring-boot-starter-web" />, it thinks: <em>&ldquo;You are building a web app—let me
                configure Tomcat, Spring MVC routing, and JSON serialization for you.&rdquo;</em>
              </>,
              <>
                <strong>Embedded Server:</strong> Your entire application compiles into one self-contained{" "}
                <Code code=".jar" /> file containing both your code and the Tomcat server.
              </>,
            ]}
          />

          <CodeBlock
            filename="build.gradle"
            code={starterDependenciesCode}
            langLabel="Gradle"
          />

          <Note note="Want to start a real project in 10 seconds? Visit start.spring.io (Spring Initializr), pick your Java version and starters (like Spring Web), and click Generate to download a ready-to-run project zip." />

          {/* Section 03: Your First Spring Boot App */}
          <Pointer {...tableOfContent[2]} />
          <p className="content">
            Every Spring Boot project starts from one tiny Java class with a standard <Code code="main" /> method
            and the <Code code="@SpringBootApplication" /> annotation:
          </p>

          <CodeBlock
            filename="DemoApplication.java"
            code={entryPointCode}
            langLabel="Java"
          />

          <BulletList
            title="What @SpringBootApplication Actually Does"
            list={[
              <>
                <strong><Code code="@SpringBootConfiguration" />:</strong> Marks this class as a source of Spring
                configuration and beans.
              </>,
              <>
                <strong><Code code="@EnableAutoConfiguration" />:</strong> Tells Spring Boot to automatically wire
                up libraries found on your classpath (like Tomcat and Jackson).
              </>,
              <>
                <strong><Code code="@ComponentScan" />:</strong> Tells Spring to scan your current package and
                sub-packages to discover your controllers and services automatically.
              </>,
            ]}
          />

          {/* Section 04: Building a Simple REST API */}
          <Pointer {...tableOfContent[3]} />
          <p className="content">
            Once your entry point is ready, creating an HTTP endpoint takes just a handful of lines. Drop a{" "}
            <Code code="@RestController" /> class in the same package (or a sub-package):
          </p>

          <CodeBlock
            filename="HelloController.java"
            code={restControllerCode}
            langLabel="Java"
          />

          <BulletList
            title="How Request Handling Works"
            list={[
              <>
                <strong><Code code="@RestController" />:</strong> Tells Spring that every method in this class
                returns HTTP response data (such as JSON or plain text) rather than an HTML template.
              </>,
              <>
                <strong><Code code="@GetMapping" />:</strong> Maps HTTP <Code code="GET" /> requests at{" "}
                <Code code="/hello" /> directly to the <Code code="sayHello" /> method.
              </>,
              <>
                <strong>Automatic JSON Conversion:</strong> Returning a Java object or <Code code="record" /> like{" "}
                <Code code="Greeting" /> is automatically serialized into JSON by Jackson behind the scenes.
              </>,
            ]}
          />

          {/* Section 05: Zero-XML Configuration */}
          <Pointer {...tableOfContent[4]} />
          <p className="content">
            Need to change the server port, configure a database URL, or adjust log levels? In Spring Boot, you
            do not touch XML—you simply edit <Code code="application.properties" />:
          </p>

          <CodeBlock
            filename="application.properties"
            code={applicationPropertiesCode}
            langLabel="Properties"
          />

          <Note note="Spring Boot also supports application.yml if you prefer YAML hierarchy syntax over flat key-value properties." />

          {/* Section 06: How Spring Wires Objects for You */}
          <Pointer {...tableOfContent[5]} />
          <p className="content">
            At the heart of both Spring Framework and Spring Boot is <strong>Inversion of Control (IoC)</strong>{" "}
            and <strong>Dependency Injection (DI)</strong>. Instead of manually instantiating helper classes
            everywhere, you let Spring manage their lifecycle.
          </p>

          <Callout data={calloutNoNewKeyword} />

          <CodeBlock
            filename="QuoteController.java"
            code={dependencyInjectionCode}
            langLabel="Java"
          />

          <BulletList
            title="Why Constructor Injection Is Preferred"
            list={[
              <>
                <strong>Explicit Dependencies:</strong> Looking at the constructor immediately tells you everything{" "}
                <Code code="QuoteController" /> depends on.
              </>,
              <>
                <strong>Immutability:</strong> You can declare fields as <Code code="private final" /> so they
                cannot be accidentally reassigned later.
              </>,
              <>
                <strong>Easy Unit Testing:</strong> In tests, you can pass a mock <Code code="QuoteService" />{" "}
                straight into <Code code="new QuoteController(mockService)" /> without even starting Spring.
              </>,
            ]}
          />

          {/* Section 07: Beginner Checklist */}
          <Pointer {...tableOfContent[6]} />
          <p className="content">
            Keep these fundamentals in mind as you continue learning Spring Boot:
          </p>

          <Checklist
            list={[
              "Remember that Spring Boot sits on top of the Spring Framework—it automates setup, it does not replace Spring.",
              "Bootstrap new projects quickly using start.spring.io with Starter dependencies like spring-boot-starter-web.",
              "Put your @RestController and @Service classes inside the same package (or sub-packages) as your @SpringBootApplication main class so Component Scan finds them.",
              "Use application.properties (or application.yml) for simple key-value configuration like server.port and database credentials.",
              "Favor constructor injection with private final fields instead of instantiating services manually with 'new'.",
              "Return Java records or DTO classes from @RestController methods and let Spring + Jackson handle JSON serialization automatically.",
            ]}
          />

          <p className="content mt-8">
            With just these core building blocks—starters, auto-configuration, REST controllers, and constructor
            injection—you already understand 80% of what powers everyday Spring Boot applications.
          </p>
        </main>

        <Aside
          tableOfContent={tableOfContent}
          activeId={activeId}
          setActiveId={setActiveId}
        />
      </div>
    </div>
  );
}
