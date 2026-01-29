/**
 * React 19 New Features Page
 * 
 * Demonstrates the latest React 19 features
 */

'use client';

import { Suspense, useState, useTransition, useDeferredValue, useId } from 'react';
import { Button } from '@/components/ui/atoms';
import { Card } from '@/components/ui/molecules';

// ============================================
// useTransition Example
// ============================================

function UseTransitionExample() {
    const [tab, setTab] = useState('about');
    const [isPending, startTransition] = useTransition();

    const handleTabChange = (newTab: string) => {
        // Mark as non-urgent update
        startTransition(() => {
            setTab(newTab);
        });
    };

    return (
        <div className="space-y-4">
            <div className="flex gap-2">
                {['about', 'posts', 'contact'].map((t) => (
                    <button
                        key={t}
                        onClick={() => handleTabChange(t)}
                        className={`px-4 py-2 rounded-lg capitalize ${tab === t
                                ? 'bg-blue-500 text-white'
                                : 'bg-gray-100 hover:bg-gray-200'
                            }`}
                    >
                        {t}
                    </button>
                ))}
            </div>

            <div className={`p-4 border rounded-lg ${isPending ? 'opacity-50' : ''}`}>
                {isPending && <p className="text-sm text-blue-500 mb-2">Loading...</p>}
                <TabContent tab={tab} />
            </div>

            <div className="p-4 bg-gray-50 rounded-lg">
                <h4 className="font-medium mb-2">useTransition Explained:</h4>
                <ul className="text-sm text-gray-600 list-disc pl-5 space-y-1">
                    <li><code>startTransition</code> marks updates as non-urgent</li>
                    <li><code>isPending</code> shows if transition is in progress</li>
                    <li>UI stays responsive during expensive re-renders</li>
                    <li>User interactions (typing, clicking) stay smooth</li>
                </ul>
            </div>
        </div>
    );
}

function TabContent({ tab }: { tab: string }) {
    // Simulate slow render
    const start = performance.now();
    while (performance.now() - start < 10) { }

    const content = {
        about: 'This is the About tab content. Learn more about React 19!',
        posts: 'Browse through posts. Each tab renders with a simulated delay.',
        contact: 'Contact us for more information about React development.',
    }[tab];

    return <p>{content}</p>;
}

// ============================================
// useDeferredValue Example
// ============================================

function UseDeferredValueExample() {
    const [query, setQuery] = useState('');
    const deferredQuery = useDeferredValue(query);

    const isStale = query !== deferredQuery;

    return (
        <div className="space-y-4">
            <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type to search..."
                className="w-full px-4 py-2 border rounded-lg"
            />

            <div className={`transition-opacity ${isStale ? 'opacity-50' : ''}`}>
                <SearchResults query={deferredQuery} />
            </div>

            <div className="flex gap-4 text-sm">
                <div className="p-2 bg-blue-50 rounded">
                    <span className="text-gray-600">Input: </span>
                    <span className="font-mono">&quot;{query}&quot;</span>
                </div>
                <div className="p-2 bg-green-50 rounded">
                    <span className="text-gray-600">Deferred: </span>
                    <span className="font-mono">&quot;{deferredQuery}&quot;</span>
                </div>
            </div>

            <div className="p-4 bg-gray-50 rounded-lg">
                <h4 className="font-medium mb-2">useDeferredValue Explained:</h4>
                <ul className="text-sm text-gray-600 list-disc pl-5 space-y-1">
                    <li>Returns a &quot;lagged&quot; version of the value</li>
                    <li>Input stays responsive while results catch up</li>
                    <li>Perfect for search/filter UIs</li>
                    <li>Similar to debouncing but React-native</li>
                </ul>
            </div>
        </div>
    );
}

function SearchResults({ query }: { query: string }) {
    const items = Array.from({ length: 100 }, (_, i) => `Item ${i + 1}`);
    const filtered = items.filter(item =>
        item.toLowerCase().includes(query.toLowerCase())
    );

    // Simulate expensive filter
    const start = performance.now();
    while (performance.now() - start < 5) { }

    return (
        <div className="max-h-48 overflow-y-auto border rounded-lg">
            {filtered.slice(0, 10).map(item => (
                <div key={item} className="px-3 py-2 border-b last:border-b-0 hover:bg-gray-50">
                    {item}
                </div>
            ))}
            {filtered.length > 10 && (
                <div className="px-3 py-2 text-gray-500 text-sm">
                    ...and {filtered.length - 10} more
                </div>
            )}
        </div>
    );
}

// ============================================
// useId Example
// ============================================

function UseIdExample() {
    const id1 = useId();
    const id2 = useId();

    return (
        <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
                <FormField id={id1} label="Email" type="email" />
                <FormField id={id2} label="Password" type="password" />
            </div>

            <div className="p-4 bg-gray-50 rounded-lg">
                <h4 className="font-medium mb-2">useId Explained:</h4>
                <ul className="text-sm text-gray-600 list-disc pl-5 space-y-1">
                    <li>Generates stable unique IDs</li>
                    <li>Works with SSR (server-side rendering)</li>
                    <li>Perfect for accessibility (label + input connection)</li>
                    <li>IDs match between server and client hydration</li>
                </ul>
                <div className="mt-2 p-2 bg-gray-100 rounded font-mono text-xs">
                    Generated IDs: {id1}, {id2}
                </div>
            </div>
        </div>
    );
}

function FormField({ id, label, type }: { id: string; label: string; type: string }) {
    const inputId = `${id}-input`;
    const descriptionId = `${id}-desc`;

    return (
        <div>
            <label htmlFor={inputId} className="block text-sm font-medium mb-1">
                {label}
            </label>
            <input
                id={inputId}
                type={type}
                aria-describedby={descriptionId}
                className="w-full px-3 py-2 border rounded-lg"
                placeholder={`Enter ${label.toLowerCase()}`}
            />
            <p id={descriptionId} className="text-xs text-gray-500 mt-1">
                ID: {inputId}
            </p>
        </div>
    );
}

// ============================================
// Server Components & Actions Info
// ============================================

function ServerComponentsInfo() {
    return (
        <div className="space-y-4">
            <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <h4 className="font-medium text-blue-900 mb-2">
                    📦 Server Components (RSC)
                </h4>
                <ul className="text-sm text-blue-800 list-disc pl-5 space-y-1">
                    <li>Components that run only on the server</li>
                    <li>Zero JavaScript sent to browser for these components</li>
                    <li>Direct database/filesystem access</li>
                    <li>Default in Next.js App Router</li>
                </ul>
            </div>

            <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="p-3 bg-green-50 border border-green-200 rounded">
                    <p className="font-medium text-green-800 mb-1">Server Component</p>
                    <pre className="text-xs bg-green-100 p-2 rounded overflow-x-auto">{`// Default - no directive needed
async function Page() {
  const data = await db.query();
  return <div>{data}</div>;
}`}</pre>
                </div>
                <div className="p-3 bg-purple-50 border border-purple-200 rounded">
                    <p className="font-medium text-purple-800 mb-1">Client Component</p>
                    <pre className="text-xs bg-purple-100 p-2 rounded overflow-x-auto">{`'use client';

function Counter() {
  const [count, setCount] = 
    useState(0);
  return <button>...</button>;
}`}</pre>
                </div>
            </div>

            <div className="p-4 bg-orange-50 border border-orange-200 rounded-lg">
                <h4 className="font-medium text-orange-900 mb-2">
                    🚀 Server Actions
                </h4>
                <pre className="text-xs bg-orange-100 p-2 rounded overflow-x-auto mb-2">{`async function submitForm(formData) {
  'use server';
  await db.insert(formData);
  revalidatePath('/');
}

// Use directly in form
<form action={submitForm}>
  <input name="email" />
  <button>Submit</button>
</form>`}</pre>
                <p className="text-sm text-orange-800">
                    No API routes needed for mutations!
                </p>
            </div>
        </div>
    );
}

// ============================================
// Main Page
// ============================================

export default function React19Page() {
    return (
        <div className="min-h-screen bg-gray-100 py-12 px-4">
            <div className="max-w-4xl mx-auto">
                <header className="mb-12 text-center">
                    <h1 className="text-4xl font-bold text-gray-900 mb-4">
                        React 19 New Features
                    </h1>
                    <p className="text-xl text-gray-600">
                        Explore the latest additions to React
                    </p>
                    <div className="mt-4 inline-block px-4 py-2 bg-green-100 text-green-800 rounded-full text-sm">
                        ✨ You&apos;re using React 19!
                    </div>
                </header>

                <div className="space-y-8">
                    <Card variant="elevated">
                        <Card.Header>
                            <Card.Title>useTransition</Card.Title>
                            <Card.Description>
                                Mark state updates as non-blocking transitions
                            </Card.Description>
                        </Card.Header>
                        <Card.Content>
                            <UseTransitionExample />
                        </Card.Content>
                    </Card>

                    <Card variant="elevated">
                        <Card.Header>
                            <Card.Title>useDeferredValue</Card.Title>
                            <Card.Description>
                                Defer updating a non-critical part of the UI
                            </Card.Description>
                        </Card.Header>
                        <Card.Content>
                            <UseDeferredValueExample />
                        </Card.Content>
                    </Card>

                    <Card variant="elevated">
                        <Card.Header>
                            <Card.Title>useId</Card.Title>
                            <Card.Description>
                                Generate unique IDs that are stable across server and client
                            </Card.Description>
                        </Card.Header>
                        <Card.Content>
                            <UseIdExample />
                        </Card.Content>
                    </Card>

                    <Card variant="elevated">
                        <Card.Header>
                            <Card.Title>Server Components & Actions</Card.Title>
                            <Card.Description>
                                The future of React - zero-bundle components and direct mutations
                            </Card.Description>
                        </Card.Header>
                        <Card.Content>
                            <ServerComponentsInfo />
                        </Card.Content>
                    </Card>
                </div>
            </div>
        </div>
    );
}
