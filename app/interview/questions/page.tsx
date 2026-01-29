/**
 * Interview Prep - Questions Page
 * Renders the questions content as a proper page
 */

import Link from 'next/link';

export default function QuestionsPage() {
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
                    <h1 className="text-4xl font-bold text-white mb-2">Senior React Interview Questions & Answers</h1>
                    <p className="text-xl text-gray-400 mb-8">Comprehensive guide for Infosys senior React developer interview - 50+ questions with detailed answers</p>

                    <hr className="border-white/10 my-8" />

                    {/* Core React Concepts */}
                    <section>
                        <h2 className="text-2xl font-bold text-blue-400">🎯 Core React Concepts</h2>

                        <div className="bg-white/5 rounded-lg p-6 my-6">
                            <h3 className="text-xl font-semibold text-white mt-0">Q1: What is the Virtual DOM and how does React use it?</h3>
                            <p className="text-gray-300">The Virtual DOM is a lightweight JavaScript representation of the actual DOM. React uses it for:</p>
                            <ol className="text-gray-300">
                                <li><strong>Reconciliation</strong>: When state changes, React creates a new virtual DOM tree</li>
                                <li><strong>Diffing</strong>: Compares new virtual DOM with previous version</li>
                                <li><strong>Batch Updates</strong>: Only updates the actual DOM elements that changed</li>
                            </ol>
                            <p className="text-yellow-400 text-sm mt-4">💡 Key Point: React 18 introduced automatic batching for all updates, not just event handlers.</p>
                        </div>

                        <div className="bg-white/5 rounded-lg p-6 my-6">
                            <h3 className="text-xl font-semibold text-white mt-0">Q2: Explain the React Fiber Architecture</h3>
                            <p className="text-gray-300">Fiber is React&apos;s reconciliation engine (React 16+). It enables:</p>
                            <ol className="text-gray-300">
                                <li><strong>Incremental Rendering</strong>: Break rendering work into chunks</li>
                                <li><strong>Priority-based Updates</strong>: Urgent updates (user input) get priority</li>
                                <li><strong>Concurrent Mode</strong>: Prepare multiple versions of UI simultaneously</li>
                            </ol>
                        </div>

                        <div className="bg-white/5 rounded-lg p-6 my-6">
                            <h3 className="text-xl font-semibold text-white mt-0">Q3: Controlled vs Uncontrolled components?</h3>
                            <div className="overflow-x-auto">
                                <table className="min-w-full text-gray-300">
                                    <thead>
                                        <tr className="border-b border-white/10">
                                            <th className="text-left py-2 px-4">Controlled</th>
                                            <th className="text-left py-2 px-4">Uncontrolled</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr className="border-b border-white/10">
                                            <td className="py-2 px-4">State managed by React</td>
                                            <td className="py-2 px-4">State managed by DOM</td>
                                        </tr>
                                        <tr className="border-b border-white/10">
                                            <td className="py-2 px-4">Value set via props</td>
                                            <td className="py-2 px-4">Value accessed via refs</td>
                                        </tr>
                                        <tr>
                                            <td className="py-2 px-4">Immediate access to value</td>
                                            <td className="py-2 px-4">Access value on demand</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </section>

                    <hr className="border-white/10 my-8" />

                    {/* React Hooks */}
                    <section>
                        <h2 className="text-2xl font-bold text-blue-400">🪝 React Hooks (Critical Section)</h2>

                        <div className="bg-white/5 rounded-lg p-6 my-6">
                            <h3 className="text-xl font-semibold text-white mt-0">Q4: Explain the Rules of Hooks</h3>
                            <ol className="text-gray-300">
                                <li><strong>Only call at top level</strong> - Not inside loops, conditions, or nested functions</li>
                                <li><strong>Only call from React functions</strong> - Components or custom hooks</li>
                            </ol>
                            <pre className="bg-black/50 p-4 rounded text-sm overflow-x-auto">
                                <code className="text-green-400">{`// ❌ Wrong - conditional hook call
if (isLoggedIn) {
  useEffect(() => { ... });
}

// ✅ Correct - condition inside hook
useEffect(() => {
  if (isLoggedIn) { ... }
}, [isLoggedIn]);`}</code>
                            </pre>
                        </div>

                        <div className="bg-white/5 rounded-lg p-6 my-6">
                            <h3 className="text-xl font-semibold text-white mt-0">Q5: useEffect vs useLayoutEffect?</h3>
                            <div className="overflow-x-auto">
                                <table className="min-w-full text-gray-300">
                                    <thead>
                                        <tr className="border-b border-white/10">
                                            <th className="text-left py-2 px-4">useEffect</th>
                                            <th className="text-left py-2 px-4">useLayoutEffect</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr className="border-b border-white/10">
                                            <td className="py-2 px-4">Runs asynchronously after paint</td>
                                            <td className="py-2 px-4">Runs synchronously before paint</td>
                                        </tr>
                                        <tr className="border-b border-white/10">
                                            <td className="py-2 px-4">Non-blocking</td>
                                            <td className="py-2 px-4">Can block visual updates</td>
                                        </tr>
                                        <tr>
                                            <td className="py-2 px-4">Data fetching, subscriptions</td>
                                            <td className="py-2 px-4">DOM measurements, animations</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>

                        <div className="bg-white/5 rounded-lg p-6 my-6">
                            <h3 className="text-xl font-semibold text-white mt-0">Q6: useCallback vs useMemo?</h3>
                            <pre className="bg-black/50 p-4 rounded text-sm overflow-x-auto">
                                <code className="text-green-400">{`// useMemo - memoizes computed VALUE
const expensiveValue = useMemo(() => {
  return computeExpensiveValue(a, b);
}, [a, b]);

// useCallback - memoizes FUNCTION reference
const memoizedCallback = useCallback(() => {
  doSomething(a, b);
}, [a, b]);

// useCallback(fn, deps) === useMemo(() => fn, deps)`}</code>
                            </pre>
                            <p className="text-gray-300 mt-4"><strong>When to use:</strong></p>
                            <ul className="text-gray-300">
                                <li><code>useMemo</code>: Expensive calculations, reference equality for objects</li>
                                <li><code>useCallback</code>: Prevent child re-renders when passing callbacks</li>
                            </ul>
                        </div>
                    </section>

                    <hr className="border-white/10 my-8" />

                    {/* Performance */}
                    <section>
                        <h2 className="text-2xl font-bold text-blue-400">⚡ Performance Optimization</h2>

                        <div className="bg-white/5 rounded-lg p-6 my-6">
                            <h3 className="text-xl font-semibold text-white mt-0">Q7: How to prevent unnecessary re-renders?</h3>
                            <ol className="text-gray-300">
                                <li><strong>React.memo</strong> - Memoize functional components</li>
                                <li><strong>useMemo/useCallback</strong> - Memoize values and callbacks</li>
                                <li><strong>State Colocation</strong> - Keep state close to where it&apos;s used</li>
                                <li><strong>Virtualization</strong> - For large lists (react-window)</li>
                                <li><strong>Code Splitting</strong> - lazy() and Suspense</li>
                            </ol>
                        </div>

                        <div className="bg-white/5 rounded-lg p-6 my-6">
                            <h3 className="text-xl font-semibold text-white mt-0">Q8: What causes a component to re-render?</h3>
                            <ol className="text-gray-300">
                                <li><strong>State change</strong> - setState or useState setter called</li>
                                <li><strong>Props change</strong> - Parent passes different props</li>
                                <li><strong>Context change</strong> - Consumed context value changes</li>
                                <li><strong>Parent re-render</strong> - Unless child is React.memo&apos;d</li>
                                <li><strong>Force update</strong> - forceUpdate() or key change</li>
                            </ol>
                        </div>
                    </section>

                    <hr className="border-white/10 my-8" />

                    {/* Design Patterns */}
                    <section>
                        <h2 className="text-2xl font-bold text-blue-400">🏗️ Design Patterns</h2>

                        <div className="bg-white/5 rounded-lg p-6 my-6">
                            <h3 className="text-xl font-semibold text-white mt-0">Q9: Higher-Order Component (HOC) Pattern</h3>
                            <pre className="bg-black/50 p-4 rounded text-sm overflow-x-auto">
                                <code className="text-green-400">{`function withAuth(WrappedComponent) {
  return function AuthenticatedComponent(props) {
    const { isAuthenticated } = useAuth();
    
    if (!isAuthenticated) {
      return <Navigate to="/login" />;
    }
    
    return <WrappedComponent {...props} />;
  };
}

// Usage
const ProtectedDashboard = withAuth(Dashboard);`}</code>
                            </pre>
                            <p className="text-yellow-400 text-sm mt-4">💡 Note: HOCs are less common now - prefer hooks for most use cases.</p>
                        </div>

                        <div className="bg-white/5 rounded-lg p-6 my-6">
                            <h3 className="text-xl font-semibold text-white mt-0">Q10: Compound Component Pattern</h3>
                            <pre className="bg-black/50 p-4 rounded text-sm overflow-x-auto">
                                <code className="text-green-400">{`<Tabs defaultTab="one">
  <Tabs.List>
    <Tabs.Tab value="one">Tab 1</Tabs.Tab>
    <Tabs.Tab value="two">Tab 2</Tabs.Tab>
  </Tabs.List>
  <Tabs.Panel value="one">Content 1</Tabs.Panel>
  <Tabs.Panel value="two">Content 2</Tabs.Panel>
</Tabs>`}</code>
                            </pre>
                            <p className="text-gray-300 mt-4">Parent manages state, children render - self-documenting API!</p>
                        </div>
                    </section>

                    <hr className="border-white/10 my-8" />

                    {/* React 19 */}
                    <section>
                        <h2 className="text-2xl font-bold text-blue-400">🆕 React 19 Features</h2>

                        <div className="bg-white/5 rounded-lg p-6 my-6">
                            <h3 className="text-xl font-semibold text-white mt-0">Q11: What&apos;s new in React 19?</h3>
                            <ul className="text-gray-300">
                                <li><strong>use() hook</strong> - Read resources in render</li>
                                <li><strong>Server Components</strong> - Components that run only on server</li>
                                <li><strong>Actions</strong> - Async transitions with form actions</li>
                                <li><strong>Document Metadata</strong> - Native title, meta in components</li>
                                <li><strong>Ref as prop</strong> - No more forwardRef needed</li>
                            </ul>
                        </div>

                        <div className="bg-white/5 rounded-lg p-6 my-6">
                            <h3 className="text-xl font-semibold text-white mt-0">Q12: Server Components vs Client Components?</h3>
                            <div className="overflow-x-auto">
                                <table className="min-w-full text-gray-300">
                                    <thead>
                                        <tr className="border-b border-white/10">
                                            <th className="text-left py-2 px-4">Server Components</th>
                                            <th className="text-left py-2 px-4">Client Components</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr className="border-b border-white/10">
                                            <td className="py-2 px-4">Run on server only</td>
                                            <td className="py-2 px-4">Run on client (& server for SSR)</td>
                                        </tr>
                                        <tr className="border-b border-white/10">
                                            <td className="py-2 px-4">Zero bundle size</td>
                                            <td className="py-2 px-4">Included in JS bundle</td>
                                        </tr>
                                        <tr className="border-b border-white/10">
                                            <td className="py-2 px-4">Direct database access</td>
                                            <td className="py-2 px-4">No direct server access</td>
                                        </tr>
                                        <tr>
                                            <td className="py-2 px-4">No useState/useEffect</td>
                                            <td className="py-2 px-4">Full interactivity</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </section>

                    <hr className="border-white/10 my-8" />

                    {/* Quick Tips */}
                    <section>
                        <h2 className="text-2xl font-bold text-blue-400">💡 Quick Interview Answers</h2>

                        <div className="grid gap-4 my-6">
                            <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-4">
                                <p className="text-yellow-200"><strong>Q: Why not use array index as key?</strong></p>
                                <p className="text-gray-300">Breaks reconciliation on reorder; React may reuse wrong component instances.</p>
                            </div>
                            <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-4">
                                <p className="text-yellow-200"><strong>Q: When does component re-render?</strong></p>
                                <p className="text-gray-300">State change, props change, context change, parent re-render (unless memo&apos;d).</p>
                            </div>
                            <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-4">
                                <p className="text-yellow-200"><strong>Q: What&apos;s a pure component?</strong></p>
                                <p className="text-gray-300">Same props + same state = same output. No side effects during render.</p>
                            </div>
                        </div>
                    </section>

                    <hr className="border-white/10 my-8" />

                    <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-6 text-center">
                        <p className="text-2xl mb-2">💪 You&apos;ve got this!</p>
                        <p className="text-gray-300">With 5 years of experience, you know these concepts. The interview is just about communicating them clearly.</p>
                    </div>
                </article>

                <div className="mt-12 flex justify-center gap-4">
                    <Link
                        href="/interview/cheatsheet"
                        className="px-6 py-3 bg-blue-500/20 hover:bg-blue-500/30 text-blue-400 rounded-lg transition-colors"
                    >
                        📝 Quick Cheatsheet
                    </Link>
                    <Link
                        href="/interview/concepts"
                        className="px-6 py-3 bg-purple-500/20 hover:bg-purple-500/30 text-purple-400 rounded-lg transition-colors"
                    >
                        📚 Concepts Deep Dive
                    </Link>
                </div>
            </main>
        </div>
    );
}
