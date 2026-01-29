/**
 * Types & Interfaces - Senior Level Practice
 * 
 * Key interview topics:
 * 1. Generic types in React
 * 2. Utility types (Partial, Pick, Omit, Record)
 * 3. Discriminated unions
 * 4. Type vs Interface differences
 */

// ============================================
// Component Props Types
// ============================================

export interface BaseComponentProps {
  className?: string;
  children?: React.ReactNode;
}

// Generic component props - Interview favorite!
export interface ListProps<T> {
  items: T[];
  renderItem: (item: T, index: number) => React.ReactNode;
  keyExtractor: (item: T) => string | number;
  emptyMessage?: string;
}

// Discriminated union - common pattern
export type ButtonVariant = 'primary' | 'secondary' | 'danger' | 'ghost';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps extends BaseComponentProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
  disabled?: boolean;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
}

// ============================================
// API Response Types
// ============================================

// Generic API response wrapper
export interface ApiResponse<T> {
  data: T;
  status: 'success' | 'error';
  message?: string;
}

// Paginated response
export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

// ============================================
// State Types - For useReducer
// ============================================

// Generic async state - Very common pattern!
export interface AsyncState<T> {
  data: T | null;
  isLoading: boolean;
  error: string | null;
}

// Action types using discriminated unions
export type AsyncAction<T> =
  | { type: 'FETCH_START' }
  | { type: 'FETCH_SUCCESS'; payload: T }
  | { type: 'FETCH_ERROR'; payload: string }
  | { type: 'RESET' };

// ============================================
// Utility Types Examples
// ============================================

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'user' | 'guest';
  createdAt: Date;
  updatedAt: Date;
}

// Partial - all fields optional
export type UserUpdate = Partial<User>;

// Pick - select specific fields
export type UserBasicInfo = Pick<User, 'id' | 'name' | 'email'>;

// Omit - exclude fields
export type UserWithoutDates = Omit<User, 'createdAt' | 'updatedAt'>;

// Record - key-value mapping
export type UserPermissions = Record<string, boolean>;

// ============================================
// Interview Topic Types
// ============================================

export interface InterviewTopic {
  id: string;
  title: string;
  category: 'hooks' | 'patterns' | 'performance' | 'react19' | 'state';
  difficulty: 'basic' | 'intermediate' | 'advanced';
  description: string;
  codeExample?: string;
}

export interface InterviewQuestion {
  id: string;
  question: string;
  answer: string;
  category: string;
  followUp?: string[];
}

// ============================================
// Theme Context Types
// ============================================

export type Theme = 'light' | 'dark' | 'system';

export interface ThemeContextValue {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  isDark: boolean;
}
