# React Core Concepts - Deep Dive

> Master these concepts for senior-level React interviews

---

## 1. Component Lifecycle & Hooks

### Understanding React's Execution Model

React components are **pure functions of props and state**. When either changes, React:

1. Calls your component function (render phase)
2. Compares the returned elements with previous output
3. Commits necessary changes to the DOM

```javascript
function Counter({ initialCount }) {
  // This runs on EVERY render
  console.log('Rendering Counter');
  
  // useState - initializer only runs on first render
  const [count, setCount] = useState(() => {
    console.log('Initializing state - runs once!');
    return initialCount;
  });
  
  // useEffect - runs AFTER render, asynchronously
  useEffect(() => {
    console.log('Effect: count is now', count);
    
    // Cleanup runs before next effect OR on unmount
    return () => console.log('Cleanup: previous count was', count);
  }, [count]);
  
  return <button onClick={() => setCount(c => c + 1)}>{count}</button>;
}
```

### Hook Dependencies - The Mental Model

```javascript
// deps = [] means: "run once on mount, cleanup on unmount"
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
  document.title = `Count: ${count}`;
});
```

---

## 2. State Management Strategies

### Local State (useState/useReducer)

Use for state that only one component needs:

```javascript
// Simple state
const [isOpen, setIsOpen] = useState(false);

// Complex/related state - prefer useReducer
const [state, dispatch] = useReducer(formReducer, {
  values: {},
  errors: {},
  isSubmitting: false,
});

dispatch({ type: 'SET_FIELD', field: 'email', value: 'test@test.com' });
```

### Lifted State

When siblings need same state, lift to common parent:

```javascript
function Parent() {
  const [selectedId, setSelectedId] = useState(null);
  
  return (
    <>
      <List items={items} onSelect={setSelectedId} />
      <Details selectedId={selectedId} />
    </>
  );
}
```

### Context API

For widely-shared, infrequently-updated state:

```javascript
// Good: Theme, auth, locale
const ThemeContext = createContext('light');

// Pattern: Custom hook for context
function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('useTheme must be used within ThemeProvider');
  return context;
}
```

### External State Managers

When Context isn't enough:

```javascript
// Zustand - simple and performant
import { create } from 'zustand';

const useCartStore = create((set) => ({
  items: [],
  addItem: (item) => set((state) => ({ 
    items: [...state.items, item] 
  })),
  total: () => {
    const { items } = get();
    return items.reduce((sum, item) => sum + item.price, 0);
  },
}));
```

---

## 3. Performance Optimization

### React.memo - When to Use

```javascript
// Before: ProductCard re-renders whenever parent re-renders
function ProductCard({ product, onAddToCart }) {
  console.log('Rendering', product.name);
  return ...;
}

// After: Only re-renders if props actually change
const ProductCard = memo(function ProductCard({ product, onAddToCart }) {
  console.log('Rendering', product.name);
  return ...;
});

// But wait! onAddToCart might be new function each render
// Parent needs:
const handleAddToCart = useCallback((productId) => {
  addToCart(productId);
}, [addToCart]);
```

### useMemo vs useCallback

```javascript
// useMemo: memoize computed VALUE
const sortedProducts = useMemo(() => {
  return products.sort((a, b) => a.price - b.price);
}, [products]);

// useCallback: memoize FUNCTION
const handleClick = useCallback(() => {
  console.log('Clicked', itemId);
}, [itemId]);

// Rule of thumb:
// - useMemo for expensive calculations
// - useCallback when passing to memo'd child or in useEffect deps
```

### Virtualization

For long lists, only render visible items:

```javascript
import { FixedSizeList } from 'react-window';

function VirtualList({ items }) {
  return (
    <FixedSizeList
      height={400}
      itemCount={items.length}
      itemSize={50}
      width="100%"
    >
      {({ index, style }) => (
        <div style={style}>
          {items[index].name}
        </div>
      )}
    </FixedSizeList>
  );
}
```

### Code Splitting

```javascript
import { lazy, Suspense } from 'react';

// Only loads when needed
const AdminDashboard = lazy(() => import('./AdminDashboard'));

function App() {
  return (
    <Suspense fallback={<Loading />}>
      <Routes>
        <Route path="/admin" element={<AdminDashboard />} />
      </Routes>
    </Suspense>
  );
}
```

---

## 4. Advanced Patterns

### Custom Hooks - Extracting Logic

```javascript
// Encapsulate common patterns
function useAsync(asyncFn, deps) {
  const [state, setState] = useState({
    data: null,
    error: null,
    isLoading: true,
  });

  useEffect(() => {
    let cancelled = false;
    
    setState(s => ({ ...s, isLoading: true }));
    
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
}

// Usage
function UserProfile({ userId }) {
  const { data: user, isLoading, error } = useAsync(
    () => fetchUser(userId),
    [userId]
  );
}
```

### Compound Components

```javascript
const AccordionContext = createContext();

function Accordion({ children, allowMultiple = false }) {
  const [openItems, setOpenItems] = useState(new Set());
  
  const toggle = useCallback((id) => {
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
      <div className="accordion">{children}</div>
    </AccordionContext.Provider>
  );
}

Accordion.Item = function AccordionItem({ id, title, children }) {
  const { openItems, toggle } = useContext(AccordionContext);
  const isOpen = openItems.has(id);
  
  return (
    <div>
      <button onClick={() => toggle(id)}>{title}</button>
      {isOpen && <div>{children}</div>}
    </div>
  );
};
```

### Render Props

```javascript
function DataFetcher({ url, children }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    fetch(url)
      .then(res => res.json())
      .then(data => {
        setData(data);
        setLoading(false);
      });
  }, [url]);
  
  // Call children as function with state
  return children({ data, loading });
}

// Usage
<DataFetcher url="/api/users">
  {({ data, loading }) => (
    loading ? <Spinner /> : <UserList users={data} />
  )}
</DataFetcher>
```

---

## 5. React 19 Deep Dive

### The `use()` Hook

```javascript
// Can read promises during render!
function Comments({ commentsPromise }) {
  // Suspends until promise resolves
  const comments = use(commentsPromise);
  
  return (
    <ul>
      {comments.map(c => <li key={c.id}>{c.text}</li>)}
    </ul>
  );
}

// Can also read context (alternative to useContext)
function ThemedButton() {
  const theme = use(ThemeContext);
  return <button className={theme}>Click me</button>;
}
```

### Server Components

```javascript
// Server Component (default in Next.js App Router)
// - Runs on server only
// - Zero JavaScript sent to client
// - Direct database/filesystem access

async function ProductPage({ id }) {
  // Direct database query - no API needed!
  const product = await db.products.findUnique({ where: { id } });
  const reviews = await db.reviews.findMany({ where: { productId: id } });
  
  return (
    <div>
      <ProductDetails product={product} />
      {/* Client Component for interactivity */}
      <AddToCartButton productId={id} />
      <ReviewsList reviews={reviews} />
    </div>
  );
}

// Client Component
'use client';

function AddToCartButton({ productId }) {
  const [isAdding, setIsAdding] = useState(false);
  
  return (
    <button onClick={() => addToCart(productId)}>
      Add to Cart
    </button>
  );
}
```

### Actions

```javascript
// Server Action
async function updateUser(formData) {
  'use server';
  
  const name = formData.get('name');
  await db.users.update({ data: { name } });
  revalidatePath('/profile');
}

// Used directly in form
function ProfileForm() {
  return (
    <form action={updateUser}>
      <input name="name" />
      <button type="submit">Update</button>
    </form>
  );
}

// With useActionState for loading/error handling
function ProfileForm() {
  const [state, formAction, isPending] = useActionState(updateUser, null);
  
  return (
    <form action={formAction}>
      <input name="name" disabled={isPending} />
      <button disabled={isPending}>
        {isPending ? 'Saving...' : 'Update'}
      </button>
      {state?.error && <p>{state.error}</p>}
    </form>
  );
}
```

---

## 6. TypeScript with React

### Component Props

```typescript
// Basic props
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
}

function Input({ label, error, ...props }: InputProps) {
  return (
    <div>
      <label>{label}</label>
      <input {...props} />
      {error && <span>{error}</span>}
    </div>
  );
}
```

### Generic Components

```typescript
interface ListProps<T> {
  items: T[];
  renderItem: (item: T) => React.ReactNode;
  keyExtractor: (item: T) => string | number;
}

function List<T>({ items, renderItem, keyExtractor }: ListProps<T>) {
  return (
    <ul>
      {items.map(item => (
        <li key={keyExtractor(item)}>{renderItem(item)}</li>
      ))}
    </ul>
  );
}

// Usage - TypeScript infers T from items
<List
  items={users}
  renderItem={(user) => <span>{user.name}</span>}
  keyExtractor={(user) => user.id}
/>
```

---

> 📚 **Continue learning**: The best way to master these concepts is to build projects that use them. Start with the example components in this project!
