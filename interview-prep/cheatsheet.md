# React Interview Cheatsheet

> Quick reference for interview day - All key concepts at a glance

---

## 🎯 Core Concepts One-Liners

| Concept | One-Liner |
|---------|-----------|
| Virtual DOM | Lightweight JS representation of DOM; enables efficient updates through diffing |
| Reconciliation | Process of comparing old and new virtual DOM to determine minimal updates |
| Fiber | React's incremental rendering engine that enables concurrent features |
| JSX | Syntactic sugar for `React.createElement()` calls |
| Props | Immutable data passed from parent to child |
| State | Mutable data managed within a component |
| Keys | Unique identifiers for list items to help React track changes |

---

## 🪝 Hooks Quick Reference

```javascript
// State
useState(initialValue)                    // Returns [state, setState]
useReducer(reducer, initial)              // Like useState but for complex state
useContext(Context)                       // Subscribe to context

// Effects
useEffect(() => {}, [deps])               // After paint (async)
useLayoutEffect(() => {}, [deps])         // Before paint (sync, blocks)

// Performance
useMemo(() => value, [deps])              // Memoize value
useCallback(() => fn, [deps])             // Memoize function
React.memo(Component)                     // Memoize component

// Refs
useRef(initialValue)                      // Mutable ref that persists
forwardRef((props, ref) => ...)          // Pass ref to child (React 18)

// React 19
use(promise)                             // Read promise/context in render
useTransition()                          // Mark updates as non-urgent
useDeferredValue(value)                  // Defer non-urgent updates
useId()                                  // Generate stable unique IDs
```

---

## ⚡ Performance Checklist

- [ ] Use `React.memo` for pure components with expensive renders
- [ ] Use `useMemo` for expensive calculations
- [ ] Use `useCallback` for callbacks passed to memoized children
- [ ] Use virtualization for long lists (`react-window`, `react-virtual`)
- [ ] Use code splitting (`lazy`, `Suspense`)
- [ ] Avoid inline object/array creation in render
- [ ] Keep state close to where it's used (colocation)
- [ ] Split contexts by update frequency

---

## 🏗️ Patterns Summary

### HOC (Higher-Order Component)
```javascript
const Enhanced = withAuth(Component);
// Function that takes component, returns enhanced component
```

### Render Props
```javascript
<DataProvider render={(data) => <Display data={data} />} />
// Component that takes function as prop
```

### Compound Components
```javascript
<Menu>
  <Menu.Button>Open</Menu.Button>
  <Menu.Items>...</Menu.Items>
</Menu>
// Parent shares state with children via context
```

### Custom Hook
```javascript
function useForm() {
  // Encapsulate reusable logic
  return { values, handleChange, reset };
}
```

---

## 🆕 React 19 Key Changes

| Feature | Description |
|---------|-------------|
| `use()` hook | Read promises/context during render |
| Server Components | Zero-bundle components, direct DB access |
| Actions | Async form handling with `'use server'` |
| Ref as prop | No more forwardRef needed |
| Document Metadata | Native `<title>` in components |

---

## 🔄 Component Lifecycle (Mental Model)

```
Mount:
1. Constructor/useState initial
2. Render
3. DOM updated
4. useLayoutEffect runs
5. Browser paints
6. useEffect runs

Update:
1. Props/state change
2. Render
3. DOM updated
4. useLayoutEffect cleanup → run
5. Browser paints
6. useEffect cleanup → run

Unmount:
1. useLayoutEffect cleanup
2. useEffect cleanup
```

---

## 📊 State Management Decision Tree

```
Need state?
├─ Single component → useState/useReducer
├─ Few components (shared) → Lift state up
├─ Many components (read mostly) → Context
├─ Complex updates/debugging → Redux/Zustand
└─ Server data → React Query/TanStack Query
```

---

## 🔐 Error Handling

```javascript
// Class-based Error Boundary (still required)
class ErrorBoundary extends Component {
  static getDerivedStateFromError(error) {
    return { hasError: true };
  }
  componentDidCatch(error, info) { log(error); }
  render() {
    return this.state.hasError ? <Fallback /> : this.props.children;
  }
}
```

**Doesn't catch**: Event handlers, async code, SSR, itself

---

## 🧪 Testing Essentials

```javascript
import { render, screen, fireEvent, waitFor } from '@testing-library/react';

// Queries (prefer in order)
screen.getByRole('button', { name: /submit/i })  // Best
screen.getByLabelText('Email')                   // Good
screen.getByText('Welcome')                      // Good
screen.getByTestId('submit-btn')                 // Last resort

// Actions
fireEvent.click(element)
fireEvent.change(input, { target: { value: 'text' } })

// Async
await waitFor(() => expect(...).toBeInTheDocument())
await screen.findByText('Loaded')  // waits automatically
```

---

## 💬 Quick Answers

**Q: Why not use array index as key?**
> Breaks reconciliation on reorder; React may reuse wrong component instances.

**Q: useEffect vs useLayoutEffect?**
> useEffect is async after paint; useLayoutEffect is sync before paint (for DOM measurements).

**Q: When does component re-render?**
> State change, props change, context change, parent re-render (unless memo'd).

**Q: Context performance issue?**
> Any context value change re-renders ALL consumers. Split by update frequency or use selectors.

**Q: What's a pure component?**
> Same props + same state = same output. No side effects during render.

---

## 🎤 Interview Tips

1. **Explain your thought process** - Think out loud
2. **Ask clarifying questions** - Shows problem-solving skills
3. **Start simple, then optimize** - Don't over-engineer initially
4. **Discuss trade-offs** - Every solution has pros/cons
5. **Be honest about gaps** - "I haven't used that, but I'd approach it by..."

---

> 💪 **You've got this!** Remember: 5 years of experience means you know these concepts. The interview is just about communicating them clearly.
