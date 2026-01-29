/**
 * Test Setup File
 * 
 * This file runs before every test file.
 * It sets up the testing environment with necessary utilities.
 */

import '@testing-library/jest-dom';
import { cleanup } from '@testing-library/react';
import { afterEach, vi } from 'vitest';

// Automatically cleanup after each test
// This unmounts React components and clears the DOM
afterEach(() => {
    cleanup();
});

// Mock window.matchMedia (used by some React components for responsive design)
Object.defineProperty(window, 'matchMedia', {
    writable: true,
    value: vi.fn().mockImplementation((query: string) => ({
        matches: false,
        media: query,
        onchange: null,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn(),
    })),
});
