import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
    plugins: [react()],
    test: {
        // Use jsdom to simulate browser environment
        environment: 'jsdom',

        // Setup file runs before each test file
        setupFiles: ['./tests/setup.ts'],

        // Enable global test functions (describe, it, expect)
        globals: true,

        // Include test files pattern
        include: ['**/*.{test,spec}.{js,mjs,cjs,ts,mts,cts,jsx,tsx}'],

        // Coverage configuration (optional but useful)
        coverage: {
            provider: 'v8',
            reporter: ['text', 'html'],
            exclude: ['node_modules/', 'tests/setup.ts'],
        },
    },
    resolve: {
        alias: {
            '@': path.resolve(__dirname, './'),
        },
    },
});
