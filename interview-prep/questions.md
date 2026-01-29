# Senior React Interview Questions & Answers

> Comprehensive guide for Infosys senior React developer interview - 50+ questions with detailed answers

---

## 🎯 Core React Concepts

### Q1: What is the Virtual DOM and how does React use it?

**Answer:**
The Virtual DOM is a lightweight JavaScript representation of the actual DOM. React uses it for:

1. **Reconciliation**: When state changes, React creates a new virtual DOM tree
2. **Diffing**: Compares new virtual DOM with previous version
3. **Batch Updates**: Only updates the actual DOM elements that changed

```javascript
// This is why direct DOM manipulation is discouraged
// React optimizes through virtual DOM diffing
const [count, setCount] = useState(0);
// React batches multiple setCount calls
```

**Key Point**: React 18 introduced automatic batching for all updates, not just event handlers.

---

### Q2: Explain the React Fiber Architecture

**Answer:**
Fiber is React's reconciliation engine (React 16+). It enables:

1. **Incremental Rendering**: Break rendering work into chunks
2. **Priority-based Updates**: Urgent updates (user input) get priority
3. **Concurrent Mode**: Prepare multiple versions of UI simultaneously

```javascript
// Concurrent features in React 18+
import { startTransition, useTransition } from 'react';

const [isPending, startTransition] = useTransition();

// Low priority update
startTransition(() => {
  setSearchResults(results);
});
```

---

### Q3: What is the difference between Controlled and Uncontrolled components?

**Answer:**

| Controlled | Uncontrolled |
|------------|--------------|
| State managed by React | State managed by DOM |
| Value set via props | Value accessed via refs |
| Immediate access to value | Access value on demand |
| More predictable | Less boilerplate |

```javascript
// Controlled
const [value, setValue] = useState('');
<input value={value} onChange={(e) => setValue(e.target.value)} />

// Uncontrolled
const inputRef = useRef();
<input ref={inputRef} defaultValue="initial" />
// Access: inputRef.current.value
```

---

## 🪝 React Hooks (Critical Section)

### Q4: Explain the Rules of Hooks

**Answer:**
1. **Only call at top level** - Not inside loops, conditions, or nested functions
2. **Only call from React functions** - Components or custom hooks

```javascript
// ❌ Wrong - conditional hook call
if (isLoggedIn) {
  useEffect(() => { ... });
}

// ✅ Correct - condition inside hook
useEffect(() => {
  if (isLoggedIn) { ... }
}, [isLoggedIn]);
```

**Why?** React relies on call order to associate state with components.

---

### Q5: What's the difference between useEffect and useLayoutEffect?

**Answer:**

| useEffect | useLayoutEffect |
|-----------|-----------------|
| Runs asynchronously after paint | Runs synchronously before paint |
| Non-blocking | Can block visual updates |
| Use for: data fetching, subscriptions | Use for: DOM measurements, animations |

```javascript
// useLayoutEffect - prevents flicker
useLayoutEffect(() => {
  // DOM measurement that affects layout
  const height = ref.current.offsetHeight;
  setHeight(height);
}, []);
```

---

### Q6: Explain useCallback vs useMemo

**Answer:**

```javascript
// useMemo - memoizes computed VALUE
const expensiveValue = useMemo(() => {
  return computeExpensiveValue(a, b);
}, [a, b]);

// useCallback - memoizes FUNCTION reference
const memoizedCallback = useCallback(() => {
  doSomething(a, b);
}, [a, b]);

// useCallback(fn, deps) === useMemo(() => fn, deps)
```

**When to use:**
- `useMemo`: Expensive calculations, reference equality for objects
- `useCallback`: Prevent child re-renders when passing callbacks

---

### Q7: Implement a custom useReducer pattern

**Answer:**
```typescript
// Generic async reducer
type AsyncState<T> = {
  data: T | null;
  isLoading: boolean;
  error: string | null;
};

type AsyncAction<T> =
  | { type: 'FETCH_START' }
  | { type: 'FETCH_SUCCESS'; payload: T }
  | { type: 'FETCH_ERROR'; payload: string };

function asyncReducer<T>(state: AsyncState<T>, action: AsyncAction<T>): AsyncState<T> {
  switch (action.type) {
    case 'FETCH_START':
      return { ...state, isLoading: true, error: null };
    case 'FETCH_SUCCESS':
      return { data: action.payload, isLoading: false, error: null };
    case 'FETCH_ERROR':
      return { ...state, isLoading: false, error: action.payload };
    default:
      return state;
  }
}
```

---

## ⚡ Performance Optimization

### Q8: How do you prevent unnecessary re-renders?

**Answer:**

1. **React.memo** - Memoize functional components
```javascript
const MemoizedComponent = React.memo(MyComponent, (prevProps, nextProps) => {
  // Return true if props are equal (skip re-render)
  return prevProps.id === nextProps.id;
});
```

2. **useMemo/useCallback** - Memoize values and callbacks

3. **State Colocation** - Keep state close to where it's used

4. **Virtualization** - For large lists
```javascript
import { FixedSizeList } from 'react-window';
```

5. **Code Splitting**
```javascript
const LazyComponent = lazy(() => import('./HeavyComponent'));
```

---

### Q9: Explain React's reconciliation algorithm

**Answer:**

React uses two key heuristics:

1. **Different types** → Tear down old tree, build new
2. **Same element type** → Update attributes, recurse children

**Keys are critical for lists:**
```javascript
// ❌ Index as key - broken order on reorder
items.map((item, index) => <Item key={index} />)

// ✅ Stable unique key
items.map((item) => <Item key={item.id} />)
```

---

### Q10: What causes a component to re-render?

**Answer:**

1. **State change** - `setState` or `useState` setter called
2. **Props change** - Parent passes different props
3. **Context change** - Consumed context value changes
4. **Parent re-render** - Unless child is React.memo'd
5. **Force update** - `forceUpdate()` (class) or key change

---

## 🏗️ Design Patterns

### Q11: Explain the Higher-Order Component (HOC) pattern

**Answer:**
```javascript
// HOC is a function that takes a component and returns enhanced component
function withAuth(WrappedComponent) {
  return function AuthenticatedComponent(props) {
    const { isAuthenticated } = useAuth();
    
    if (!isAuthenticated) {
      return <Navigate to="/login" />;
    }
    
    return <WrappedComponent {...props} />;
  };
}

// Usage
const ProtectedDashboard = withAuth(Dashboard);
```

**Note**: HOCs are less common now - prefer hooks for most use cases.

---

### Q12: Explain the Render Props pattern

**Answer:**
```javascript
// Component that takes a function as prop/children
function MouseTracker({ render }) {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  
  useEffect(() => {
    const handler = (e) => setPosition({ x: e.clientX, y: e.clientY });
    window.addEventListener('mousemove', handler);
    return () => window.removeEventListener('mousemove', handler);
  }, []);
  
  return render(position);
}

// Usage
<MouseTracker render={({ x, y }) => (
  <div>Mouse at: {x}, {y}</div>
)} />
```

---

### Q13: What is the Compound Component pattern?

**Answer:**
```javascript
// Parent manages state, children render
function Tabs({ children, defaultTab }) {
  const [activeTab, setActiveTab] = useState(defaultTab);
  
  return (
    <TabsContext.Provider value={{ activeTab, setActiveTab }}>
      {children}
    </TabsContext.Provider>
  );
}

Tabs.List = function TabList({ children }) { ... };
Tabs.Tab = function Tab({ value, children }) { ... };
Tabs.Panel = function TabPanel({ value, children }) { ... };

// Usage - self-documenting API
<Tabs defaultTab="one">
  <Tabs.List>
    <Tabs.Tab value="one">Tab 1</Tabs.Tab>
    <Tabs.Tab value="two">Tab 2</Tabs.Tab>
  </Tabs.List>
  <Tabs.Panel value="one">Content 1</Tabs.Panel>
  <Tabs.Panel value="two">Content 2</Tabs.Panel>
</Tabs>
```

---

## 🆕 React 19 Features

### Q14: What's new in React 19?

**Answer:**

1. **use() hook** - Read resources in render
```javascript
function Comments({ commentsPromise }) {
  const comments = use(commentsPromise); // Suspends until resolved
  return comments.map(c => <Comment key={c.id} comment={c} />);
}
```

2. **Server Components** - Components that run only on server

3. **Actions** - Async transitions with form actions
```javascript
function Form() {
  async function submitAction(formData) {
    'use server';
    await saveData(formData);
  }
  
  return <form action={submitAction}>...</form>;
}
```

4. **Document Metadata** - Native `<title>`, `<meta>` in components

5. **Ref as prop** - No more forwardRef needed

---

### Q15: Explain React Server Components (RSC)

**Answer:**

| Server Components | Client Components |
|-------------------|-------------------|
| Run on server only | Run on client (& server for SSR) |
| Zero bundle size | Included in JS bundle |
| Direct database access | No direct server access |
| No useState/useEffect | Full interactivity |
| `'use server'` | `'use client'` |

```javascript
// Server Component (default in Next.js App Router)
async function ProductPage({ id }) {
  const product = await db.products.find(id); // Direct DB access!
  return <ProductDetails product={product} />;
}

// Client Component
'use client';
function AddToCartButton({ productId }) {
  const [isAdding, setIsAdding] = useState(false);
  return <button onClick={...}>Add to Cart</button>;
}
```

---

## 🔧 State Management

### Q16: When to use Context vs Redux vs Zustand?

**Answer:**

| Use Case | Solution |
|----------|----------|
| Theme, auth, locale | Context API |
| Medium app, moderate updates | Zustand |
| Large app, time-travel debugging | Redux Toolkit |
| Server state | React Query / TanStack Query |

```javascript
// Zustand - simple and performant
const useStore = create((set) => ({
  count: 0,
  increment: () => set((state) => ({ count: state.count + 1 })),
}));
```

---

### Q17: How to avoid Context re-render issues?

**Answer:**

1. **Split contexts by update frequency**
```javascript
// ❌ One big context
<AppContext.Provider value={{ user, theme, notifications }} />

// ✅ Split contexts
<UserContext.Provider value={user}>
  <ThemeContext.Provider value={theme}>
    <NotificationsContext.Provider value={notifications}>
```

2. **Memoize value object**
```javascript
const value = useMemo(() => ({ user, updateUser }), [user]);
<UserContext.Provider value={value}>
```

3. **Use selectors with state management libraries**

---

## 🧪 Testing

### Q18: How do you test React components?

**Answer:**

```javascript
import { render, screen, fireEvent, waitFor } from '@testing-library/react';

test('increments counter on click', async () => {
  render(<Counter />);
  
  const button = screen.getByRole('button', { name: /increment/i });
  fireEvent.click(button);
  
  expect(screen.getByText(/count: 1/i)).toBeInTheDocument();
});

// Async testing
test('loads user data', async () => {
  render(<UserProfile userId="1" />);
  
  await waitFor(() => {
    expect(screen.getByText('John Doe')).toBeInTheDocument();
  });
});
```

---

## 🔐 Security & Error Handling

### Q19: What are Error Boundaries?

**Answer:**

```javascript
class ErrorBoundary extends React.Component {
  state = { hasError: false };
  
  static getDerivedStateFromError(error) {
    return { hasError: true };
  }
  
  componentDidCatch(error, errorInfo) {
    logErrorToService(error, errorInfo);
  }
  
  render() {
    if (this.state.hasError) {
      return <ErrorFallback />;
    }
    return this.props.children;
  }
}

// Usage
<ErrorBoundary>
  <RiskyComponent />
</ErrorBoundary>
```

**Note**: Error boundaries don't catch errors in:
- Event handlers (use try/catch)
- Async code (use try/catch)
- Server-side rendering
- Errors in the boundary itself

---

## 💡 Common Coding Questions

### Q20: Implement a debounced search input

**Answer:**
```javascript
function SearchInput() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  
  const debouncedSearch = useMemo(
    () => debounce(async (searchTerm) => {
      const data = await fetchResults(searchTerm);
      setResults(data);
    }, 300),
    []
  );
  
  useEffect(() => {
    if (query) {
      debouncedSearch(query);
    }
    return () => debouncedSearch.cancel?.();
  }, [query, debouncedSearch]);
  
  return (
    <>
      <input value={query} onChange={(e) => setQuery(e.target.value)} />
      <ResultsList results={results} />
    </>
  );
}
```

---

### Q21: Implement infinite scroll

**Answer:**
```javascript
function InfiniteList() {
  const [items, setItems] = useState([]);
  const [page, setPage] = useState(1);
  const observerRef = useRef();
  const lastItemRef = useRef();
  
  useEffect(() => {
    observerRef.current = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        setPage((p) => p + 1);
      }
    });
    
    if (lastItemRef.current) {
      observerRef.current.observe(lastItemRef.current);
    }
    
    return () => observerRef.current?.disconnect();
  }, [items]);
  
  useEffect(() => {
    fetchItems(page).then((newItems) => {
      setItems((prev) => [...prev, ...newItems]);
    });
  }, [page]);
  
  return (
    <div>
      {items.map((item, i) => (
        <div
          key={item.id}
          ref={i === items.length - 1 ? lastItemRef : null}
        >
          {item.name}
        </div>
      ))}
    </div>
  );
}
```

---

## 📝 Quick Reference

### React 18+ Features to Know:
- [x] Automatic Batching
- [x] Transitions (startTransition, useTransition)
- [x] Suspense for Data Fetching
- [x] useDeferredValue
- [x] useId

### React 19 Features:
- [x] use() hook
- [x] Server Components
- [x] Actions
- [x] Ref as prop
- [x] Document Metadata

### Must-Know Patterns:
- [x] Custom hooks
- [x] Compound components
- [x] Render props
- [x] HOC (concepts only)
- [x] Provider pattern

---

> **Pro Tip**: Practice explaining these concepts out loud. In senior interviews, communication is as important as technical knowledge!
