/**
 * useDebounce - Critical Interview Hook!
 * 
 * Purpose: Delay the update of a value until user stops changing it
 * Use cases: Search inputs, form validation, autocomplete
 * 
 * Interview Questions:
 * 1. What is debouncing vs throttling?
 * 2. When would you use useDebounce?
 * 3. How does the cleanup function prevent memory leaks?
 */

'use client';

import { useState, useEffect } from 'react';

export function useDebounce<T>(value: T, delay: number = 500): T {
    const [debouncedValue, setDebouncedValue] = useState<T>(value);

    useEffect(() => {
        // Set up the timeout
        const timeoutId = setTimeout(() => {
            setDebouncedValue(value);
        }, delay);

        // Cleanup function - CRITICAL for preventing memory leaks!
        // This runs when:
        // 1. Component unmounts
        // 2. value or delay changes before timeout completes
        return () => {
            clearTimeout(timeoutId);
        };
    }, [value, delay]);

    return debouncedValue;
}

// Usage example:
// const [searchTerm, setSearchTerm] = useState('');
// const debouncedSearch = useDebounce(searchTerm, 300);
// 
// useEffect(() => {
//   // API call only happens 300ms after user stops typing
//   fetchSearchResults(debouncedSearch);
// }, [debouncedSearch]);

export default useDebounce;
