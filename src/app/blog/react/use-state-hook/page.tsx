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
  anatomyUseStateCode,
  arrayStateCode,
  breadcrumbs,
  calloutMutationTrap,
  calloutSnapshotTrap,
  calloutWhatIsState,
  counterSnapshotCode,
  date,
  lazyInitCode,
  objectStateCode,
  regularVariableVsStateCode,
  tableOfContent,
  updaterFunctionCode,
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

export default function UseStateHookPage() {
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
              text="React • Fundamentals"
              timeToRead="09 MINS"
            />
            <ArticleTitle title="Understanding State & the useState Hook in React" />
            <ArticleDescription
              content="A simple, visual guide to React state. Learn why regular variables don't update the UI, how useState works as a render snapshot, how to use updater functions, and how to safely update objects and arrays."
            />
            <Author date={date} />
          </div>
          <ArticleAside
            tableOfContent={tableOfContent}
            tags={["React", "Hooks", "useState", "JavaScript", "Frontend", "Web Development"]}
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
              Every interactive web application needs to remember information. Whether it is tracking
              whether a dropdown menu is open, storing text typed into a search field, or managing items
              in a shopping cart, components need a place to store data that changes over time.
            </p>
            <p className="main-content">
              In React, this memory is called <strong>State</strong>. While it may look like an everyday
              variable, state behaves fundamentally differently. It is tied directly to React&apos;s rendering
              lifecycle, ensuring that whenever data changes, the user interface automatically reflects those changes.
            </p>
            <p className="main-content">
              The primary tool for adding state to a function component is the <Code code="useState" /> hook.
              Let&apos;s break down how state works, why regular variables fall short, and how to avoid the most
              common beginner traps.
            </p>
          </div>

          <Callout data={calloutWhatIsState} />

          {/* Section 01: Why Normal Variables Don't Work */}
          <Pointer {...tableOfContent[0]} />
          <p className="content">
            When learning React, a natural question arises: <em>Why can&apos;t we just declare a regular JavaScript
            variable like <Code code="let count = 0" /> inside our component?</em>
          </p>
          <p className="content">
            To understand why, examine what happens when you click a button in the example below:
          </p>

          <CodeBlock
            filename="CounterComparison.tsx"
            code={regularVariableVsStateCode}
            langLabel="TSX"
          />

          <BulletList
            title="Two Reasons Regular Variables Fail in React"
            list={[
              <>
                <strong>Local Variables Reset on Every Render:</strong> React components are standard JavaScript
                functions. Every time a component renders, the function executes from top to bottom. Any local variable
                declared with <Code code="let" /> or <Code code="const" /> is re-initialized to its starting value on every render.
              </>,
              <>
                <strong>Changing a Variable Doesn&apos;t Trigger a Render:</strong> React has no way of knowing when
                a standard variable changes. Modifying <Code code="regularCount += 1" /> updates a number in memory,
                but React never receives a signal to update the DOM on the screen.
              </>,
            ]}
          />

          <Blockquote
            name="Dan Abramov — Co-author of Redux & React Core Team"
            content="State is like a component's private notebook. It persists data across re-renders and tells React exactly when to draw a new frame."
          />

          {/* Section 02: The Anatomy of useState */}
          <Pointer {...tableOfContent[1]} />
          <p className="content">
            The <Code code="useState" /> hook solves both problems: it stores data in React&apos;s internal memory
            across renders, and its setter function triggers a re-render whenever you provide a new value.
          </p>

          <CodeBlock
            filename="StatusBadge.tsx"
            code={anatomyUseStateCode}
            langLabel="TSX"
          />

          <NumberedList
            heading="Breaking Down the useState Hook"
            list={[
              <>
                <strong>The Initial Value (<Code code='useState("idle")' />):</strong> The argument you pass to{" "}
                <Code code="useState" /> is only used on the very first render (mount). On subsequent renders, React
                ignores this initial argument and returns the latest state value.
              </>,
              <>
                <strong>The State Variable (<Code code="status" />):</strong> The first item in the returned array
                holds the current state value for this render.
              </>,
              <>
                <strong>The Setter Function (<Code code="setStatus" />):</strong> The second item in the array is a
                function that allows you to update the state and schedule a re-render with the new value.
              </>,
            ]}
          />

          <Note note="The syntax [status, setStatus] is standard JavaScript array destructuring. useState returns an array of two items, and destructuring lets you give them readable names." />

          {/* Section 03: State as a Snapshot */}
          <Pointer {...tableOfContent[2]} />
          <p className="content">
            One of the biggest surprises for developers new to React is that setting state does not change the
            variable immediately in your currently running function:
          </p>

          <CodeBlock
            filename="SnapshotDemo.tsx"
            code={counterSnapshotCode}
            langLabel="TSX"
          />

          <Callout data={calloutSnapshotTrap} />

          <p className="content">
            Think of a component render like taking a photograph (a <strong>snapshot</strong>) of your UI at that moment in time.
            Inside that photograph, <Code code="count" /> is a fixed constant (<Code code="0" />). When you call{" "}
            <Code code="setCount(count + 1)" />, you are not modifying the current photo; you are ordering React to take a{" "}
            <em>brand new photograph</em> for the next render where <Code code="count" /> will be <Code code="1" />.
          </p>

          {/* Section 04: Updater Functions */}
          <Pointer {...tableOfContent[3]} />
          <p className="content">
            What happens if you want to update state multiple times before the next render, or your next state depends
            directly on the previous state?
          </p>

          <CodeBlock
            filename="BatchingDemo.tsx"
            code={updaterFunctionCode}
            langLabel="TSX"
          />

          <BulletList
            title="Direct Value vs. Updater Function"
            list={[
              <>
                <strong>Direct Update (<Code code="setCount(count + 1)" />):</strong> Reads <Code code="count" /> from
                the current render snapshot. Calling it three times in the same click event simply evaluates to{" "}
                <Code code="setCount(0 + 1)" /> three times, leaving the final count at 1.
              </>,
              <>
                <strong>Updater Function (<Code code="setCount(prev => prev + 1)" />):</strong> Passes a function to the
                setter. React places these functions into an internal queue and executes them in order during the next render,
                passing the pending result of each step into the next.
              </>,
            ]}
          />

          <Note note="Rule of Thumb: Whenever your new state depends on the previous state value, always pass an updater function (prev => prev + 1) to avoid stale snapshot bugs." />

          {/* Section 05: Updating Objects and Arrays Safely */}
          <Pointer {...tableOfContent[4]} />
          <p className="content">
            Primitive values like numbers, strings, and booleans are easy to update because they are replaced entirely.
            However, objects and arrays require special care because they are stored by reference in JavaScript memory.
          </p>

          <Callout data={calloutMutationTrap} />

          <p className="content">
            To update an object in state, always create a <em>new object copy</em> using the object spread operator (<Code code="..." />):
          </p>

          <CodeBlock
            filename="ProfileEditor.tsx"
            code={objectStateCode}
            langLabel="TSX"
          />

          <p className="content mt-8">
            The same rule applies to arrays. Never use mutating methods like <Code code="push" />, <Code code="pop" />, or{" "}
            <Code code="splice" />. Instead, use non-mutating methods that return a fresh array:
          </p>

          <CodeBlock
            filename="TodoList.tsx"
            code={arrayStateCode}
            langLabel="TSX"
          />

          <BulletList
            title="Array Mutation vs. Safe Immutability"
            list={[
              <>
                <strong>Adding Items:</strong> Use array spread: <Code code="[...prev, newItem]" /> instead of <Code code="prev.push(newItem)" />.
              </>,
              <>
                <strong>Removing Items:</strong> Use <Code code="prev.filter(item => item.id !== id)" /> instead of <Code code="prev.splice(index, 1)" />.
              </>,
              <>
                <strong>Updating Items:</strong> Use <Code code="prev.map(item => item.id === id ? { ...item, done: true } : item)" />.
              </>,
            ]}
          />

          {/* Section 06: Performance: Lazy Initial State */}
          <Pointer {...tableOfContent[5]} />
          <p className="content">
            If your initial state requires an expensive calculation—such as reading data from <Code code="localStorage" /> or
            parsing a large JSON document—passing the function call directly means it will run on <em>every single render</em>:
          </p>

          <CodeBlock
            filename="ThemeSwitcher.tsx"
            code={lazyInitCode}
            langLabel="TSX"
          />

          <BulletList
            title="Direct vs. Lazy Initialization"
            list={[
              <>
                <strong>Direct Call (<Code code="useState(getInitialSettings())" />):</strong> The function executes on
                every render, even though React discards its return value after the initial mount.
              </>,
              <>
                <strong>Lazy Initializer (<Code code="useState(() => getInitialSettings())" />):</strong> Passing a function
                tells React to only execute it on the very first mount, saving CPU cycles on subsequent re-renders.
              </>,
            ]}
          />

          {/* Section 07: The Rules of Hooks & Checklist */}
          <Pointer {...tableOfContent[6]} />
          <p className="content">
            React relies on the order in which hooks are called to keep track of their identity across renders.
            Therefore, all hooks must strictly follow two universal rules:
          </p>

          <NumberedList
            heading="The Two Universal Rules of Hooks"
            list={[
              <>
                <strong>Only Call Hooks at the Top Level:</strong> Do not call hooks inside loops, conditional statements (<Code code="if" />),
                or nested functions. Always call them at the top of your React component.
              </>,
              <>
                <strong>Only Call Hooks from React Functions:</strong> Only call hooks from React function components or custom hooks,
                never from regular JavaScript helper functions.
              </>,
            ]}
          />

          <p className="content mt-8">
            Keep these practical principles in mind when working with state:
          </p>

          <Checklist
            list={[
              "Use state when a value needs to persist across renders and trigger a visual UI update.",
              "Remember that state behaves like a snapshot: setting state schedules a future render rather than changing the current variable.",
              "Use the updater function form setState(prev => prev + 1) whenever the next state depends on the previous state.",
              "Never mutate objects or arrays directly; always return a fresh copy using the spread operator or non-mutating methods like map and filter.",
              "Use lazy initialization useState(() => compute()) for expensive setup calculations so they only execute on initial mount.",
              "Keep state local: place state in the component that needs it, and only lift state up when child components must share it.",
            ]}
          />

          <p className="content mt-8">
            By understanding the snapshot model and treating state as immutable, you unlock predictable, responsive,
            and bug-free React components.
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
