/**
 * Performance Optimization Concept Page
 * 
 * Interactive examples demonstrating React performance patterns
 */

'use client';

import { useState, useCallback, useMemo, memo } from 'react';
import { Button } from '@/components/ui/atoms';
import { Card } from '@/components/ui/molecules';

// ============================================
// React.memo Example
// ============================================

// Without memo - re-renders every time parent re-renders
function ExpensiveChild({ name }: { name: string }) {
    console.log(`Rendering ExpensiveChild: ${name}`);

    // Simulate expensive render
    const start = performance.now();
    while (performance.now() - start < 1) { } // 1ms delay

    return (
        <div className="p-3 bg-red-50 border border-red-200 rounded">
            <span className="text-red-700">Without memo: {name}</span>
            <span className="text-xs text-red-500 ml-2">(Check console)</span>
        </div>
    );
}

// With memo - only re-renders when props change
const MemoizedChild = memo(function MemoizedChild({ name }: { name: string }) {
    console.log(`Rendering MemoizedChild: ${name}`);

    // Simulate expensive render
    const start = performance.now();
    while (performance.now() - start < 1) { } // 1ms delay

    return (
        <div className="p-3 bg-green-50 border border-green-200 rounded">
            <span className="text-green-700">With memo: {name}</span>
            <span className="text-xs text-green-500 ml-2">(Check console)</span>
        </div>
    );
});

function ReactMemoExample() {
    const [count, setCount] = useState(0);
    const [name] = useState('Alice');

    return (
        <div className="space-y-4">
            <div className="flex items-center gap-4">
                <span>Parent count: {count}</span>
                <Button onClick={() => setCount(c => c + 1)} size="sm">
                    Update Parent
                </Button>
            </div>

            <div className="grid grid-cols-2 gap-4">
                <ExpensiveChild name={name} />
                <MemoizedChild name={name} />
            </div>

            <div className="p-4 bg-gray-50 rounded-lg">
                <h4 className="font-medium mb-2">What&apos;s happening:</h4>
                <ul className="text-sm text-gray-600 list-disc pl-5 space-y-1">
                    <li>Click &quot;Update Parent&quot; and check the console</li>
                    <li>Non-memoized component re-renders every time</li>
                    <li>Memoized component only renders once (props unchanged)</li>
                    <li>React.memo does shallow comparison by default</li>
                </ul>
            </div>
        </div>
    );
}

// ============================================
// Callback Memoization Example
// ============================================

interface ItemProps {
    id: number;
    onDelete: (id: number) => void;
}

const ListItem = memo(function ListItem({ id, onDelete }: ItemProps) {
    console.log(`Rendering ListItem ${id}`);
    return (
        <div className="flex items-center justify-between p-2 border rounded">
            <span>Item {id}</span>
            <button
                onClick={() => onDelete(id)}
                className="text-red-500 hover:text-red-700"
            >
                Delete
            </button>
        </div>
    );
});

function CallbackMemoExample() {
    const [items, setItems] = useState([1, 2, 3]);
    const [count, setCount] = useState(0);
    const [useStableCallback, setUseStableCallback] = useState(false);

    // Unstable callback - new function on every render
    const unstableDelete = (id: number) => {
        setItems(items.filter(i => i !== id));
    };

    // Stable callback - same function reference
    const stableDelete = useCallback((id: number) => {
        setItems(prev => prev.filter(i => i !== id));
    }, []);

    const handleDelete = useStableCallback ? stableDelete : unstableDelete;

    return (
        <div className="space-y-4">
            <div className="flex items-center gap-4">
                <span>Other state: {count}</span>
                <Button onClick={() => setCount(c => c + 1)} size="sm">
                    Update Count
                </Button>
                <Button
                    onClick={() => setItems(prev => [...prev, Math.max(...prev, 0) + 1])}
                    size="sm"
                    variant="secondary"
                >
                    Add Item
                </Button>
            </div>

            <label className="flex items-center gap-2">
                <input
                    type="checkbox"
                    checked={useStableCallback}
                    onChange={(e) => setUseStableCallback(e.target.checked)}
                />
                <span>Use useCallback (stable reference)</span>
            </label>

            <div className="space-y-2">
                {items.map(id => (
                    <ListItem key={id} id={id} onDelete={handleDelete} />
                ))}
            </div>

            <div className="p-4 bg-gray-50 rounded-lg">
                <h4 className="font-medium mb-2">Try this:</h4>
                <ol className="text-sm text-gray-600 list-decimal pl-5 space-y-1">
                    <li>Click &quot;Update Count&quot; without checkbox - all items re-render</li>
                    <li>Enable checkbox and click again - no items re-render!</li>
                    <li>useCallback keeps function reference stable</li>
                    <li>Combined with memo, prevents unnecessary re-renders</li>
                </ol>
            </div>
        </div>
    );
}

// ============================================
// useMemo for Expensive Calculations
// ============================================

function UseMemoExample() {
    const [numbers] = useState(() =>
        Array.from({ length: 10000 }, () => Math.random() * 100)
    );
    const [filter, setFilter] = useState(50);
    const [, setTrigger] = useState(0);
    const [enableMemo, setEnableMemo] = useState(true);

    // Expensive calculation
    const calculateStats = (nums: number[], threshold: number) => {
        console.log('Calculating stats...');
        const start = performance.now();

        const filtered = nums.filter(n => n > threshold);
        const sum = filtered.reduce((a, b) => a + b, 0);
        const avg = sum / filtered.length || 0;

        // Simulate more work
        for (let i = 0; i < 1000000; i++) { Math.random(); }

        const duration = performance.now() - start;
        return { count: filtered.length, sum, avg, duration };
    };

    // With memo
    const memoizedStats = useMemo(
        () => calculateStats(numbers, filter),
        [numbers, filter]
    );

    // Without memo (always recalculates)
    const directStats = enableMemo ? memoizedStats : calculateStats(numbers, filter);

    return (
        <div className="space-y-4">
            <div className="flex items-center gap-4">
                <label className="flex items-center gap-2">
                    <span>Filter threshold:</span>
                    <input
                        type="range"
                        min="0"
                        max="100"
                        value={filter}
                        onChange={(e) => setFilter(Number(e.target.value))}
                        className="w-32"
                    />
                    <span className="w-8">{filter}</span>
                </label>
            </div>

            <div className="flex items-center gap-4">
                <Button onClick={() => setTrigger(t => t + 1)} size="sm">
                    Trigger Re-render
                </Button>
                <label className="flex items-center gap-2">
                    <input
                        type="checkbox"
                        checked={enableMemo}
                        onChange={(e) => setEnableMemo(e.target.checked)}
                    />
                    <span>Enable useMemo</span>
                </label>
            </div>

            <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="p-3 bg-blue-50 rounded">
                    <p>Numbers above {filter}: {directStats.count.toLocaleString()}</p>
                    <p>Sum: {directStats.sum.toFixed(0)}</p>
                    <p>Average: {directStats.avg.toFixed(2)}</p>
                    <p className="text-blue-600">Calc time: {directStats.duration.toFixed(2)}ms</p>
                </div>
            </div>

            <div className="p-4 bg-gray-50 rounded-lg">
                <h4 className="font-medium mb-2">Experiment:</h4>
                <ul className="text-sm text-gray-600 list-disc pl-5 space-y-1">
                    <li>With useMemo enabled, &quot;Trigger Re-render&quot; is instant</li>
                    <li>Disable useMemo and try again - notice the delay!</li>
                    <li>Changing the filter always recalculates (deps changed)</li>
                </ul>
            </div>
        </div>
    );
}

// ============================================
// Main Page
// ============================================

export default function PerformancePage() {
    return (
        <div className="min-h-screen bg-gray-100 py-12 px-4">
            <div className="max-w-4xl mx-auto">
                <header className="mb-12 text-center">
                    <h1 className="text-4xl font-bold text-gray-900 mb-4">
                        Performance Optimization
                    </h1>
                    <p className="text-xl text-gray-600">
                        Master React performance patterns with interactive examples
                    </p>
                </header>

                <div className="space-y-8">
                    <Card variant="elevated">
                        <Card.Header>
                            <Card.Title>React.memo</Card.Title>
                            <Card.Description>
                                Prevent re-renders when props haven&apos;t changed
                            </Card.Description>
                        </Card.Header>
                        <Card.Content>
                            <ReactMemoExample />
                        </Card.Content>
                    </Card>

                    <Card variant="elevated">
                        <Card.Header>
                            <Card.Title>useCallback for Event Handlers</Card.Title>
                            <Card.Description>
                                Stabilize function references to work with React.memo
                            </Card.Description>
                        </Card.Header>
                        <Card.Content>
                            <CallbackMemoExample />
                        </Card.Content>
                    </Card>

                    <Card variant="elevated">
                        <Card.Header>
                            <Card.Title>useMemo for Expensive Calculations</Card.Title>
                            <Card.Description>
                                Cache computation results to avoid redundant work
                            </Card.Description>
                        </Card.Header>
                        <Card.Content>
                            <UseMemoExample />
                        </Card.Content>
                    </Card>
                </div>
            </div>
        </div>
    );
}
