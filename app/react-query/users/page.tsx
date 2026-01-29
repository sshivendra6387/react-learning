'use client';

import { useState } from 'react';
import { useUsers, useCreateUser, useDeleteUser, IUser } from '@/hooks/useUsers';
import UserDetailModal from './components/UserDetailModal';
import UserStats from './components/UserStats';

const Page = () => {
    // Local state for selected user and new user form
    const [selectedUsername, setSelectedUsername] = useState<string | null>(null);
    const [newUsername, setNewUsername] = useState('');
    const [showAddForm, setShowAddForm] = useState(false);

    // Query and Mutation hooks
    const { data: users, isLoading, isError, error, refetch } = useUsers();
    const createUserMutation = useCreateUser();
    const deleteUserMutation = useDeleteUser();

    // Handler for user card click
    const handleUserClick = (username: string) => {
        setSelectedUsername(username);
    };

    // Handler for closing modal
    const handleCloseModal = () => {
        setSelectedUsername(null);
    };

    // Handler for adding a new user (optimistic)
    const handleAddUser = (e: React.FormEvent) => {
        e.preventDefault();
        if (!newUsername.trim()) return;

        createUserMutation.mutate(
            { login: newUsername.trim() },
            {
                onSuccess: () => {
                    setNewUsername('');
                    setShowAddForm(false);
                },
            }
        );
    };

    // Handler for deleting a user (optimistic)
    const handleDeleteUser = (e: React.MouseEvent, userId: number) => {
        e.stopPropagation(); // Prevent card click
        deleteUserMutation.mutate(userId);
    };

    if (isLoading) {
        return (
            <div style={styles.container}>
                <div style={styles.loader}>
                    <div style={styles.spinner} />
                    <p style={styles.loadingText}>Loading users...</p>
                </div>
            </div>
        );
    }

    if (isError) {
        return (
            <div style={styles.container}>
                <div style={styles.errorCard}>
                    <span style={styles.errorIcon}>⚠️</span>
                    <h2 style={styles.errorTitle}>Error</h2>
                    <p style={styles.errorMessage}>{error?.message}</p>
                    <button style={styles.retryButton} onClick={() => refetch()}>
                        Try Again
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div style={styles.container}>
            {/* User Detail Modal */}
            <UserDetailModal username={selectedUsername} onClose={handleCloseModal} />

            <div style={styles.header}>
                <h1 style={styles.title}>GitHub Users</h1>
                <p style={styles.subtitle}>Fetched with React Query + Optimistic Updates</p>
                <div style={styles.badgeRow}>
                    <div style={styles.badge}>
                        <span style={styles.badgeIcon}>⚡</span>
                        <span>Cached & Auto-Refreshed</span>
                    </div>
                    <button
                        style={styles.addButton}
                        onClick={() => setShowAddForm(!showAddForm)}
                    >
                        {showAddForm ? '✕ Cancel' : '➕ Add User'}
                    </button>
                </div>
            </div>

            {/* Add User Form */}
            {showAddForm && (
                <form style={styles.addForm} onSubmit={handleAddUser}>
                    <input
                        type="text"
                        placeholder="Enter username..."
                        value={newUsername}
                        onChange={(e) => setNewUsername(e.target.value)}
                        style={styles.input}
                        autoFocus
                    />
                    <button
                        type="submit"
                        style={styles.submitButton}
                        disabled={createUserMutation.isPending}
                    >
                        {createUserMutation.isPending ? '⏳ Adding...' : '✓ Add User'}
                    </button>
                </form>
            )}

            {/* Stats component - reads from cache without fetching */}
            <UserStats />

            <ul style={styles.userList}>
                {users?.map((user: IUser) => (
                    <li
                        key={user.id}
                        style={styles.userCard}
                        onClick={() => handleUserClick(user.login)}
                    >
                        <img
                            src={user.avatar_url}
                            alt={user.login}
                            style={styles.avatar}
                        />
                        <div style={styles.userInfo}>
                            <h3 style={styles.userName}>{user.login}</h3>
                            <span style={styles.viewDetails}>View Details →</span>
                        </div>
                        {/* Delete button */}
                        <button
                            style={styles.deleteButton}
                            onClick={(e) => handleDeleteUser(e, user.id)}
                            disabled={deleteUserMutation.isPending}
                            title="Delete user"
                        >
                            🗑️
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
};

const styles: { [key: string]: React.CSSProperties } = {
    container: {
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #0f172a 100%)',
        padding: '40px 20px',
    },
    header: {
        textAlign: 'center',
        marginBottom: '40px',
    },
    title: {
        fontSize: '32px',
        fontWeight: '700',
        color: '#ffffff',
        margin: '0 0 8px 0',
    },
    subtitle: {
        fontSize: '14px',
        color: 'rgba(255, 255, 255, 0.5)',
        textTransform: 'uppercase',
        letterSpacing: '2px',
        margin: '0 0 16px 0',
    },
    badgeRow: {
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        gap: '16px',
        flexWrap: 'wrap',
    },
    badge: {
        display: 'inline-flex',
        alignItems: 'center',
        gap: '8px',
        background: 'rgba(16, 185, 129, 0.1)',
        border: '1px solid rgba(16, 185, 129, 0.3)',
        borderRadius: '20px',
        padding: '8px 16px',
        fontSize: '12px',
        color: '#10b981',
    },
    badgeIcon: {
        fontSize: '14px',
    },
    addButton: {
        padding: '8px 16px',
        fontSize: '14px',
        fontWeight: '600',
        border: 'none',
        borderRadius: '20px',
        cursor: 'pointer',
        background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
        color: 'white',
    },
    addForm: {
        display: 'flex',
        justifyContent: 'center',
        gap: '12px',
        marginBottom: '30px',
        maxWidth: '500px',
        marginInline: 'auto',
    },
    input: {
        flex: 1,
        padding: '12px 16px',
        fontSize: '14px',
        border: '1px solid rgba(255, 255, 255, 0.2)',
        borderRadius: '8px',
        background: 'rgba(255, 255, 255, 0.05)',
        color: 'white',
        outline: 'none',
    },
    submitButton: {
        padding: '12px 24px',
        fontSize: '14px',
        fontWeight: '600',
        border: 'none',
        borderRadius: '8px',
        cursor: 'pointer',
        background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
        color: 'white',
    },
    userList: {
        listStyle: 'none',
        padding: 0,
        margin: 0,
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
        gap: '20px',
        maxWidth: '1200px',
        marginInline: 'auto',
    },
    userCard: {
        background: 'rgba(255, 255, 255, 0.05)',
        backdropFilter: 'blur(10px)',
        borderRadius: '16px',
        padding: '20px',
        display: 'flex',
        alignItems: 'center',
        gap: '16px',
        border: '1px solid rgba(255, 255, 255, 0.1)',
        transition: 'transform 0.2s ease, box-shadow 0.2s ease',
        cursor: 'pointer',
        position: 'relative',
    },
    avatar: {
        width: '60px',
        height: '60px',
        borderRadius: '50%',
        objectFit: 'cover',
        border: '2px solid rgba(16, 185, 129, 0.3)',
    },
    userInfo: {
        flex: 1,
    },
    userName: {
        fontSize: '18px',
        fontWeight: '600',
        color: '#ffffff',
        margin: '0 0 8px 0',
    },
    viewDetails: {
        fontSize: '14px',
        color: '#10b981',
    },
    deleteButton: {
        padding: '8px',
        fontSize: '16px',
        border: 'none',
        borderRadius: '8px',
        cursor: 'pointer',
        background: 'rgba(255, 107, 107, 0.2)',
        transition: 'background 0.2s ease',
    },
    loader: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '100vh',
    },
    spinner: {
        width: '48px',
        height: '48px',
        border: '4px solid rgba(255, 255, 255, 0.1)',
        borderTopColor: '#10b981',
        borderRadius: '50%',
        animation: 'spin 1s linear infinite',
    },
    loadingText: {
        marginTop: '16px',
        color: 'rgba(255, 255, 255, 0.7)',
        fontSize: '16px',
    },
    errorCard: {
        background: 'rgba(255, 107, 107, 0.1)',
        backdropFilter: 'blur(10px)',
        borderRadius: '16px',
        padding: '40px',
        textAlign: 'center',
        border: '1px solid rgba(255, 107, 107, 0.3)',
        maxWidth: '400px',
        margin: '100px auto',
    },
    errorIcon: {
        fontSize: '48px',
        display: 'block',
        marginBottom: '16px',
    },
    errorTitle: {
        fontSize: '24px',
        fontWeight: '700',
        color: '#ff6b6b',
        margin: '0 0 8px 0',
    },
    errorMessage: {
        fontSize: '14px',
        color: 'rgba(255, 255, 255, 0.7)',
        margin: '0 0 24px 0',
    },
    retryButton: {
        padding: '12px 24px',
        fontSize: '14px',
        fontWeight: '600',
        border: 'none',
        borderRadius: '8px',
        cursor: 'pointer',
        background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
        color: 'white',
    },
};

export default Page;
