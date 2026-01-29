/**
 * Custom Hooks - Central Export
 * 
 * Senior pattern: Barrel exports for clean imports
 * Instead of: import { useDebounce } from '@/hooks/useDebounce'
 * You can do: import { useDebounce } from '@/hooks'
 */

export { useDebounce } from './useDebounce';
export { useFetch } from './useFetch';
export { useLocalStorage } from './useLocalStorage';
export { usePrevious } from './usePrevious';
export { useToggle } from './useToggle';
