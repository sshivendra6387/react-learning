/**
 * useToggle - Simple but Useful Hook
 * 
 * Common pattern for boolean states
 */

'use client';

import { useState, useCallback } from 'react';

export function useToggle(initialValue: boolean = false): [boolean, () => void, (value: boolean) => void] {
    const [value, setValue] = useState(initialValue);

    const toggle = useCallback(() => {
        setValue((prev) => !prev);
    }, []);

    const setTo = useCallback((newValue: boolean) => {
        setValue(newValue);
    }, []);

    return [value, toggle, setTo];
}

// Usage:
// const [isOpen, toggleOpen, setOpen] = useToggle(false);
// <button onClick={toggleOpen}>Toggle</button>
// <button onClick={() => setOpen(true)}>Open</button>

export default useToggle;
