/**
 * ═══════════════════════════════════════════════════════════════════════════
 * 🧪 TESTING ASYNC HOOKS - useDebounce.test.ts
 * ═══════════════════════════════════════════════════════════════════════════
 * 
 * This file demonstrates how to test hooks that involve timing/async behavior.
 * 
 * KEY CONCEPTS:
 * 1. Use vi.useFakeTimers() to control time in tests
 * 2. vi.advanceTimersByTime() simulates time passing
 * 3. Testing debounce requires careful timing control
 */

import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useDebounce } from '@/hooks/useDebounce';

describe('useDebounce Hook', () => {

    /**
     * beforeEach() - Runs before each test
     * afterEach() - Runs after each test
     * 
     * These are called "lifecycle hooks" for tests.
     * Great for setup and cleanup!
     */
    beforeEach(() => {
        // Enable fake timers - we control time now! ⏰
        vi.useFakeTimers();
    });

    afterEach(() => {
        // Restore real timers after each test
        vi.useRealTimers();
    });

    it('should return the initial value immediately', () => {
        const { result } = renderHook(() => useDebounce('hello', 500));

        // Initially, debounced value should equal the input
        expect(result.current).toBe('hello');
    });

    it('should debounce value changes', () => {
        // Start with 'initial' value, 500ms delay
        const { result, rerender } = renderHook(
            ({ value, delay }) => useDebounce(value, delay),
            { initialProps: { value: 'initial', delay: 500 } }
        );

        expect(result.current).toBe('initial');

        // Change the value by re-rendering with new props
        rerender({ value: 'changed', delay: 500 });

        // Value should NOT have changed yet (we're before the delay)
        expect(result.current).toBe('initial');

        // Advance time by 300ms (still less than 500ms delay)
        act(() => {
            vi.advanceTimersByTime(300);
        });

        // Still should be 'initial' - not enough time has passed
        expect(result.current).toBe('initial');

        // Advance remaining 200ms (total now 500ms)
        act(() => {
            vi.advanceTimersByTime(200);
        });

        // NOW the debounced value should update
        expect(result.current).toBe('changed');
    });

    it('should reset timer when value changes rapidly', () => {
        const { result, rerender } = renderHook(
            ({ value }) => useDebounce(value, 500),
            { initialProps: { value: 'first' } }
        );

        // First change
        rerender({ value: 'second' });

        // After 300ms, change again (before debounce completes)
        act(() => {
            vi.advanceTimersByTime(300);
        });
        rerender({ value: 'third' });

        // At 300ms, value should still be 'first'
        expect(result.current).toBe('first');

        // Advance 400ms more (700ms total, but only 400ms since last change)
        act(() => {
            vi.advanceTimersByTime(400);
        });

        // Still 'first' because timer reset with 'third'
        expect(result.current).toBe('first');

        // Advance remaining 100ms (500ms since 'third' was set)
        act(() => {
            vi.advanceTimersByTime(100);
        });

        // NOW it should be 'third' (skipped 'second' entirely!)
        expect(result.current).toBe('third');
    });

    it('should handle different delay values', () => {
        const { result, rerender } = renderHook(
            ({ value, delay }) => useDebounce(value, delay),
            { initialProps: { value: 'test', delay: 1000 } }
        );

        rerender({ value: 'updated', delay: 1000 });

        act(() => {
            vi.advanceTimersByTime(999);
        });

        expect(result.current).toBe('test'); // Still waiting

        act(() => {
            vi.advanceTimersByTime(1);
        });

        expect(result.current).toBe('updated'); // Now changed!
    });

    /**
     * Testing with default delay
     */
    it('should use default delay of 500ms', () => {
        const { result, rerender } = renderHook(
            ({ value }) => useDebounce(value), // No delay provided
            { initialProps: { value: 'start' } }
        );

        rerender({ value: 'end' });

        act(() => {
            vi.advanceTimersByTime(499);
        });
        expect(result.current).toBe('start');

        act(() => {
            vi.advanceTimersByTime(1);
        });
        expect(result.current).toBe('end');
    });
});

/**
 * ═══════════════════════════════════════════════════════════════════════════
 * 📚 WHAT YOU LEARNED:
 * ═══════════════════════════════════════════════════════════════════════════
 * 
 * 1. vi.useFakeTimers() - Take control of setTimeout/setInterval
 * 2. vi.advanceTimersByTime() - Simulate time passing
 * 3. rerender() - Update hook props and trigger re-render
 * 4. beforeEach/afterEach - Setup and cleanup for each test
 * 5. Testing debounce behavior - verify the timer resets correctly
 * 
 * WHY FAKE TIMERS?
 * - Without fake timers, tests would take 500ms+ each
 * - We can test 1000ms delays in 0 actual milliseconds!
 * 
 * RUN THIS TEST:
 * npm test -- hooks/useDebounce.test.ts
 */
