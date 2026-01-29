# 🧪 React Testing Cheatsheet

## Quick Start Commands
```bash
npm test              # Run tests in watch mode
npm test -- --run     # Run all tests once
npm run test:ui       # Open visual test UI
npm run test:coverage # Generate coverage report
```

---

## 📦 Testing Stack Installed

| Package | Purpose |
|---------|---------|
| **vitest** | Test runner (fast, Vite-native) |
| **@testing-library/react** | Component testing utilities |
| **@testing-library/jest-dom** | Custom DOM matchers |
| **@testing-library/user-event** | Simulate user interactions |
| **jsdom** | Browser-like environment |

---

## 🔍 Query Priority (Best → Last Resort)

```tsx
// ✅ BEST - Accessible to everyone
screen.getByRole('button', { name: /submit/i })
screen.getByLabelText('Email Address')

// ✅ GOOD - Semantic queries
screen.getByText('Hello World')
screen.getByPlaceholderText('Search...')

// ⚠️ OKAY - For specific needs
screen.getByDisplayValue('current value')
screen.getByAltText('profile picture')

// ❌ LAST RESORT - Requires data-testid
screen.getByTestId('custom-element')
```

---

## 🔄 Query Variants

| Variant | Returns | Throws? | Async? | Use Case |
|---------|---------|---------|--------|----------|
| `getBy...` | Element | ✅ Yes | No | Element exists |
| `queryBy...` | Element or null | No | No | Element might not exist |
| `findBy...` | Promise | ✅ Yes | ✅ Yes | Async operations |
| `getAllBy...` | Element[] | ✅ Yes | No | Multiple elements |
| `queryAllBy...` | Element[] | No | No | Zero or more elements |
| `findAllBy...` | Promise | ✅ Yes | ✅ Yes | Async multiple |

---

## ✅ Common Assertions

```tsx
// Presence
expect(element).toBeInTheDocument()
expect(element).not.toBeInTheDocument()

// Content
expect(element).toHaveTextContent('Hello')
expect(input).toHaveValue('test')
expect(input).toHaveDisplayValue('test')

// Attributes
expect(element).toHaveAttribute('type', 'submit')
expect(element).toHaveClass('active', 'primary')

// State
expect(button).toBeDisabled()
expect(button).toBeEnabled()
expect(input).toBeRequired()
expect(input).toBeValid()
expect(input).toBeInvalid()

// Focus
expect(input).toHaveFocus()

// Visibility
expect(element).toBeVisible()
```

---

## 🖱️ User Events

```tsx
const user = userEvent.setup()

// Clicking
await user.click(element)
await user.dblClick(element)
await user.tripleClick(element)

// Typing
await user.type(input, 'Hello World')
await user.clear(input)

// Keyboard
await user.tab()
await user.keyboard('{Enter}')
await user.keyboard('{Escape}')

// Selection
await user.selectOptions(select, 'option-value')

// Hovering
await user.hover(element)
await user.unhover(element)
```

---

## 🪝 Testing Hooks

```tsx
import { renderHook, act } from '@testing-library/react'

// Basic usage
const { result } = renderHook(() => useMyHook())
expect(result.current.value).toBe('initial')

// Updating state (MUST use act())
act(() => {
    result.current.setValue('new value')
})
expect(result.current.value).toBe('new value')

// With props
const { result, rerender } = renderHook(
    ({ prop }) => useMyHook(prop),
    { initialProps: { prop: 'initial' } }
)
rerender({ prop: 'updated' })
```

---

## ⏰ Testing Async / Timers

```tsx
import { vi } from 'vitest'

// Fake timers
beforeEach(() => vi.useFakeTimers())
afterEach(() => vi.useRealTimers())

// Fast-forward time
act(() => {
    vi.advanceTimersByTime(1000) // 1 second
})

// Run all timers
act(() => {
    vi.runAllTimers()
})

// Waiting for async
await waitFor(() => {
    expect(screen.getByText('Loaded')).toBeInTheDocument()
})

// Find (automatically waits)
const element = await screen.findByText('Loaded')
```

---

## 🎭 Mock Functions

```tsx
import { vi } from 'vitest'

// Create mock
const mockFn = vi.fn()
const mockWithReturn = vi.fn().mockReturnValue('value')
const mockWithAsync = vi.fn().mockResolvedValue(data)

// Assertions
expect(mockFn).toHaveBeenCalled()
expect(mockFn).toHaveBeenCalledTimes(2)
expect(mockFn).toHaveBeenCalledWith('arg1', 'arg2')
expect(mockFn).not.toHaveBeenCalled()

// Reset
mockFn.mockClear()  // Clear call history
mockFn.mockReset()  // Clear history + implementation
```

---

## 📁 File Structure

```
project/
├── vitest.config.ts          # Test configuration
├── tests/
│   └── setup.ts              # Global test setup
├── hooks/
│   ├── useToggle.ts
│   └── useToggle.test.ts     # Co-located test
└── components/
    └── Button/
        ├── Button.tsx
        └── Button.test.tsx   # Co-located test
```

---

## 💡 Best Practices

1. **Test behavior, not implementation**
   ```tsx
   // ❌ Bad - Testing implementation
   expect(component.state.isOpen).toBe(true)
   
   // ✅ Good - Testing what user sees
   expect(screen.getByRole('dialog')).toBeVisible()
   ```

2. **Use accessible queries**
   ```tsx
   // ❌ Bad
   screen.getByTestId('submit-button')
   
   // ✅ Good
   screen.getByRole('button', { name: /submit/i })
   ```

3. **One assertion per test (ideally)**
   ```tsx
   // Test one thing at a time
   it('should show error when invalid', () => { ... })
   it('should be disabled when loading', () => { ... })
   ```

4. **Arrange-Act-Assert pattern**
   ```tsx
   it('should update count on click', async () => {
     // Arrange
     render(<Counter />)
     const user = userEvent.setup()
     
     // Act
     await user.click(screen.getByRole('button'))
     
     // Assert
     expect(screen.getByText('Count: 1')).toBeInTheDocument()
   })
   ```

---

## 🔗 Resources

- [React Testing Library Docs](https://testing-library.com/docs/react-testing-library/intro)
- [Vitest Docs](https://vitest.dev/)
- [Testing Library Cheatsheet](https://testing-library.com/docs/react-testing-library/cheatsheet)
