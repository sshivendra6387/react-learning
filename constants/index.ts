/**
 * Application Constants
 * Centralizing constants is a senior-level practice
 */

export const APP_NAME = 'React Learning Deep';

// Navigation items
export const NAV_ITEMS = [
    { label: 'Home', href: '/' },
    { label: 'Hooks', href: '/concepts/hooks' },
    { label: 'Performance', href: '/concepts/performance' },
    { label: 'Patterns', href: '/concepts/patterns' },
    { label: 'React 19', href: '/concepts/react19' },
    { label: 'Interview Prep', href: '/interview' },
] as const;

// Interview categories
export const INTERVIEW_CATEGORIES = [
    'hooks',
    'patterns',
    'performance',
    'react19',
    'state-management',
    'testing',
    'typescript',
] as const;

export type InterviewCategory = (typeof INTERVIEW_CATEGORIES)[number];

// Difficulty levels
export const DIFFICULTY_LEVELS = {
    BASIC: 'basic',
    INTERMEDIATE: 'intermediate',
    ADVANCED: 'advanced',
} as const;

// API endpoints (example)
export const API_ENDPOINTS = {
    USERS: '/api/users',
    POSTS: '/api/posts',
} as const;

// Local storage keys
export const STORAGE_KEYS = {
    THEME: 'react-learning-theme',
    PROGRESS: 'react-learning-progress',
} as const;

// Breakpoints for responsive design
export const BREAKPOINTS = {
    SM: 640,
    MD: 768,
    LG: 1024,
    XL: 1280,
    '2XL': 1536,
} as const;
