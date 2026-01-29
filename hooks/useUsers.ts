import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
    getUsers,
    getUserByUsername,
    createUser,
    deleteUser,
    userKeys,
    IUser,
    IUserDetails,
    CreateUserPayload
} from '@/services/userService';

// ===========================================
// useUsers Hook - Fetch all users
// ===========================================

interface UseUsersOptions {
    enabled?: boolean;
}

export const useUsers = (options?: UseUsersOptions) => {
    return useQuery<IUser[], Error>({
        queryKey: userKeys.lists(),
        queryFn: getUsers,
        enabled: options?.enabled ?? true,
    });
};

// ===========================================
// useUser Hook - Fetch single user by username
// ===========================================

interface UseUserOptions {
    enabled?: boolean;
}

export const useUser = (username: string | null, options?: UseUserOptions) => {
    return useQuery<IUserDetails, Error>({
        queryKey: userKeys.detail(username ?? ''),
        queryFn: () => getUserByUsername(username!),
        // Only fetch when username is provided
        enabled: !!username && (options?.enabled ?? true),
    });
};

// ===========================================
// useCreateUser Hook - Optimistic Create
// ===========================================

export const useCreateUser = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: createUser,

        // ✅ OPTIMISTIC UPDATE: Runs BEFORE the mutation
        onMutate: async (newUserPayload: CreateUserPayload) => {
            console.log('onMutate createUser')
            // 1. Cancel any outgoing refetches (so they don't overwrite our optimistic update)
            await queryClient.cancelQueries({ queryKey: userKeys.lists() });

            // 2. Snapshot the previous value (for rollback)
            const previousUsers = queryClient.getQueryData<IUser[]>(userKeys.lists());

            // 3. Optimistically update the cache with temp data
            const tempUser: IUser = {
                id: Date.now(), // Temporary ID
                login: newUserPayload.login,
                node_id: `temp_${Date.now()}`,
                avatar_url: newUserPayload.avatar_url || `https://api.dicebear.com/7.x/initials/svg?seed=${newUserPayload.login}`,
                gravatar_id: '',
                url: '',
                html_url: '',
            };

            queryClient.setQueryData<IUser[]>(userKeys.lists(), (old) => {
                return old ? [...old, tempUser] : [tempUser];
            });

            // 4. Return context with snapshot for rollback
            return { previousUsers, tempUser };
        },

        // ✅ ON SUCCESS: Replace temp user with real server data
        onSuccess: (serverUser, _variables, context) => {
            queryClient.setQueryData<IUser[]>(userKeys.lists(), (old) => {
                if (!old) return [serverUser];
                // Replace temp user with server response
                return old.map(user =>
                    user.id === context?.tempUser.id ? serverUser : user
                );
            });
        },

        // ❌ ON ERROR: Rollback to previous state
        onError: (_error, _variables, context) => {
            if (context?.previousUsers) {
                queryClient.setQueryData(userKeys.lists(), context.previousUsers);
            }
        },

        // 🔄 ALWAYS: Refetch after mutation settles (success or error)
        onSettled: () => {
            // Invalidate to ensure we have fresh data
            // (In real app, this syncs with server)
            // queryClient.invalidateQueries({ queryKey: userKeys.lists() });
        },
    });
};

// ===========================================
// useDeleteUser Hook - Optimistic Delete
// ===========================================

export const useDeleteUser = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: deleteUser,

        // ✅ OPTIMISTIC UPDATE: Remove user immediately
        onMutate: async (userId: number) => {
            // 1. Cancel outgoing refetches
            await queryClient.cancelQueries({ queryKey: userKeys.lists() });

            // 2. Snapshot for rollback
            const previousUsers = queryClient.getQueryData<IUser[]>(userKeys.lists());

            // 3. Optimistically remove the user
            queryClient.setQueryData<IUser[]>(userKeys.lists(), (old) => {
                return old ? old.filter(user => user.id !== userId) : [];
            });

            // 4. Return context for rollback
            return { previousUsers };
        },

        // ❌ ON ERROR: Rollback
        onError: (_error, _variables, context) => {
            if (context?.previousUsers) {
                queryClient.setQueryData(userKeys.lists(), context.previousUsers);
            }
        },

        // 🔄 ALWAYS: Refetch
        onSettled: () => {
            queryClient.invalidateQueries({ queryKey: userKeys.lists() });
        },
    });
};

// Re-export types for convenience
export type { IUser, IUserDetails, CreateUserPayload };

