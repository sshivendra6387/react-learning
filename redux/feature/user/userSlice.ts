import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit"
import { RootState } from "@/redux/store"

// Basic user interface from list API
export interface IUser {
    login: string
    id: number
    node_id: string
    avatar_url: string
    gravatar_id: string
    url: string
    html_url: string
}

// Extended user interface from single user API
export interface IUserDetails extends IUser {
    name: string | null
    company: string | null
    blog: string
    location: string | null
    email: string | null
    bio: string | null
    public_repos: number
    followers: number
    following: number
    created_at: string
}

interface CurrentState {
    users: IUser[] | null;
    selectedUser: IUserDetails | null;
    isLoading: boolean;
    isLoadingUser: boolean;
    isError: boolean;
    error: string | null;
}

const initialState: CurrentState = {
    users: null,
    selectedUser: null,
    isLoading: false,
    isLoadingUser: false,
    isError: false,
    error: null
}

const API_URL = 'https://api.github.com/users';

// Async thunk to fetch all users
export const getUsers = createAsyncThunk<IUser[], void, { rejectValue: string }>(
    'users/getUsers',
    async (_, { rejectWithValue }) => {
        try {
            const response = await fetch(API_URL);
            if (!response.ok) {
                return rejectWithValue('Failed to fetch users');
            }
            const users: IUser[] = await response.json();
            return users;
        } catch (error) {
            return rejectWithValue('Failed to fetch users');
        }
    }
)

// Async thunk to fetch single user by username
export const getUserById = createAsyncThunk<IUserDetails, string, { rejectValue: string }>(
    'users/getUserById',
    async (username, { rejectWithValue }) => {
        try {
            const response = await fetch(`${API_URL}/${username}`);
            if (!response.ok) {
                return rejectWithValue(`Failed to fetch user: ${username}`);
            }
            const user: IUserDetails = await response.json();
            return user;
        } catch (error) {
            return rejectWithValue(`Failed to fetch user: ${username}`);
        }
    }
)

const userSlice = createSlice({
    name: 'Users',
    initialState: initialState,
    reducers: {
        // Sync action to clear selected user (close modal)
        clearSelectedUser: (state) => {
            state.selectedUser = null;
            state.isLoadingUser = false;
            state.error = null;
        }
    },
    extraReducers: (builder) => {
        builder
            // getUsers cases
            .addCase(getUsers.pending, (state) => {
                state.isLoading = true;
                state.isError = false;
                state.error = null;
            })
            .addCase(getUsers.fulfilled, (state, action: PayloadAction<IUser[]>) => {
                state.isLoading = false;
                state.users = action.payload;
            })
            .addCase(getUsers.rejected, (state, action) => {
                state.isLoading = false;
                state.users = null;
                state.isError = true;
                state.error = action.payload!;
            })
            // getUserById cases
            .addCase(getUserById.pending, (state) => {
                state.isLoadingUser = true;
                state.isError = false;
                state.error = null;
            })
            .addCase(getUserById.fulfilled, (state, action: PayloadAction<IUserDetails>) => {
                state.isLoadingUser = false;
                state.selectedUser = action.payload;
            })
            .addCase(getUserById.rejected, (state, action) => {
                state.isLoadingUser = false;
                state.selectedUser = null;
                state.isError = true;
                state.error = action.payload!;
            })
    }
})

// Export sync actions
export const { clearSelectedUser } = userSlice.actions;

// Memoized selectors (best practice for accessing state)
export const selectUsers = (state: RootState) => state.users.users;
export const selectSelectedUser = (state: RootState) => state.users.selectedUser;
export const selectIsLoading = (state: RootState) => state.users.isLoading;
export const selectIsLoadingUser = (state: RootState) => state.users.isLoadingUser;
export const selectError = (state: RootState) => state.users.error;
export const selectIsError = (state: RootState) => state.users.isError;

const userReducer = userSlice.reducer;
export default userReducer;