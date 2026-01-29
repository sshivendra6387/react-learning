/**
 * React Learning Tree Data Structure
 * 
 * Binary tree-like structure for navigating React concepts
 * Each node has: id, label, children (left/right), and optional content/link
 */

export interface TreeNode {
    id: string;
    label: string;
    description?: string;
    // For leaf nodes - the content to show when clicked
    content?: {
        title: string;
        explanation: string;
        codeExample?: string;
        keyPoints: string[];
        interviewTip?: string;
    };
    // For navigation to existing pages
    href?: string;
    // Child nodes (binary tree structure)
    left?: TreeNode;
    right?: TreeNode;
}

export const reactLearningTree: TreeNode = {
    id: 'root',
    label: 'React',
    description: 'Master React from fundamentals to advanced',
    left: {
        id: 'fundamentals',
        label: 'Fundamentals',
        description: 'Core React concepts',
        left: {
            id: 'components',
            label: 'Components',
            description: 'Building blocks of React',
            left: {
                id: 'functional',
                label: 'Functional',
                content: {
                    title: 'Functional Components',
                    explanation: 'Functional components are JavaScript functions that return JSX. They are the modern way to write React components and can use hooks for state and lifecycle features.',
                    codeExample: `function Greeting({ name }) {
  return <h1>Hello, {name}!</h1>;
}

// With TypeScript
interface Props {
  name: string;
  age?: number;
}

const Greeting: React.FC<Props> = ({ name, age }) => {
  return (
    <div>
      <h1>Hello, {name}!</h1>
      {age && <p>Age: {age}</p>}
    </div>
  );
};`,
                    keyPoints: [
                        'Simpler syntax than class components',
                        'Can use hooks (useState, useEffect, etc.)',
                        'No "this" keyword needed',
                        'Easier to test and reason about',
                        'Better performance (slightly)',
                    ],
                    interviewTip: 'Know the difference between function declaration and arrow function components, and when to use React.FC vs explicit typing.',
                },
            },
            right: {
                id: 'class',
                label: 'Class',
                content: {
                    title: 'Class Components',
                    explanation: 'Class components are ES6 classes that extend React.Component. They were the primary way to create stateful components before hooks.',
                    codeExample: `class Counter extends React.Component {
  constructor(props) {
    super(props);
    this.state = { count: 0 };
  }

  componentDidMount() {
    console.log('Mounted');
  }

  render() {
    return (
      <button onClick={() => 
        this.setState({ count: this.state.count + 1 })
      }>
        Count: {this.state.count}
      </button>
    );
  }
}`,
                    keyPoints: [
                        'Use lifecycle methods (componentDidMount, etc.)',
                        'State managed via this.state and this.setState',
                        'Required for Error Boundaries (still!)',
                        'More verbose than functional components',
                        '"this" binding can be tricky',
                    ],
                    interviewTip: 'Error Boundaries still require class components. Know when this is necessary.',
                },
            },
        },
        right: {
            id: 'jsx',
            label: 'JSX',
            description: 'JavaScript XML syntax',
            left: {
                id: 'jsx-basics',
                label: 'Syntax',
                content: {
                    title: 'JSX Syntax',
                    explanation: 'JSX is a syntax extension that lets you write HTML-like code in JavaScript. It gets compiled to React.createElement() calls.',
                    codeExample: `// JSX
const element = <h1 className="title">Hello!</h1>;

// Compiles to:
const element = React.createElement(
  'h1',
  { className: 'title' },
  'Hello!'
);

// Expressions in JSX
const name = 'World';
const greeting = <h1>Hello, {name}!</h1>;

// Conditional rendering
const isLoggedIn = true;
return (
  <div>
    {isLoggedIn ? <Dashboard /> : <Login />}
    {isLoggedIn && <LogoutButton />}
  </div>
);`,
                    keyPoints: [
                        'Use className instead of class',
                        'Use camelCase for HTML attributes (onClick, onChange)',
                        'Expressions go in curly braces {}',
                        'Must have one root element (or use Fragment)',
                        'Self-closing tags must end with />',
                    ],
                    interviewTip: 'Explain that JSX is not HTML - it compiles to JavaScript function calls.',
                },
            },
            right: {
                id: 'jsx-patterns',
                label: 'Patterns',
                content: {
                    title: 'JSX Patterns',
                    explanation: 'Common patterns for working with JSX effectively.',
                    codeExample: `// Rendering lists
const items = ['a', 'b', 'c'];
return (
  <ul>
    {items.map(item => (
      <li key={item}>{item}</li>
    ))}
  </ul>
);

// Fragments
return (
  <>
    <Header />
    <Main />
    <Footer />
  </>
);

// Spread props
const buttonProps = { disabled: true, type: 'submit' };
return <button {...buttonProps}>Submit</button>;`,
                    keyPoints: [
                        'Always use unique keys for list items',
                        'Use Fragments to avoid extra DOM nodes',
                        'Spread operator for passing props',
                        'Short-circuit evaluation for conditional rendering',
                    ],
                    interviewTip: 'Be ready to explain why keys are important and what makes a good key.',
                },
            },
        },
    },
    right: {
        id: 'advanced',
        label: 'Advanced',
        description: 'Advanced React patterns and optimization',
        left: {
            id: 'hooks',
            label: 'Hooks',
            description: 'React Hooks system',
            href: '/concepts/hooks',
            left: {
                id: 'state-hooks',
                label: 'State',
                description: 'State management hooks',
                left: {
                    id: 'useState',
                    label: 'useState',
                    content: {
                        title: 'useState Hook',
                        explanation: 'useState is the most basic hook for adding state to functional components. It returns a stateful value and a function to update it.',
                        codeExample: `// Basic usage
const [count, setCount] = useState(0);

// With objects
const [user, setUser] = useState({ name: '', age: 0 });
// Update: must spread previous state!
setUser(prev => ({ ...prev, name: 'John' }));

// Lazy initialization (expensive computation)
const [data, setData] = useState(() => {
  return expensiveComputation();
});

// Functional updates
setCount(prev => prev + 1);`,
                        keyPoints: [
                            'Returns [value, setter] tuple',
                            'Setter can take value or function',
                            'State updates are async and batched',
                            'Lazy init for expensive computations',
                            'Object state requires spreading',
                        ],
                        interviewTip: 'Explain why functional updates are important when state depends on previous state.',
                    },
                },
                right: {
                    id: 'useReducer',
                    label: 'useReducer',
                    content: {
                        title: 'useReducer Hook',
                        explanation: 'useReducer is an alternative to useState for complex state logic. It follows the Redux pattern with actions and a reducer function.',
                        codeExample: `const initialState = { count: 0 };

function reducer(state, action) {
  switch (action.type) {
    case 'increment':
      return { count: state.count + 1 };
    case 'decrement':
      return { count: state.count - 1 };
    case 'reset':
      return initialState;
    default:
      throw new Error();
  }
}

function Counter() {
  const [state, dispatch] = useReducer(reducer, initialState);
  
  return (
    <>
      Count: {state.count}
      <button onClick={() => dispatch({ type: 'increment' })}>+</button>
      <button onClick={() => dispatch({ type: 'decrement' })}>-</button>
    </>
  );
}`,
                        keyPoints: [
                            'Better for complex state logic',
                            'State transitions are explicit via actions',
                            'Reducer is a pure function',
                            'Can be extracted and tested separately',
                            'Dispatch is stable (never changes)',
                        ],
                        interviewTip: 'Know when to use useReducer vs useState - typically when state logic is complex or involves multiple sub-values.',
                    },
                },
            },
            right: {
                id: 'effect-hooks',
                label: 'Effects',
                description: 'Side effects and lifecycle',
                left: {
                    id: 'useEffect',
                    label: 'useEffect',
                    content: {
                        title: 'useEffect Hook',
                        explanation: 'useEffect lets you perform side effects in functional components. It runs after render and can optionally clean up.',
                        codeExample: `// Basic effect
useEffect(() => {
  document.title = \`Count: \${count}\`;
}, [count]); // Runs when count changes

// Effect with cleanup
useEffect(() => {
  const subscription = api.subscribe(id);
  
  return () => {
    subscription.unsubscribe(); // Cleanup
  };
}, [id]);

// Run once on mount
useEffect(() => {
  fetchData();
}, []); // Empty deps = mount only

// Run every render (rare)
useEffect(() => {
  // Runs after every render
});`,
                        keyPoints: [
                            'Runs after DOM paint (async)',
                            'Cleanup runs before next effect or unmount',
                            'Empty deps [] = runs once',
                            'No deps = runs every render',
                            'Must include all used variables in deps',
                        ],
                        interviewTip: 'Be ready to explain the dependency array and what happens with missing dependencies.',
                    },
                },
                right: {
                    id: 'useLayoutEffect',
                    label: 'useLayoutEffect',
                    content: {
                        title: 'useLayoutEffect Hook',
                        explanation: 'useLayoutEffect fires synchronously after DOM mutations but before the browser paints. Use it for DOM measurements.',
                        codeExample: `// Measure DOM element
function Tooltip({ targetRef }) {
  const [position, setPosition] = useState({ x: 0, y: 0 });

  useLayoutEffect(() => {
    // Runs BEFORE paint - no flicker
    const rect = targetRef.current.getBoundingClientRect();
    setPosition({ x: rect.left, y: rect.bottom });
  }, [targetRef]);

  return (
    <div style={{ 
      position: 'absolute', 
      left: position.x, 
      top: position.y 
    }}>
      Tooltip content
    </div>
  );
}`,
                        keyPoints: [
                            'Fires synchronously after DOM mutations',
                            'Blocks visual updates (can hurt performance)',
                            'Use for DOM measurements that affect layout',
                            'useEffect is usually the right choice',
                            'Same signature as useEffect',
                        ],
                        interviewTip: 'Use useLayoutEffect when you need to measure DOM and update immediately to prevent flicker.',
                    },
                },
            },
        },
        right: {
            id: 'performance',
            label: 'Performance',
            description: 'Optimization techniques',
            href: '/concepts/performance',
            left: {
                id: 'memoization',
                label: 'Memoization',
                description: 'Caching for performance',
                left: {
                    id: 'useMemo',
                    label: 'useMemo',
                    content: {
                        title: 'useMemo Hook',
                        explanation: 'useMemo memoizes expensive computations, only recalculating when dependencies change.',
                        codeExample: `// Expensive computation
const sortedList = useMemo(() => {
  console.log('Sorting...');
  return [...items].sort((a, b) => a.name.localeCompare(b.name));
}, [items]);

// Stable object reference
const config = useMemo(() => ({
  theme: 'dark',
  language: 'en'
}), []); // Never changes

// Derived data
const total = useMemo(() => {
  return cart.reduce((sum, item) => sum + item.price, 0);
}, [cart]);`,
                        keyPoints: [
                            'Caches computed values',
                            'Only recalculates when deps change',
                            'Use for expensive calculations',
                            'Use for stable object references',
                            'Don\'t overuse - has overhead',
                        ],
                        interviewTip: 'Explain when NOT to use useMemo - simple operations don\'t need memoization.',
                    },
                },
                right: {
                    id: 'useCallback',
                    label: 'useCallback',
                    content: {
                        title: 'useCallback Hook',
                        explanation: 'useCallback memoizes function references, preventing unnecessary re-renders of child components.',
                        codeExample: `// Stable callback
const handleClick = useCallback(() => {
  console.log('Clicked:', id);
}, [id]);

// With React.memo child
const Parent = () => {
  const [count, setCount] = useState(0);
  
  // Without useCallback: new function every render
  // Child would re-render even though callback logic is same
  const handleSave = useCallback((data) => {
    saveData(data);
  }, []);
  
  return (
    <>
      <span>{count}</span>
      <MemoizedChild onSave={handleSave} />
    </>
  );
};`,
                        keyPoints: [
                            'Memoizes function reference',
                            'Pairs with React.memo',
                            'Prevents child re-renders',
                            'Same as useMemo(() => fn, deps)',
                            'Don\'t wrap all callbacks',
                        ],
                        interviewTip: 'useCallback alone does nothing - it\'s useful when combined with React.memo or as useEffect dependency.',
                    },
                },
            },
            right: {
                id: 'react-memo',
                label: 'React.memo',
                content: {
                    title: 'React.memo',
                    explanation: 'React.memo is a higher-order component that memoizes component output, skipping re-renders when props haven\'t changed.',
                    codeExample: `// Basic usage
const ExpensiveComponent = React.memo(function Expensive({ data }) {
  // Only re-renders when data changes
  return <div>{/* expensive render */}</div>;
});

// Custom comparison
const ListItem = React.memo(
  function ListItem({ item, onClick }) {
    return <div onClick={() => onClick(item.id)}>{item.name}</div>;
  },
  (prevProps, nextProps) => {
    // Return true if props are EQUAL (skip re-render)
    return prevProps.item.id === nextProps.item.id;
  }
);

// Common mistake - inline objects
// ❌ Bad: new object every render
<MemoizedChild style={{ color: 'red' }} />

// ✅ Good: stable reference
const style = useMemo(() => ({ color: 'red' }), []);
<MemoizedChild style={style} />`,
                    keyPoints: [
                        'Shallow comparison by default',
                        'Custom comparator for complex props',
                        'Stable props required to work',
                        'Not for all components',
                        'Profile before optimizing',
                    ],
                    interviewTip: 'React.memo is not free - it has comparison overhead. Only use for components that actually re-render unnecessarily.',
                },
            },
        },
    },
};

// Utility function to find a node by ID
export function findNodeById(tree: TreeNode, id: string): TreeNode | null {
    if (tree.id === id) return tree;

    if (tree.left) {
        const found = findNodeById(tree.left, id);
        if (found) return found;
    }

    if (tree.right) {
        const found = findNodeById(tree.right, id);
        if (found) return found;
    }

    return null;
}

// Get all nodes as a flat array
export function getAllNodes(tree: TreeNode): TreeNode[] {
    const nodes: TreeNode[] = [tree];

    if (tree.left) nodes.push(...getAllNodes(tree.left));
    if (tree.right) nodes.push(...getAllNodes(tree.right));

    return nodes;
}

// Get depth of the tree
export function getTreeDepth(tree: TreeNode): number {
    if (!tree.left && !tree.right) return 1;

    const leftDepth = tree.left ? getTreeDepth(tree.left) : 0;
    const rightDepth = tree.right ? getTreeDepth(tree.right) : 0;

    return Math.max(leftDepth, rightDepth) + 1;
}
