import {
    BookOpen,
    Code,
    Layers,
    Zap,
    Database,
    Shield,
    Rocket,
    Settings,
    type LucideProps,
} from "lucide-react";

export interface SubTopic {
    id: string;
    title: string;
    answer: string;
    icon?: string;
    codeExample?: string;
    difficulty?: "beginner" | "intermediate" | "advanced";
}

export interface Topic {
    id: string;
    title: string;
    answer: string;
    icon: string;
    color: string;
    subtopics?: SubTopic[];
    difficulty?: "beginner" | "intermediate" | "advanced";
    tags?: string[];
}

export const topics: Topic[] = [
    {
        id: "1",
        title: "React Fundamentals",
        answer:
            "React is a JavaScript library for building user interfaces. It uses a component-based architecture and a virtual DOM to efficiently update and render UI components. React's declarative approach makes it easier to reason about your application state and build complex UIs from simple, reusable pieces.",
        icon: "BookOpen",
        color: "#61DAFB",
        difficulty: "beginner",
        tags: ["basics", "core"],
        subtopics: [
            {
                id: "1-1",
                title: "JSX Syntax",
                answer:
                    "JSX is a syntax extension for JavaScript that looks similar to HTML. It allows you to write HTML-like code in your JavaScript files, making it easier to visualize the UI structure. JSX gets compiled to React.createElement() calls.",
                icon: "Code",
                difficulty: "beginner",
                codeExample: `const element = <h1>Hello, {name}!</h1>;`,
            },
            {
                id: "1-2",
                title: "Components",
                answer:
                    "Components are the building blocks of React applications. They are independent, reusable pieces of code that return HTML via a render function. Components can be functional (using hooks) or class-based.",
                icon: "Layers",
                difficulty: "beginner",
                codeExample: `function Welcome({ name }) {
  return <h1>Hello, {name}</h1>;
}`,
            },
            {
                id: "1-3",
                title: "Props",
                answer:
                    "Props (short for properties) are read-only inputs passed from a parent component to a child component. They allow data to flow down the component tree and enable component reusability.",
                icon: "Settings",
                difficulty: "beginner",
            },
        ],
    },
    {
        id: "2",
        title: "State Management",
        answer:
            "State management in React refers to how data is shared and managed across components. React provides built-in state management through useState and useReducer hooks, while external libraries like Redux, Zustand, or Jotai offer more advanced solutions for complex applications.",
        icon: "Database",
        color: "#764ABC",
        difficulty: "intermediate",
        tags: ["state", "hooks"],
        subtopics: [
            {
                id: "2-1",
                title: "useState Hook",
                answer:
                    "The useState hook is the most basic way to add state to functional components. It returns a stateful value and a function to update it. The component re-renders whenever the state changes.",
                icon: "Zap",
                difficulty: "beginner",
                codeExample: `const [count, setCount] = useState(0);`,
            },
            {
                id: "2-2",
                title: "useReducer Hook",
                answer:
                    "useReducer is an alternative to useState for managing complex state logic. It accepts a reducer function and an initial state, returning the current state and a dispatch function. Best for state with multiple sub-values or complex update logic.",
                icon: "Settings",
                difficulty: "intermediate",
                codeExample: `const [state, dispatch] = useReducer(reducer, initialState);`,
            },
            {
                id: "2-3",
                title: "Context API",
                answer:
                    "The Context API provides a way to pass data through the component tree without manually passing props at every level. It's ideal for sharing global data like themes, user authentication, or language preferences.",
                icon: "Layers",
                difficulty: "intermediate",
            },
        ],
    },
    {
        id: "3",
        title: "Performance Optimization",
        answer:
            "React performance optimization involves techniques to reduce unnecessary re-renders and improve the overall speed of your application. Key strategies include memoization, code splitting, and efficient state management.",
        icon: "Rocket",
        color: "#FF6B6B",
        difficulty: "advanced",
        tags: ["performance", "optimization"],
        subtopics: [
            {
                id: "3-1",
                title: "React.memo",
                answer:
                    "React.memo is a higher-order component that memoizes the result of a component. It prevents unnecessary re-renders by comparing props and only re-rendering when props change.",
                icon: "Shield",
                difficulty: "intermediate",
                codeExample: `const MemoizedComponent = React.memo(MyComponent);`,
            },
            {
                id: "3-2",
                title: "useMemo & useCallback",
                answer:
                    "useMemo memoizes expensive calculations, while useCallback memoizes functions. Both help prevent unnecessary re-renders by maintaining referential equality between renders.",
                icon: "Zap",
                difficulty: "advanced",
                codeExample: `const memoizedValue = useMemo(() => computeExpensiveValue(a, b), [a, b]);
const memoizedCallback = useCallback(() => doSomething(a, b), [a, b]);`,
            },
            {
                id: "3-3",
                title: "Code Splitting",
                answer:
                    "Code splitting allows you to split your code into smaller chunks that can be loaded on demand. React.lazy and Suspense enable component-level code splitting for better initial load performance.",
                icon: "Layers",
                difficulty: "advanced",
                codeExample: `const LazyComponent = React.lazy(() => import('./LazyComponent'));`,
            },
        ],
    },
    {
        id: "4",
        title: "Hooks Deep Dive",
        answer:
            "React Hooks are functions that let you use state and other React features in functional components. They provide a more direct API to React concepts you already know: props, state, context, refs, and lifecycle.",
        icon: "Zap",
        color: "#00D4FF",
        difficulty: "intermediate",
        tags: ["hooks", "advanced"],
        subtopics: [
            {
                id: "4-1",
                title: "useEffect",
                answer:
                    "useEffect lets you perform side effects in functional components. It serves the same purpose as componentDidMount, componentDidUpdate, and componentWillUnmount combined, but unified into a single API.",
                icon: "Rocket",
                difficulty: "beginner",
                codeExample: `useEffect(() => {
  document.title = \`Count: \${count}\`;
  return () => cleanup();
}, [count]);`,
            },
            {
                id: "4-2",
                title: "useRef",
                answer:
                    "useRef returns a mutable ref object that persists for the full lifetime of the component. It's commonly used to access DOM elements directly or to store mutable values that don't trigger re-renders.",
                icon: "Shield",
                difficulty: "intermediate",
                codeExample: `const inputRef = useRef(null);
inputRef.current.focus();`,
            },
            {
                id: "4-3",
                title: "Custom Hooks",
                answer:
                    "Custom hooks let you extract component logic into reusable functions. A custom hook is a JavaScript function whose name starts with 'use' and that may call other hooks.",
                icon: "Code",
                difficulty: "intermediate",
                codeExample: `function useWindowSize() {
  const [size, setSize] = useState({ width: 0, height: 0 });
  // ... logic
  return size;
}`,
            },
        ],
    },
    {
        id: "5",
        title: "Security Best Practices",
        answer:
            "Security in React applications involves protecting against common vulnerabilities like XSS attacks, ensuring proper authentication, and following secure coding practices. React provides built-in protection against some attacks but developers must still be vigilant.",
        icon: "Shield",
        color: "#10B981",
        difficulty: "advanced",
        tags: ["security", "best-practices"],
        subtopics: [
            {
                id: "5-1",
                title: "XSS Prevention",
                answer:
                    "React automatically escapes values embedded in JSX, helping prevent XSS attacks. However, using dangerouslySetInnerHTML bypasses this protection and should be used with caution.",
                icon: "Shield",
                difficulty: "intermediate",
            },
            {
                id: "5-2",
                title: "Secure Authentication",
                answer:
                    "Implement secure authentication using JWT tokens, httpOnly cookies, and proper session management. Never store sensitive data in localStorage and always validate tokens on the server.",
                icon: "Settings",
                difficulty: "advanced",
            },
        ],
    },
];

// Icon mapping for dynamic rendering
export const iconMap: Record<string, React.ComponentType<LucideProps>> = {
    BookOpen,
    Code,
    Layers,
    Zap,
    Database,
    Shield,
    Rocket,
    Settings,
};
