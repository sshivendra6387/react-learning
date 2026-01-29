/**
 * usePrevious - Classic Interview Hook!
 * 
 * Purpose: Access the previous value of a state/prop
 * This is a VERY common interview question!
 * 
 * Key Concept: useRef persists between renders without causing re-renders
 * 
 * Interview Questions:
 * 1. Why use useRef instead of useState?
 * 2. When does the ref value update?
 * 3. Why is this useful?
 */

'use client';

import { useRef, useEffect } from 'react';

export function usePrevious<T>(value: T): T | undefined {
    // useRef persists across renders without causing re-renders
    const ref = useRef<T | undefined>(undefined);

    // Update ref value AFTER render
    // This ensures we always get the PREVIOUS value, not current
    useEffect(() => {
        ref.current = value;
    }, [value]);

    // Return previous value (before update in useEffect)
    return ref.current;
}

// Usage example:
// function Counter() {
//   const [count, setCount] = useState(0);
//   const prevCount = usePrevious(count);
//   
//   return (
//     <div>
//       <p>Current: {count}, Previous: {prevCount}</p>
//       <button onClick={() => setCount(c => c + 1)}>Increment</button>
//     </div>
//   );
// }

// Render cycle explanation:
// 1. Initial render: count = 0, prevCount = undefined (ref hasn't been set yet)
// 2. useEffect runs after render: ref.current = 0
// 3. User clicks, count = 1, component re-renders
// 4. During render: prevCount returns ref.current (which is still 0)
// 5. After render: useEffect runs, ref.current = 1
// 6. User clicks again, count = 2
// 7. During render: prevCount returns ref.current (which is 1)
// ... and so on

export default usePrevious;
