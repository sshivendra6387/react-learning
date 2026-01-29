// ===========================================
// User Service - API Layer
// ===========================================
// This is a pure service layer with no React dependencies.
// It handles all API calls related to users.

const API_URL = 'https://api.github.com/users';

// Types
export interface IUser {
    login: string;
    id: number;
    node_id: string;
    avatar_url: string;
    gravatar_id: string;
    url: string;
    html_url: string;
}

export interface IUserDetails extends IUser {
    name: string | null;
    company: string | null;
    blog: string;
    location: string | null;
    email: string | null;
    bio: string | null;
    public_repos: number;
    followers: number;
    following: number;
    created_at: string;
}

// ===========================================
// API Functions
// ===========================================

/**
 * Fetch all users from GitHub API
 */
export const getUsers = async (): Promise<IUser[]> => {
    const response = await fetch(API_URL);

    if (!response.ok) {
        throw new Error('Failed to fetch users');
    }

    return response.json();
};

/**
 * Fetch a single user by username
 */
export const getUserByUsername = async (username: string): Promise<IUserDetails> => {
    const response = await fetch(`${API_URL}/${username}`);

    if (!response.ok) {
        throw new Error(`Failed to fetch user: ${username}`);
    }

    return response.json();
};

// ===========================================
// Query Keys (for cache management)
// ===========================================
// Using a factory pattern for query keys is a best practice

export const userKeys = {
    all: ['users'] as const,                                            // ['users']
    lists: () => [...userKeys.all, 'list'] as const,                    // ['users', 'list']
    list: (filters: string) => [...userKeys.lists(), filters] as const, // ['users', 'list', 'active']
    details: () => [...userKeys.all, 'detail'] as const,                // ['users', 'detail']
    detail: (username: string) => [...userKeys.details(), username] as const, // ['users', 'detail', 'mojombo']
};

// ===========================================
// Mutation Types
// ===========================================

export interface CreateUserPayload {
    login: string;
    avatar_url?: string;
}

// ===========================================
// Mutation Functions (Create, Delete)
// ===========================================

/**
 * Create a new user
 * Note: In real app, this would call the API
 */
export const createUser = async (payload: CreateUserPayload): Promise<IUser> => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));

    // In real app:
    // const response = await fetch(API_URL, {
    //     method: 'POST',
    //     headers: { 'Content-Type': 'application/json' },
    //     body: JSON.stringify(payload)
    // });
    // return response.json();

    // Since we don't have API, return payload with generated data
    const newUser: IUser = {
        id: Date.now(), // Generate unique ID
        login: payload.login,
        node_id: `temp_${Date.now()}`,
        avatar_url: payload.avatar_url || `https://api.dicebear.com/7.x/initials/svg?seed=${payload.login}`,
        gravatar_id: '',
        url: `https://api.github.com/users/${payload.login}`,
        html_url: `https://github.com/${payload.login}`,
    };

    return newUser;
};

/**
 * Delete a user by ID
 * Note: In real app, this would call the API
 */
export const deleteUser = async (userId: number): Promise<number> => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));

    // In real app:
    // await fetch(`${API_URL}/${userId}`, { method: 'DELETE' });

    // Return the deleted user ID for cache update
    return userId;
};

