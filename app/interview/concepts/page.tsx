/**
 * Interview Prep - Concepts Deep Dive Page
 */

import Link from 'next/link';

export default function ConceptsPage() {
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
                    <h1 className="text-4xl font-bold text-white mb-2">React Core Concepts - Deep Dive</h1>
                    <p className="text-xl text-gray-400 mb-8">Master these concepts for senior-level React interviews</p>

                    <hr className="border-white/10 my-8" />

                    {/* Component Lifecycle */}
                    <section>
                        <h2 className="text-2xl font-bold text-blue-400">1. Component Lifecycle & Hooks</h2>

                        <div className="bg-white/5 rounded-lg p-6 my-6">
                            <h3 className="text-xl font-semibold text-white mt-0">Understanding React&apos;s Execution Model</h3>
                            <p className="text-gray-300">React components are <strong>pure functions of props and state</strong>. When either changes, React:</p>
                            <ol className="text-gray-300">
                                <li>Calls your component function (render phase)</li>
                                <li>Compares the returned elements with previous output</li>
                                <li>Commits necessary changes to the DOM</li>
                            </ol>
                        </div>

                        <div className="bg-white/5 rounded-lg p-6 my-6">
                            <h3 className="text-xl font-semibold text-white mt-0">Hook Dependencies - The Mental Model</h3>
                            <pre className="bg-black/50 p-4 rounded text-sm overflow-x-auto">
                                <code className="text-green-400">{`// deps = [] means: "run once on mount, cleanup on unmount"
useEffect(() => {
  const id = setInterval(tick, 1000);
  return () => clearInterval(id);
}, []);

// deps = [value] means: "run when value changes"
useEffect(() => {
  fetchData(userId);
}, [userId]);

// No deps means: "run after every render" (rarely needed!)
useEffect(() => {
  document.title = \`Count: \${count}\`;
});`}</code>
                            </pre>
                        </div>
                    </section>

                    <hr className="border-white/10 my-8" />

                    {/* State Management */}
                    <section>
                        <h2 className="text-2xl font-bold text-blue-400">2. State Management Strategies</h2>

                        <div className="grid gap-4 my-6">
                            <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-4">
                                <h4 className="text-blue-300 font-semibold">Local State (useState/useReducer)</h4>
                                <p className="text-gray-300 text-sm">Use for state that only one component needs</p>
                            </div>
                            <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-4">
                                <h4 className="text-green-300 font-semibold">Lifted State</h4>
                                <p className="text-gray-300 text-sm">When siblings need same state, lift to common parent</p>
                            </div>
                            <div className="bg-purple-500/10 border border-purple-500/30 rounded-lg p-4">
                                <h4 className="text-purple-300 font-semibold">Context API</h4>
                                <p className="text-gray-300 text-sm">For widely-shared, infrequently-updated state (theme, auth)</p>
                            </div>
                            <div className="bg-orange-500/10 border border-orange-500/30 rounded-lg p-4">
                                <h4 className="text-orange-300 font-semibold">External State (Redux/Zustand)</h4>
                                <p className="text-gray-300 text-sm">When Context isn&apos;t enough for complex state</p>
                            </div>
                        </div>
                    </section>

                    <hr className="border-white/10 my-8" />

                    {/* Performance */}
                    <section>
                        <h2 className="text-2xl font-bold text-blue-400">3. Performance Optimization</h2>

                        <div className="bg-white/5 rounded-lg p-6 my-6">
                            <h3 className="text-xl font-semibold text-white mt-0">React.memo - When to Use</h3>
                            <pre className="bg-black/50 p-4 rounded text-sm overflow-x-auto">
                                <code className="text-green-400">{`// Memoize component
const ProductCard = memo(function ProductCard({ product }) {
  return <div>{product.name}</div>;
});

// But! Callbacks might break memoization
// Parent needs stable callback:
const handleAddToCart = useCallback((id) => {
  addToCart(id);
}, [addToCart]);`}</code>
                            </pre>
                        </div>

                        <div className="bg-white/5 rounded-lg p-6 my-6">
                            <h3 className="text-xl font-semibold text-white mt-0">useMemo vs useCallback</h3>
                            <ul className="text-gray-300">
                                <li><strong>useMemo</strong>: Memoize computed VALUE - for expensive calculations</li>
                                <li><strong>useCallback</strong>: Memoize FUNCTION - when passing to memo&apos;d child or in useEffect deps</li>
                            </ul>
                            <p className="text-yellow-400 text-sm mt-4">💡 Rule: Don&apos;t optimize prematurely. Profile first!</p>
                        </div>
                    </section>

                    <hr className="border-white/10 my-8" />

                    {/* Advanced Patterns */}
                    <section>
                        <h2 className="text-2xl font-bold text-blue-400">4. Advanced Patterns</h2>

                        <div className="bg-white/5 rounded-lg p-6 my-6">
                            <h3 className="text-xl font-semibold text-white mt-0">Custom Hooks - Extracting Logic</h3>
                            <pre className="bg-black/50 p-4 rounded text-sm overflow-x-auto">
                                <code className="text-green-400">{`function useAsync(asyncFn, deps) {
  const [state, setState] = useState({
    data: null,
    error: null,
    isLoading: true,
  });

  useEffect(() => {
    let cancelled = false;
    
    asyncFn()
      .then(data => {
        if (!cancelled) setState({ data, error: null, isLoading: false });
      })
      .catch(error => {
        if (!cancelled) setState({ data: null, error, isLoading: false });
      });

    return () => { cancelled = true; };
  }, deps);

  return state;
}`}</code>
                            </pre>
                        </div>

                        <div className="bg-white/5 rounded-lg p-6 my-6">
                            <h3 className="text-xl font-semibold text-white mt-0">Compound Components Pattern</h3>
                            <p className="text-gray-300">Parent manages state via Context, children render with access to shared state.</p>
                            <pre className="bg-black/50 p-4 rounded text-sm overflow-x-auto mt-4">
                                <code className="text-green-400">{`<Accordion allowMultiple>
  <Accordion.Item id="1" title="Section 1">
    Content 1
  </Accordion.Item>
  <Accordion.Item id="2" title="Section 2">
    Content 2
  </Accordion.Item>
</Accordion>`}</code>
                            </pre>
                        </div>
                    </section>

                    <hr className="border-white/10 my-8" />

                    {/* React 19 */}
                    <section>
                        <h2 className="text-2xl font-bold text-blue-400">5. React 19 Deep Dive</h2>

                        <div className="bg-white/5 rounded-lg p-6 my-6">
                            <h3 className="text-xl font-semibold text-white mt-0">The use() Hook</h3>
                            <pre className="bg-black/50 p-4 rounded text-sm overflow-x-auto">
                                <code className="text-green-400">{`// Can read promises during render!
function Comments({ commentsPromise }) {
  const comments = use(commentsPromise); // Suspends until resolved
  
  return (
    <ul>
      {comments.map(c => <li key={c.id}>{c.text}</li>)}
    </ul>
  );
}`}</code>
                            </pre>
                        </div>

                        <div className="bg-white/5 rounded-lg p-6 my-6">
                            <h3 className="text-xl font-semibold text-white mt-0">Server Components</h3>
                            <pre className="bg-black/50 p-4 rounded text-sm overflow-x-auto">
                                <code className="text-green-400">{`// Server Component (default in Next.js App Router)
async function ProductPage({ id }) {
  // Direct database query - no API needed!
  const product = await db.products.findUnique({ where: { id } });
  
  return <ProductDetails product={product} />;
}

// Client Component (for interactivity)
'use client';
function AddToCartButton() {
  const [isAdding, setIsAdding] = useState(false);
  return <button>Add to Cart</button>;
}`}</code>
                            </pre>
                        </div>
                    </section>

                    <hr className="border-white/10 my-8" />

                    {/* TypeScript */}
                    <section>
                        <h2 className="text-2xl font-bold text-blue-400">6. TypeScript with React</h2>

                        <div className="bg-white/5 rounded-lg p-6 my-6">
                            <h3 className="text-xl font-semibold text-white mt-0">Component Props</h3>
                            <pre className="bg-black/50 p-4 rounded text-sm overflow-x-auto">
                                <code className="text-green-400">{`// Basic props
interface ButtonProps {
  label: string;
  onClick: () => void;
  disabled?: boolean;
}

// With children
interface CardProps {
  title: string;
  children: React.ReactNode;
}

// Extending HTML elements
interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}`}</code>
                            </pre>
                        </div>
                    </section>

                    <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-6 text-center mt-8">
                        <p className="text-xl mb-2">📚 Continue Learning</p>
                        <p className="text-gray-300">The best way to master these concepts is to build projects that use them!</p>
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
                        href="/interview/cheatsheet"
                        className="px-6 py-3 bg-blue-500/20 hover:bg-blue-500/30 text-blue-400 rounded-lg transition-colors"
                    >
                        📝 Quick Cheatsheet
                    </Link>
                </div>
            </main>
        </div>
    );
}
