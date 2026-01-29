/**
 * useLocalStorage - Persistent State Hook
 * 
 * Demonstrates:
 * 1. Generic hooks
 * 2. Browser API integration
 * 3. SSR-safe implementation (Next.js)
 * 4. Type-safe JSON parsing
 * 
 * Interview Topics:
 * - How to handle SSR with browser APIs?
 * - Lazy initialization with useState
 * - Error handling in hooks
 */

'use client';

import { useState, useEffect, useCallback } from 'react';

export function useLocalStorage<T>(
    key: string,
    initialValue: T
): [T, (value: T | ((prev: T) => T)) => void, () => void] {
    // Lazy initialization - only runs once on mount
    // This is more performant than initializing on every render
    const [storedValue, setStoredValue] = useState<T>(() => {
        // Check for SSR - window is not available on server
        if (typeof window === 'undefined') {
            return initialValue;
        }

        try {
            const item = window.localStorage.getItem(key);
            return item ? (JSON.parse(item) as T) : initialValue;
        } catch (error) {
            console.warn(`Error reading localStorage key "${key}":`, error);
            return initialValue;
        }
    });

    // Update localStorage when state changes
    useEffect(() => {
        if (typeof window === 'undefined') return;

        try {
            window.localStorage.setItem(key, JSON.stringify(storedValue));
        } catch (error) {
            console.warn(`Error setting localStorage key "${key}":`, error);
        }
    }, [key, storedValue]);

    // Memoized setter - supports functional updates
    const setValue = useCallback((value: T | ((prev: T) => T)) => {
        setStoredValue((prev) => {
            const newValue = value instanceof Function ? value(prev) : value;
            return newValue;
        });
    }, []);

    // Remove from storage
    const removeValue = useCallback(() => {
        if (typeof window === 'undefined') return;

        try {
            window.localStorage.removeItem(key);
            setStoredValue(initialValue);
        } catch (error) {
            console.warn(`Error removing localStorage key "${key}":`, error);
        }
    }, [key, initialValue]);

    return [storedValue, setValue, removeValue];
}

// Usage example:
// function ThemeToggle() {
//   const [theme, setTheme, removeTheme] = useLocalStorage('theme', 'light');
//   
//   return (
//     <button onClick={() => setTheme(prev => prev === 'light' ? 'dark' : 'light')}>
//       Current: {theme}
//     </button>
//   );
// }

export default useLocalStorage;
