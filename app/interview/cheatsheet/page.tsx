/**
 * Interview Prep - Cheatsheet Page
 * Quick reference for interview day
 */

import Link from 'next/link';

export default function CheatsheetPage() {
    return (
        <div className="min-h-screen bg-gray-900">
            {/* Header */}
            <header className="border-b border-white/10 bg-black/20 backdrop-blur-sm sticky top-0 z-40">
                <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
                    <Link href="/interview" className="text-white font-bold hover:text-blue-400 transition-colors">
                        ← Back to Interview Prep
                    </Link>
                </div>
            </header>

            <main className="max-w-4xl mx-auto px-4 py-12">
                <article className="prose prose-invert prose-lg max-w-none">
                    <h1 className="text-4xl font-bold text-white mb-2">React Interview Cheatsheet</h1>
                    <p className="text-xl text-gray-400 mb-8">Quick reference for interview day - All key concepts at a glance</p>

                    <hr className="border-white/10 my-8" />

                    {/* Core Concepts */}
                    <section>
                        <h2 className="text-2xl font-bold text-blue-400">🎯 Core Concepts One-Liners</h2>
                        <div className="overflow-x-auto bg-white/5 rounded-lg p-4 my-6">
                            <table className="min-w-full text-gray-300 text-sm">
                                <thead>
                                    <tr className="border-b border-white/20">
                                        <th className="text-left py-2 px-3 text-white">Concept</th>
                                        <th className="text-left py-2 px-3 text-white">One-Liner</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr className="border-b border-white/10">
                                        <td className="py-2 px-3 font-semibold">Virtual DOM</td>
                                        <td className="py-2 px-3">Lightweight JS representation of DOM; enables efficient updates through diffing</td>
                                    </tr>
                                    <tr className="border-b border-white/10">
                                        <td className="py-2 px-3 font-semibold">Reconciliation</td>
                                        <td className="py-2 px-3">Process of comparing old and new virtual DOM to determine minimal updates</td>
                                    </tr>
                                    <tr className="border-b border-white/10">
                                        <td className="py-2 px-3 font-semibold">Fiber</td>
                                        <td className="py-2 px-3">React&apos;s incremental rendering engine that enables concurrent features</td>
                                    </tr>
                                    <tr className="border-b border-white/10">
                                        <td className="py-2 px-3 font-semibold">JSX</td>
                                        <td className="py-2 px-3">Syntactic sugar for React.createElement() calls</td>
                                    </tr>
                                    <tr className="border-b border-white/10">
                                        <td className="py-2 px-3 font-semibold">Props</td>
                                        <td className="py-2 px-3">Immutable data passed from parent to child</td>
                                    </tr>
                                    <tr className="border-b border-white/10">
                                        <td className="py-2 px-3 font-semibold">State</td>
                                        <td className="py-2 px-3">Mutable data managed within a component</td>
                                    </tr>
                                    <tr>
                                        <td className="py-2 px-3 font-semibold">Keys</td>
                                        <td className="py-2 px-3">Unique identifiers for list items to help React track changes</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </section>

                    <hr className="border-white/10 my-8" />

                    {/* Hooks */}
                    <section>
                        <h2 className="text-2xl font-bold text-blue-400">🪝 Hooks Quick Reference</h2>
                        <pre className="bg-black/50 p-4 rounded text-sm overflow-x-auto my-6">
                            <code className="text-green-400">{`// State
useState(initialValue)              → [state, setState]
useReducer(reducer, initial)        → [state, dispatch]
useContext(Context)                 → contextValue

// Effects
useEffect(() => {}, [deps])         → After paint (async)
useLayoutEffect(() => {}, [deps])   → Before paint (sync)

// Performance
useMemo(() => value, [deps])        → Memoize value
useCallback(() => fn, [deps])       → Memoize function
React.memo(Component)               → Memoize component

// Refs
useRef(initialValue)                → Mutable ref
forwardRef((props, ref) => ...)     → Pass ref to child

// React 18/19
useTransition()                     → Non-urgent updates
useDeferredValue(value)             → Defer updates
useId()                             → Stable unique IDs`}</code>
                        </pre>
                    </section>

                    <hr className="border-white/10 my-8" />

                    {/* Performance */}
                    <section>
                        <h2 className="text-2xl font-bold text-blue-400">⚡ Performance Checklist</h2>
                        <div className="bg-white/5 rounded-lg p-6 my-6">
                            <ul className="text-gray-300 space-y-2">
                                <li className="flex items-start gap-2">
                                    <span className="text-green-400">☐</span>
                                    <span>Use <code>React.memo</code> for pure components with expensive renders</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="text-green-400">☐</span>
                                    <span>Use <code>useMemo</code> for expensive calculations</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="text-green-400">☐</span>
                                    <span>Use <code>useCallback</code> for callbacks passed to memoized children</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="text-green-400">☐</span>
                                    <span>Use virtualization for long lists (react-window)</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="text-green-400">☐</span>
                                    <span>Use code splitting (lazy, Suspense)</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="text-green-400">☐</span>
                                    <span>Keep state close to where it&apos;s used (colocation)</span>
                                </li>
                            </ul>
                        </div>
                    </section>

                    <hr className="border-white/10 my-8" />

                    {/* Patterns */}
                    <section>
                        <h2 className="text-2xl font-bold text-blue-400">🏗️ Patterns Summary</h2>
                        <div className="grid gap-4 my-6">
                            <div className="bg-white/5 rounded-lg p-4">
                                <h4 className="text-white font-semibold">HOC (Higher-Order Component)</h4>
                                <code className="text-green-400 text-sm">const Enhanced = withAuth(Component);</code>
                                <p className="text-gray-400 text-sm mt-1">Function that takes component, returns enhanced component</p>
                            </div>
                            <div className="bg-white/5 rounded-lg p-4">
                                <h4 className="text-white font-semibold">Render Props</h4>
                                <code className="text-green-400 text-sm">{`<DataProvider render={(data) => <Display data={data} />} />`}</code>
                                <p className="text-gray-400 text-sm mt-1">Component that takes function as prop</p>
                            </div>
                            <div className="bg-white/5 rounded-lg p-4">
                                <h4 className="text-white font-semibold">Compound Components</h4>
                                <code className="text-green-400 text-sm">{`<Menu><Menu.Button /><Menu.Items /></Menu>`}</code>
                                <p className="text-gray-400 text-sm mt-1">Parent shares state with children via context</p>
                            </div>
                            <div className="bg-white/5 rounded-lg p-4">
                                <h4 className="text-white font-semibold">Custom Hook</h4>
                                <code className="text-green-400 text-sm">{`function useForm() { return { values, handleChange }; }`}</code>
                                <p className="text-gray-400 text-sm mt-1">Encapsulate reusable logic</p>
                            </div>
                        </div>
                    </section>

                    <hr className="border-white/10 my-8" />

                    {/* State Management */}
                    <section>
                        <h2 className="text-2xl font-bold text-blue-400">📊 State Management Decision</h2>
                        <pre className="bg-black/50 p-4 rounded text-sm overflow-x-auto my-6">
                            <code className="text-gray-300">{`Need state?
├─ Single component → useState/useReducer
├─ Few components (shared) → Lift state up
├─ Many components (read mostly) → Context
├─ Complex updates/debugging → Redux/Zustand
└─ Server data → React Query/TanStack Query`}</code>
                        </pre>
                    </section>

                    <hr className="border-white/10 my-8" />

                    {/* Quick Answers */}
                    <section>
                        <h2 className="text-2xl font-bold text-blue-400">💬 Quick Answers</h2>
                        <div className="space-y-4 my-6">
                            <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-4">
                                <p className="text-yellow-200 font-semibold">Q: Why not use array index as key?</p>
                                <p className="text-gray-300 text-sm">Breaks reconciliation on reorder; React may reuse wrong component instances.</p>
                            </div>
                            <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-4">
                                <p className="text-yellow-200 font-semibold">Q: useEffect vs useLayoutEffect?</p>
                                <p className="text-gray-300 text-sm">useEffect is async after paint; useLayoutEffect is sync before paint (for DOM measurements).</p>
                            </div>
                            <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-4">
                                <p className="text-yellow-200 font-semibold">Q: Context performance issue?</p>
                                <p className="text-gray-300 text-sm">Any context value change re-renders ALL consumers. Split by update frequency.</p>
                            </div>
                        </div>
                    </section>

                    <hr className="border-white/10 my-8" />

                    {/* Interview Tips */}
                    <section>
                        <h2 className="text-2xl font-bold text-blue-400">🎤 Interview Tips</h2>
                        <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-6 my-6">
                            <ol className="text-gray-300 space-y-2">
                                <li><strong>1.</strong> Explain your thought process - Think out loud</li>
                                <li><strong>2.</strong> Ask clarifying questions - Shows problem-solving</li>
                                <li><strong>3.</strong> Start simple, then optimize - Don&apos;t over-engineer</li>
                                <li><strong>4.</strong> Discuss trade-offs - Every solution has pros/cons</li>
                                <li><strong>5.</strong> Be honest about gaps - &quot;I&apos;d approach it by...&quot;</li>
                            </ol>
                        </div>
                    </section>

                    <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-6 text-center mt-8">
                        <p className="text-2xl mb-2">💪 You&apos;ve got this!</p>
                        <p className="text-gray-300">5 years of experience means you know these concepts. Just communicate clearly!</p>
                    </div>
                </article>

                <div className="mt-12 flex justify-center gap-4">
                    <Link
                        href="/interview/questions"
                        className="px-6 py-3 bg-purple-500/20 hover:bg-purple-500/30 text-purple-400 rounded-lg transition-colors"
                    >
                        ❓ Full Questions
                    </Link>
                    <Link
                        href="/interview/concepts"
                        className="px-6 py-3 bg-blue-500/20 hover:bg-blue-500/30 text-blue-400 rounded-lg transition-colors"
                    >
                        📚 Concepts Deep Dive
                    </Link>
                </div>
            </main>
        </div>
    );
}
