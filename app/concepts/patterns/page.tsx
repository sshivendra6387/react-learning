/**
 * Design Patterns Page
 * 
 * Interactive examples of senior-level React patterns
 */

'use client';

import { useState, createContext, useContext, ReactNode, useCallback } from 'react';
import { Button } from '@/components/ui/atoms';
import { Card } from '@/components/ui/molecules';

// ============================================
// Compound Component Pattern
// ============================================

interface AccordionContextType {
    openItems: Set<string>;
    toggle: (id: string) => void;
}

const AccordionContext = createContext<AccordionContextType | null>(null);

function useAccordionContext() {
    const context = useContext(AccordionContext);
    if (!context) throw new Error('Accordion components must be used within Accordion');
    return context;
}

function Accordion({ children, allowMultiple = false }: { children: ReactNode; allowMultiple?: boolean }) {
    const [openItems, setOpenItems] = useState<Set<string>>(new Set());

    const toggle = useCallback((id: string) => {
        setOpenItems(prev => {
            const next = new Set(prev);
            if (next.has(id)) {
                next.delete(id);
            } else {
                if (!allowMultiple) next.clear();
                next.add(id);
            }
            return next;
        });
    }, [allowMultiple]);

    return (
        <AccordionContext.Provider value={{ openItems, toggle }}>
            <div className="border rounded-lg divide-y">{children}</div>
        </AccordionContext.Provider>
    );
}

function AccordionItem({ id, title, children }: { id: string; title: string; children: ReactNode }) {
    const { openItems, toggle } = useAccordionContext();
    const isOpen = openItems.has(id);

    return (
        <div>
            <button
                onClick={() => toggle(id)}
                className="w-full px-4 py-3 flex justify-between items-center hover:bg-gray-50 text-left"
            >
                <span className="font-medium">{title}</span>
                <span className="text-gray-500">{isOpen ? '−' : '+'}</span>
            </button>
            {isOpen && (
                <div className="px-4 py-3 bg-gray-50 border-t">{children}</div>
            )}
        </div>
    );
}

Accordion.Item = AccordionItem;

function CompoundComponentExample() {
    return (
        <div className="space-y-4">
            <h4 className="font-medium">Example: Accordion</h4>
            <Accordion>
                <Accordion.Item id="1" title="What is React?">
                    React is a JavaScript library for building user interfaces.
                </Accordion.Item>
                <Accordion.Item id="2" title="What are hooks?">
                    Hooks are functions that let you use state and other React features without writing a class.
                </Accordion.Item>
                <Accordion.Item id="3" title="What is JSX?">
                    JSX is a syntax extension for JavaScript that looks similar to HTML.
                </Accordion.Item>
            </Accordion>

            <div className="p-4 bg-gray-50 rounded-lg mt-4">
                <h4 className="font-medium mb-2">Pattern Benefits:</h4>
                <ul className="text-sm text-gray-600 list-disc pl-5 space-y-1">
                    <li>Self-documenting API (Accordion.Item)</li>
                    <li>Internal state shared via Context</li>
                    <li>Flexible composition</li>
                    <li>Parent controls behavior, children control rendering</li>
                </ul>
            </div>
        </div>
    );
}

// ============================================
// Render Props Pattern
// ============================================

interface MousePosition {
    x: number;
    y: number;
}

function MouseTracker({ render }: { render: (pos: MousePosition) => ReactNode }) {
    const [position, setPosition] = useState({ x: 0, y: 0 });

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        const rect = e.currentTarget.getBoundingClientRect();
        setPosition({
            x: Math.round(e.clientX - rect.left),
            y: Math.round(e.clientY - rect.top),
        });
    };

    return (
        <div
            onMouseMove={handleMouseMove}
            className="relative h-48 bg-gradient-to-br from-blue-50 to-purple-50 rounded-lg border-2 border-dashed border-gray-300 cursor-crosshair"
        >
            {render(position)}
        </div>
    );
}

function RenderPropsExample() {
    return (
        <div className="space-y-4">
            <p className="text-sm text-gray-600">Move your mouse in the box below:</p>

            <MouseTracker
                render={({ x, y }) => (
                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="text-2xl font-mono">
                            ({x}, {y})
                        </div>
                        <div
                            className="absolute w-4 h-4 bg-blue-500 rounded-full transform -translate-x-1/2 -translate-y-1/2 pointer-events-none"
                            style={{ left: x, top: y }}
                        />
                    </div>
                )}
            />

            <div className="p-4 bg-gray-50 rounded-lg">
                <h4 className="font-medium mb-2">Pattern Benefits:</h4>
                <ul className="text-sm text-gray-600 list-disc pl-5 space-y-1">
                    <li>Inversion of control - caller decides rendering</li>
                    <li>Reusable logic with flexible UI</li>
                    <li>Similar to custom hooks but for JSX composition</li>
                </ul>
            </div>
        </div>
    );
}

// ============================================
// Higher-Order Component (HOC) Pattern
// ============================================

interface WithLoadingProps {
    isLoading: boolean;
}

function withLoading<P extends object>(
    WrappedComponent: React.ComponentType<P>,
    LoadingComponent: React.ComponentType = () => <div>Loading...</div>
) {
    return function WithLoadingComponent(props: P & WithLoadingProps) {
        const { isLoading, ...rest } = props;

        if (isLoading) {
            return <LoadingComponent />;
        }

        return <WrappedComponent {...(rest as P)} />;
    };
}

function UserCard({ name, email }: { name: string; email: string }) {
    return (
        <div className="p-4 bg-white border rounded-lg shadow-sm">
            <h3 className="font-medium text-lg">{name}</h3>
            <p className="text-gray-600">{email}</p>
        </div>
    );
}

const UserCardWithLoading = withLoading(UserCard, () => (
    <div className="p-4 bg-gray-100 border rounded-lg animate-pulse">
        <div className="h-6 w-32 bg-gray-300 rounded mb-2" />
        <div className="h-4 w-48 bg-gray-200 rounded" />
    </div>
));

function HOCExample() {
    const [isLoading, setIsLoading] = useState(true);

    return (
        <div className="space-y-4">
            <div className="flex items-center gap-4">
                <Button
                    onClick={() => setIsLoading(!isLoading)}
                    size="sm"
                >
                    Toggle Loading: {isLoading ? 'ON' : 'OFF'}
                </Button>
            </div>

            <UserCardWithLoading
                isLoading={isLoading}
                name="John Doe"
                email="john@example.com"
            />

            <div className="p-4 bg-gray-50 rounded-lg">
                <h4 className="font-medium mb-2">Pattern Notes:</h4>
                <ul className="text-sm text-gray-600 list-disc pl-5 space-y-1">
                    <li>HOC = function that takes component, returns enhanced component</li>
                    <li>Common for cross-cutting concerns (auth, logging, loading)</li>
                    <li>Less common in modern React - prefer hooks</li>
                    <li>Still good to know for interviews and legacy code</li>
                </ul>
            </div>
        </div>
    );
}

// ============================================
// Controlled vs Uncontrolled Pattern
// ============================================

function ControlledUncontrolledExample() {
    // Controlled - React owns the state
    const [controlledValue, setControlledValue] = useState('');

    // Uncontrolled - DOM owns the state
    const uncontrolledRef = useCallback((node: HTMLInputElement | null) => {
        if (node) {
            node.value = 'Initial uncontrolled value';
        }
    }, []);

    const handleUncontrolledSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        alert(`Uncontrolled value: ${formData.get('uncontrolled')}`);
    };

    return (
        <div className="space-y-6">
            <div className="space-y-2">
                <h4 className="font-medium">Controlled Input</h4>
                <input
                    value={controlledValue}
                    onChange={(e) => setControlledValue(e.target.value)}
                    className="w-full px-3 py-2 border rounded-lg"
                    placeholder="Type here..."
                />
                <p className="text-sm text-gray-600">
                    Value in React state: &quot;{controlledValue}&quot;
                </p>
            </div>

            <div className="space-y-2">
                <h4 className="font-medium">Uncontrolled Input</h4>
                <form onSubmit={handleUncontrolledSubmit} className="flex gap-2">
                    <input
                        ref={uncontrolledRef}
                        name="uncontrolled"
                        className="flex-1 px-3 py-2 border rounded-lg"
                        placeholder="Type here..."
                    />
                    <Button type="submit" size="sm">Get Value</Button>
                </form>
                <p className="text-sm text-gray-600">
                    Value only accessible on form submit or via ref
                </p>
            </div>

            <div className="p-4 bg-gray-50 rounded-lg">
                <h4 className="font-medium mb-2">When to use which:</h4>
                <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                        <p className="font-medium text-green-700">Controlled:</p>
                        <ul className="text-gray-600 list-disc pl-5">
                            <li>Input validation</li>
                            <li>Conditional disabling</li>
                            <li>Enforcing formats</li>
                            <li>Dynamic form fields</li>
                        </ul>
                    </div>
                    <div>
                        <p className="font-medium text-blue-700">Uncontrolled:</p>
                        <ul className="text-gray-600 list-disc pl-5">
                            <li>Simple forms</li>
                            <li>File inputs</li>
                            <li>Integration with non-React code</li>
                            <li>Performance (less re-renders)</li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
}

// ============================================
// Main Page
// ============================================

export default function PatternsPage() {
    return (
        <div className="min-h-screen bg-gray-100 py-12 px-4">
            <div className="max-w-4xl mx-auto">
                <header className="mb-12 text-center">
                    <h1 className="text-4xl font-bold text-gray-900 mb-4">
                        React Design Patterns
                    </h1>
                    <p className="text-xl text-gray-600">
                        Senior-level patterns every React developer should know
                    </p>
                </header>

                <div className="space-y-8">
                    <Card variant="elevated">
                        <Card.Header>
                            <Card.Title>Compound Components</Card.Title>
                            <Card.Description>
                                Components that work together to form a complete UI
                            </Card.Description>
                        </Card.Header>
                        <Card.Content>
                            <CompoundComponentExample />
                        </Card.Content>
                    </Card>

                    <Card variant="elevated">
                        <Card.Header>
                            <Card.Title>Render Props</Card.Title>
                            <Card.Description>
                                Share code using a prop whose value is a function
                            </Card.Description>
                        </Card.Header>
                        <Card.Content>
                            <RenderPropsExample />
                        </Card.Content>
                    </Card>

                    <Card variant="elevated">
                        <Card.Header>
                            <Card.Title>Higher-Order Components (HOC)</Card.Title>
                            <Card.Description>
                                Functions that take a component and return an enhanced component
                            </Card.Description>
                        </Card.Header>
                        <Card.Content>
                            <HOCExample />
                        </Card.Content>
                    </Card>

                    <Card variant="elevated">
                        <Card.Header>
                            <Card.Title>Controlled vs Uncontrolled</Card.Title>
                            <Card.Description>
                                Two approaches to managing form input state
                            </Card.Description>
                        </Card.Header>
                        <Card.Content>
                            <ControlledUncontrolledExample />
                        </Card.Content>
                    </Card>
                </div>
            </div>
        </div>
    );
}
