/**
 * Hooks Concept Page - Interactive Examples
 * 
 * This page demonstrates all major React hooks with
 * live, interactive examples for learning and interview prep.
 */

'use client';

import { useState, useEffect, useReducer, useCallback, useMemo, useRef, useLayoutEffect } from 'react';
import { Button } from '@/components/ui/atoms';
import { Card } from '@/components/ui/molecules';

// ============================================
// useState Examples
// ============================================

function UseStateExample() {
    // Basic useState
    const [count, setCount] = useState(0);

    // Object state (note: need to spread previous state)
    const [user, setUser] = useState({ name: '', email: '' });

    // Lazy initialization (expensive computation only runs once)
    const [expensiveValue] = useState(() => {
        console.log('Computing expensive initial value...');
        return Math.random() * 1000;
    });

    return (
        <div className="space-y-4">
            <div className="flex items-center gap-4">
                <span className="text-lg font-mono">Count: {count}</span>
                <Button onClick={() => setCount(c => c + 1)} size="sm">Increment</Button>
                <Button onClick={() => setCount(0)} variant="secondary" size="sm">Reset</Button>
            </div>

            <div className="text-sm text-gray-600">
                <p>Lazy initial value: {expensiveValue.toFixed(2)}</p>
            </div>

            <div className="p-4 bg-gray-50 rounded-lg">
                <h4 className="font-medium mb-2">Interview Note:</h4>
                <ul className="text-sm text-gray-600 list-disc pl-5 space-y-1">
                    <li>useState setter triggers re-render</li>
                    <li>Use functional updates (c =&gt; c + 1) when depending on previous state</li>
                    <li>Lazy initialization for expensive computations</li>
                </ul>
            </div>
        </div>
    );
}

// ============================================
// useEffect Examples
// ============================================

function UseEffectExample() {
    const [seconds, setSeconds] = useState(0);
    const [isRunning, setIsRunning] = useState(false);
    const [windowWidth, setWindowWidth] = useState(0);

    // Timer effect with cleanup
    useEffect(() => {
        if (!isRunning) return;

        const intervalId = setInterval(() => {
            setSeconds(s => s + 1);
        }, 1000);

        // Cleanup function - runs on unmount or when deps change
        return () => {
            clearInterval(intervalId);
        };
    }, [isRunning]);

    // Window resize listener
    useEffect(() => {
        const handleResize = () => setWindowWidth(window.innerWidth);
        handleResize(); // Set initial value

        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []); // Empty deps = run once on mount

    return (
        <div className="space-y-4">
            <div className="flex items-center gap-4">
                <span className="text-2xl font-mono w-20">{seconds}s</span>
                <Button onClick={() => setIsRunning(!isRunning)} size="sm">
                    {isRunning ? 'Pause' : 'Start'}
                </Button>
                <Button onClick={() => setSeconds(0)} variant="secondary" size="sm">Reset</Button>
            </div>

            <p className="text-sm text-gray-600">Window width: {windowWidth}px</p>

            <div className="p-4 bg-gray-50 rounded-lg">
                <h4 className="font-medium mb-2">Interview Note:</h4>
                <ul className="text-sm text-gray-600 list-disc pl-5 space-y-1">
                    <li>Cleanup function prevents memory leaks</li>
                    <li>Empty deps [] = runs once on mount</li>
                    <li>No deps = runs after every render (rarely needed)</li>
                    <li>useEffect runs AFTER paint (async)</li>
                </ul>
            </div>
        </div>
    );
}

// ============================================
// useReducer Example
// ============================================

interface TodoState {
    todos: { id: number; text: string; done: boolean }[];
    filter: 'all' | 'active' | 'completed';
}

type TodoAction =
    | { type: 'ADD'; text: string }
    | { type: 'TOGGLE'; id: number }
    | { type: 'DELETE'; id: number }
    | { type: 'SET_FILTER'; filter: TodoState['filter'] };

function todoReducer(state: TodoState, action: TodoAction): TodoState {
    switch (action.type) {
        case 'ADD':
            return {
                ...state,
                todos: [...state.todos, { id: Date.now(), text: action.text, done: false }]
            };
        case 'TOGGLE':
            return {
                ...state,
                todos: state.todos.map(t =>
                    t.id === action.id ? { ...t, done: !t.done } : t
                )
            };
        case 'DELETE':
            return {
                ...state,
                todos: state.todos.filter(t => t.id !== action.id)
            };
        case 'SET_FILTER':
            return { ...state, filter: action.filter };
        default:
            return state;
    }
}

function UseReducerExample() {
    const [state, dispatch] = useReducer(todoReducer, {
        todos: [
            { id: 1, text: 'Learn useReducer', done: true },
            { id: 2, text: 'Practice interviews', done: false },
        ],
        filter: 'all'
    });
    const [input, setInput] = useState('');

    const filteredTodos = state.todos.filter(todo => {
        if (state.filter === 'active') return !todo.done;
        if (state.filter === 'completed') return todo.done;
        return true;
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (input.trim()) {
            dispatch({ type: 'ADD', text: input });
            setInput('');
        }
    };

    return (
        <div className="space-y-4">
            <form onSubmit={handleSubmit} className="flex gap-2">
                <input
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Add todo..."
                    className="flex-1 px-3 py-2 border rounded-lg"
                />
                <Button type="submit" size="sm">Add</Button>
            </form>

            <div className="flex gap-2">
                {(['all', 'active', 'completed'] as const).map(filter => (
                    <button
                        key={filter}
                        onClick={() => dispatch({ type: 'SET_FILTER', filter })}
                        className={`px-3 py-1 rounded ${state.filter === filter ? 'bg-blue-500 text-white' : 'bg-gray-100'
                            }`}
                    >
                        {filter}
                    </button>
                ))}
            </div>

            <ul className="space-y-2">
                {filteredTodos.map(todo => (
                    <li key={todo.id} className="flex items-center gap-2">
                        <input
                            type="checkbox"
                            checked={todo.done}
                            onChange={() => dispatch({ type: 'TOGGLE', id: todo.id })}
                        />
                        <span className={todo.done ? 'line-through text-gray-400' : ''}>
                            {todo.text}
                        </span>
                        <button
                            onClick={() => dispatch({ type: 'DELETE', id: todo.id })}
                            className="text-red-500 text-sm ml-auto"
                        >
                            ×
                        </button>
                    </li>
                ))}
            </ul>

            <div className="p-4 bg-gray-50 rounded-lg">
                <h4 className="font-medium mb-2">Interview Note:</h4>
                <ul className="text-sm text-gray-600 list-disc pl-5 space-y-1">
                    <li>useReducer for complex state logic</li>
                    <li>Actions describe WHAT happened, reducer decides HOW state changes</li>
                    <li>Prefer useReducer when next state depends on previous</li>
                </ul>
            </div>
        </div>
    );
}

// ============================================
// useCallback & useMemo Example
// ============================================

function UseCallbackMemoExample() {
    const [count, setCount] = useState(0);
    const [items, setItems] = useState([1, 5, 3, 9, 2]);

    // useMemo - memoize computed value
    const sortedItems = useMemo(() => {
        console.log('Sorting items...');
        return [...items].sort((a, b) => a - b);
    }, [items]);

    const sum = useMemo(() => {
        console.log('Calculating sum...');
        return items.reduce((a, b) => a + b, 0);
    }, [items]);

    // useCallback - memoize function
    const handleAddItem = useCallback(() => {
        const newItem = Math.floor(Math.random() * 100);
        setItems(prev => [...prev, newItem]);
    }, []);

    return (
        <div className="space-y-4">
            <div className="flex items-center gap-4">
                <span>Count: {count}</span>
                <Button onClick={() => setCount(c => c + 1)} size="sm">
                    Increment Count
                </Button>
            </div>

            <div className="flex items-center gap-4">
                <span>Items: [{sortedItems.join(', ')}]</span>
                <Button onClick={handleAddItem} size="sm" variant="secondary">
                    Add Random Item
                </Button>
            </div>

            <p className="text-sm text-gray-600">Sum: {sum}</p>

            <div className="p-4 bg-gray-50 rounded-lg">
                <h4 className="font-medium mb-2">Interview Note:</h4>
                <ul className="text-sm text-gray-600 list-disc pl-5 space-y-1">
                    <li>useMemo for expensive calculations</li>
                    <li>useCallback for stable function references</li>
                    <li>Open console to see when recalculation happens</li>
                    <li>Incrementing count doesn&apos;t trigger sort/sum recalculation!</li>
                </ul>
            </div>
        </div>
    );
}

// ============================================
// useRef Example
// ============================================

function UseRefExample() {
    const inputRef = useRef<HTMLInputElement>(null);
    const renderCount = useRef(0);
    const [, forceUpdate] = useState({});

    // Increment on every render (doesn't cause re-render itself)
    renderCount.current++;

    const focusInput = () => {
        inputRef.current?.focus();
    };

    return (
        <div className="space-y-4">
            <div className="flex items-center gap-4">
                <input
                    ref={inputRef}
                    placeholder="Click button to focus me"
                    className="px-3 py-2 border rounded-lg"
                />
                <Button onClick={focusInput} size="sm">Focus Input</Button>
            </div>

            <div className="flex items-center gap-4">
                <span>Render count: {renderCount.current}</span>
                <Button onClick={() => forceUpdate({})} size="sm" variant="secondary">
                    Force Re-render
                </Button>
            </div>

            <div className="p-4 bg-gray-50 rounded-lg">
                <h4 className="font-medium mb-2">Interview Note:</h4>
                <ul className="text-sm text-gray-600 list-disc pl-5 space-y-1">
                    <li>useRef for DOM element access</li>
                    <li>useRef for mutable values that don&apos;t trigger re-renders</li>
                    <li>ref.current can be mutated directly</li>
                    <li>Common for storing previous values, timers, etc.</li>
                </ul>
            </div>
        </div>
    );
}

// ============================================
// Main Page Component
// ============================================

export default function HooksPage() {
    return (
        <div className="min-h-screen bg-gray-100 py-12 px-4">
            <div className="max-w-4xl mx-auto">
                <header className="mb-12 text-center">
                    <h1 className="text-4xl font-bold text-gray-900 mb-4">
                        React Hooks - Interactive Examples
                    </h1>
                    <p className="text-xl text-gray-600">
                        Practice and understand every major React hook
                    </p>
                </header>

                <div className="space-y-8">
                    <Card variant="elevated">
                        <Card.Header>
                            <Card.Title>useState</Card.Title>
                            <Card.Description>The most basic hook for managing component state</Card.Description>
                        </Card.Header>
                        <Card.Content>
                            <UseStateExample />
                        </Card.Content>
                    </Card>

                    <Card variant="elevated">
                        <Card.Header>
                            <Card.Title>useEffect</Card.Title>
                            <Card.Description>Side effects, subscriptions, and cleanup</Card.Description>
                        </Card.Header>
                        <Card.Content>
                            <UseEffectExample />
                        </Card.Content>
                    </Card>

                    <Card variant="elevated">
                        <Card.Header>
                            <Card.Title>useReducer</Card.Title>
                            <Card.Description>Complex state logic with actions and reducers</Card.Description>
                        </Card.Header>
                        <Card.Content>
                            <UseReducerExample />
                        </Card.Content>
                    </Card>

                    <Card variant="elevated">
                        <Card.Header>
                            <Card.Title>useCallback & useMemo</Card.Title>
                            <Card.Description>Performance optimization through memoization</Card.Description>
                        </Card.Header>
                        <Card.Content>
                            <UseCallbackMemoExample />
                        </Card.Content>
                    </Card>

                    <Card variant="elevated">
                        <Card.Header>
                            <Card.Title>useRef</Card.Title>
                            <Card.Description>DOM access and mutable values without re-renders</Card.Description>
                        </Card.Header>
                        <Card.Content>
                            <UseRefExample />
                        </Card.Content>
                    </Card>
                </div>
            </div>
        </div>
    );
}
