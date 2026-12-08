export const date = "20 Nov 2026";

export const tableOfContent = [
	{
		num: "01",
		id: "why-regular-variables-fail",
		label: "Why Normal Variables Don't Work",
	},
	{
		num: "02",
		id: "how-usestate-works",
		label: "The Anatomy of useState",
	},
	{
		num: "03",
		id: "state-as-a-snapshot",
		label: "State as a Snapshot: The Async Trap",
	},
	{
		num: "04",
		id: "updater-functions",
		label: "Updater Functions: Batching & Safe Updates",
	},
	{
		num: "05",
		id: "objects-and-arrays",
		label: "Updating Objects and Arrays Safely",
	},
	{
		num: "06",
		id: "lazy-initialization",
		label: "Performance: Lazy Initial State",
	},
	{
		num: "07",
		id: "rules-and-best-practices",
		label: "The Rules of Hooks & Checklist",
	},
];

export const calloutWhatIsState = [
	{
		k: "STATE IS COMPONENT MEMORY",
		d: "Regular JavaScript variables vanish as soon as a function finishes executing. State tells React: 'Remember this value between renders, and whenever it changes, re-run this component to update the screen.'",
		bad: false,
		title: "CORE CONCEPT",
	},
];

export const calloutSnapshotTrap = [
	{
		k: "STATE BEHAVES LIKE A SNAPSHOT",
		d: "Calling a state setter does not change the variable in your currently running code. It asks React to schedule a new render with the updated value for the next snapshot. Calling console.log right after a setter always prints the current render's value.",
		bad: true,
		title: "THE SNAPSHOT TRAP",
	},
];

export const calloutMutationTrap = [
	{
		k: "NEVER MUTATE STATE DIRECTLY",
		d: "React detects state changes using reference equality (Object.is). If you mutate an object or array directly (user.name = 'Alex' or list.push(item)), its memory reference remains identical, and React will skip re-rendering entirely.",
		bad: true,
		title: "MUTATION HAZARD",
	},
];

export const breadcrumbs = [
	{ link: "/blog", text: "Blog" },
	{ link: "/blog/react/use-state-hook", text: "React" },
	{ link: "", text: "useState Hook" },
];

export const regularVariableVsStateCode = `import { useState } from "react";

export default function CounterComparison() {
	let regularCount = 0;
	const [stateCount, setStateCount] = useState(0);

	function handleRegularClick() {
		regularCount += 1;
		console.log("regularCount:", regularCount);
		// Output on click 1: regularCount: 1
		// But the UI never updates! On next render, regularCount resets to 0.
	}

	function handleStateClick() {
		setStateCount(stateCount + 1);
		console.log("Triggered re-render with new value:", stateCount + 1);
		// Output on click 1: Triggered re-render with new value: 1
		// React schedules a re-render and updates the screen!
	}

	return (
		<div>
			<button onClick={handleRegularClick}>Regular: {regularCount}</button>
			<button onClick={handleStateClick}>State: {stateCount}</button>
		</div>
	);
}`;

export const anatomyUseStateCode = `import { useState } from "react";

export default function StatusBadge() {
	const [status, setStatus] = useState("idle");

	function activate() {
		setStatus("active");
	}

	console.log("Current render status:", status);
	// Output initial mount: Current render status: idle
	// Output after click:   Current render status: active

	return (
		<div>
			<span>Status: {status}</span>
			<button onClick={activate}>Activate</button>
		</div>
	);
}`;

export const counterSnapshotCode = `import { useState } from "react";

export default function SnapshotDemo() {
	const [count, setCount] = useState(0);

	function handleClick() {
		console.log("Before setter:", count);
		// Output: Before setter: 0

		setCount(count + 1);

		console.log("Immediately after setter:", count);
		// Output: Immediately after setter: 0
		// The variable 'count' inside this execution is fixed at 0!
	}

	return <button onClick={handleClick}>Count: {count}</button>;
}`;

export const updaterFunctionCode = `import { useState } from "react";

export default function BatchingDemo() {
	const [count, setCount] = useState(0);

	function handleDirectUpdates() {
		setCount(count + 1);
		setCount(count + 1);
		setCount(count + 1);
		console.log("Scheduled three direct setCount(0 + 1) calls");
		// Output after render: count becomes 1 (all three read count as 0)
	}

	function handleUpdaterUpdates() {
		setCount((prev) => prev + 1);
		setCount((prev) => prev + 1);
		setCount((prev) => prev + 1);
		console.log("Scheduled three functional updates in a queue");
		// Output after render: count becomes 3 (each receives the latest queued value)
	}

	return (
		<div>
			<p>Count: {count}</p>
			<button onClick={handleDirectUpdates}>+1 (Direct)</button>
			<button onClick={handleUpdaterUpdates}>+3 (Functional)</button>
		</div>
	);
}`;

export const objectStateCode = `import { useState } from "react";

interface UserProfile {
	name: string;
	role: string;
	age: number;
}

export default function ProfileEditor() {
	const [user, setUser] = useState<UserProfile>({
		name: "Prakash",
		role: "Developer",
		age: 25,
	});

	function handleWrongUpdate() {
		user.age = 26;
		console.log("Direct mutation:", user.age);
		// Output: Direct mutation: 26
		// But React detects the same object reference and DOES NOT re-render!
	}

	function handleCorrectUpdate() {
		setUser((prev) => ({
			...prev,
			age: 26,
		}));
		console.log("Scheduled state update with a new object copy");
		// Output: Scheduled state update with a new object copy
		// React detects a new object reference and updates the screen!
	}

	return (
		<div>
			<p>{user.name} ({user.role}) - Age: {user.age}</p>
			<button onClick={handleWrongUpdate}>Mutate Directly (Broken)</button>
			<button onClick={handleCorrectUpdate}>Copy with Spread (Correct)</button>
		</div>
	);
}`;

export const arrayStateCode = `import { useState } from "react";

interface TodoItem {
	id: number;
	text: string;
	done: boolean;
}

export default function TodoList() {
	const [todos, setTodos] = useState<TodoItem[]>([
		{ id: 1, text: "Learn React State", done: true },
		{ id: 2, text: "Master useState Hook", done: false },
	]);

	function addTodo(text: string) {
		const newItem = { id: Date.now(), text, done: false };
		setTodos((prev) => [...prev, newItem]);
		console.log("Added new item via array spread");
		// Output: Added new item via array spread
	}

	function toggleTodo(id: number) {
		setTodos((prev) =>
			prev.map((item) => (item.id === id ? { ...item, done: !item.done } : item))
		);
		console.log("Toggled item via array map");
		// Output: Toggled item via array map
	}

	function removeTodo(id: number) {
		setTodos((prev) => prev.filter((item) => item.id !== id));
		console.log("Removed item via array filter");
		// Output: Removed item via array filter
	}

	return (
		<ul>
			{todos.map((item) => (
				<li key={item.id} onClick={() => toggleTodo(item.id)}>
					{item.done ? "✓" : "○"} {item.text}
				</li>
			))}
		</ul>
	);
}`;

export const lazyInitCode = `import { useState } from "react";

function getInitialSettings(): string {
	console.log("Running heavy localStorage read...");
	// Output: Running heavy localStorage read...
	return "dark";
}

export default function ThemeSwitcher() {
	const [themeDirect] = useState(getInitialSettings());

	const [themeLazy, setThemeLazy] = useState(() => getInitialSettings());

	console.log("Rendered with theme:", themeLazy);
	// Output: Rendered with theme: dark

	return (
		<button onClick={() => setThemeLazy(themeLazy === "dark" ? "light" : "dark")}>
			Theme: {themeLazy}
		</button>
	);
}`;
