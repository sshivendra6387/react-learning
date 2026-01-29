/**
 * ═══════════════════════════════════════════════════════════════════════════
 * 🧪 TESTING HOOKS - useToggle.test.ts
 * ═══════════════════════════════════════════════════════════════════════════
 * 
 * This file demonstrates how to test custom React hooks.
 * 
 * KEY CONCEPTS:
 * 1. We use @testing-library/react's `renderHook` to test hooks
 * 2. Hooks can't be called directly - they must run inside a React component
 * 3. `act()` is required when updating hook state
 */

import { describe, it, expect } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useToggle } from '@/hooks/useToggle';

/**
 * describe() - Groups related tests together
 * 
 * Think of it like a folder for organizing tests.
 * You can nest describes for sub-categories.
 */
describe('useToggle Hook', () => {

    /**
     * it() or test() - Defines a single test case
     * 
     * Each test should verify ONE specific behavior.
     * The string should describe what you're testing.
     */
    it('should initialize with default value (false)', () => {
        // renderHook() creates a test component that calls our hook
        // It returns an object with `result` containing the hook's return value
        const { result } = renderHook(() => useToggle());

        // result.current gives us the current return value of the hook
        // useToggle returns [value, toggle, setTo]
        const [value] = result.current;

        // expect() creates an assertion
        // toBe() checks strict equality
        expect(value).toBe(false);
    });

    it('should initialize with provided initial value', () => {
        // We can pass arguments to our hook
        const { result } = renderHook(() => useToggle(true));

        const [value] = result.current;
        expect(value).toBe(true);
    });

    it('should toggle value when toggle function is called', () => {
        const { result } = renderHook(() => useToggle(false));

        // IMPORTANT: State updates must be wrapped in act()
        // This ensures React processes the update before we make assertions
        act(() => {
            const [, toggle] = result.current;
            toggle();
        });

        // After toggle, value should be true
        expect(result.current[0]).toBe(true);

        // Toggle again
        act(() => {
            result.current[1](); // [1] is the toggle function
        });

        // Now should be false again
        expect(result.current[0]).toBe(false);
    });

    it('should set specific value using setTo function', () => {
        const { result } = renderHook(() => useToggle(false));

        // Use setTo to set a specific value
        act(() => {
            const [, , setTo] = result.current;
            setTo(true);
        });

        expect(result.current[0]).toBe(true);

        // Set to false explicitly
        act(() => {
            result.current[2](false);
        });

        expect(result.current[0]).toBe(false);
    });

    /**
     * Testing edge case: setTo should work even when value is already the same
     */
    it('should handle setTo with same value', () => {
        const { result } = renderHook(() => useToggle(true));

        act(() => {
            result.current[2](true); // Set to true when already true
        });

        expect(result.current[0]).toBe(true);
    });
});

/**
 * ═══════════════════════════════════════════════════════════════════════════
 * 📚 WHAT YOU LEARNED:
 * ═══════════════════════════════════════════════════════════════════════════
 * 
 * 1. renderHook() - Executes a hook in a test environment
 * 2. result.current - Access the hook's current return value
 * 3. act() - Required wrapper for state updates
 * 4. describe/it - Organize tests hierarchically
 * 5. expect().toBe() - Assert exact equality
 * 
 * RUN THIS TEST:
 * npm test -- hooks/useToggle.test.ts
 */
