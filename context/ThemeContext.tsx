/**
 * ThemeContext - Senior Level Context Pattern
 * 
 * Demonstrates:
 * 1. Creating context with TypeScript
 * 2. Custom hook for context access (useTheme)
 * 3. Provider pattern
 * 4. Handling undefined context (error throwing)
 * 
 * Interview Topics:
 * - Why create a custom hook for context?
 * - Context vs Props drilling
 * - When to use Context vs Redux/Zustand
 */

'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import type { Theme, ThemeContextValue } from '@/types';

// Create context with undefined default (forces Provider usage)
const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

// Custom hook for consuming context
// This is the RECOMMENDED pattern!
export function useTheme(): ThemeContextValue {
    const context = useContext(ThemeContext);

    if (context === undefined) {
        throw new Error('useTheme must be used within a ThemeProvider');
    }

    return context;
}

// Provider component
interface ThemeProviderProps {
    children: ReactNode;
    defaultTheme?: Theme;
}

export function ThemeProvider({ children, defaultTheme = 'system' }: ThemeProviderProps) {
    const [theme, setTheme] = useState<Theme>(defaultTheme);
    const [isDark, setIsDark] = useState(false);

    // Handle system preference and theme changes
    useEffect(() => {
        // Handle SSR
        if (typeof window === 'undefined') return;

        const root = document.documentElement;

        if (theme === 'system') {
            const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
            setIsDark(mediaQuery.matches);

            const handler = (e: MediaQueryListEvent) => setIsDark(e.matches);
            mediaQuery.addEventListener('change', handler);
            return () => mediaQuery.removeEventListener('change', handler);
        } else {
            setIsDark(theme === 'dark');
        }

        // Apply theme class to root
        root.classList.remove('light', 'dark');
        root.classList.add(isDark ? 'dark' : 'light');
    }, [theme, isDark]);

    const value: ThemeContextValue = {
        theme,
        setTheme,
        isDark,
    };

    return (
        <ThemeContext.Provider value={value}>
            {children}
        </ThemeContext.Provider>
    );
}

// Usage:
// 1. Wrap app with provider:
//    <ThemeProvider>
//      <App />
//    </ThemeProvider>
//
// 2. Use in any component:
//    function ThemeToggle() {
//      const { theme, setTheme, isDark } = useTheme();
//      return <button onClick={() => setTheme(isDark ? 'light' : 'dark')}>Toggle</button>;
//    }
