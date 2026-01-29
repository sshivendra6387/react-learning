/**
 * useFetch - Custom Data Fetching Hook
 * 
 * Demonstrates:
 * 1. Generic typing with hooks
 * 2. AbortController for cleanup
 * 3. Loading, error, data states
 * 4. Refetch capability
 * 
 * Interview Topics:
 * - Why use AbortController?
 * - How to handle race conditions?
 * - Compare with React Query/SWR
 */

'use client';

import { useState, useEffect, useCallback } from 'react';

interface UseFetchState<T> {
    data: T | null;
    isLoading: boolean;
    error: string | null;
}

interface UseFetchReturn<T> extends UseFetchState<T> {
    refetch: () => void;
}

export function useFetch<T>(url: string, options?: RequestInit): UseFetchReturn<T> {
    const [state, setState] = useState<UseFetchState<T>>({
        data: null,
        isLoading: true,
        error: null,
    });

    const fetchData = useCallback(async (abortController?: AbortController) => {
        setState(prev => ({ ...prev, isLoading: true, error: null }));

        try {
            const response = await fetch(url, {
                ...options,
                signal: abortController?.signal,
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const data = await response.json();

            // Only update state if request wasn't aborted
            if (!abortController?.signal.aborted) {
                setState({ data, isLoading: false, error: null });
            }
        } catch (error) {
            // Don't update state for aborted requests
            if (error instanceof Error && error.name === 'AbortError') {
                return;
            }

            setState({
                data: null,
                isLoading: false,
                error: error instanceof Error ? error.message : 'Unknown error',
            });
        }
    }, [url, options]);

    useEffect(() => {
        // AbortController for cleanup - prevents memory leaks & race conditions
        const abortController = new AbortController();

        fetchData(abortController);

        // Cleanup: abort any in-flight requests when component unmounts
        // or when URL changes
        return () => {
            abortController.abort();
        };
    }, [fetchData]);

    const refetch = useCallback(() => {
        fetchData();
    }, [fetchData]);

    return { ...state, refetch };
}

// Usage example:
// interface User {
//   id: number;
//   name: string;
// }
// 
// function UserList() {
//   const { data: users, isLoading, error, refetch } = useFetch<User[]>('/api/users');
//   
//   if (isLoading) return <Loading />;
//   if (error) return <Error message={error} />;
//   
//   return (
//     <>
//       <button onClick={refetch}>Refresh</button>
//       {users?.map(user => <UserCard key={user.id} user={user} />)}
//     </>
//   );
// }

export default useFetch;
