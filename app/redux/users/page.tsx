'use client';
import type { AppDispatch } from "@/redux/store"
import { useDispatch, useSelector } from "react-redux"
import { useEffect } from "react";
import {
    getUsers,
    getUserById,
    selectUsers,
    selectIsLoading,
    selectIsError,
    selectError,
    IUser
} from "@/redux/feature/user/userSlice";
import UserDetailModal from "./components/UserDetailModal";
import UserStats from "./components/UserStats";

const Page = () => {
    const dispatch = useDispatch<AppDispatch>();

    // Using memoized selectors (best practice)
    const users = useSelector(selectUsers);
    const isLoading = useSelector(selectIsLoading);
    const isError = useSelector(selectIsError);
    const error = useSelector(selectError);

    useEffect(() => {
        dispatch(getUsers());
    }, [dispatch]);

    // Handler for user card click
    const handleUserClick = (username: string) => {
        dispatch(getUserById(username));
    };

    if (isLoading) {
        return (
            <div style={styles.container}>
                <div style={styles.loader}>
                    <div style={styles.spinner} />
                    <p style={styles.loadingText}>Loading users...</p>
                </div>
            </div>
        )
    }

    if (isError) {
        return (
            <div style={styles.container}>
                <div style={styles.errorCard}>
                    <span style={styles.errorIcon}>⚠️</span>
                    <h2 style={styles.errorTitle}>Error</h2>
                    <p style={styles.errorMessage}>{error}</p>
                    <button
                        style={styles.retryButton}
                        onClick={() => dispatch(getUsers())}
                    >
                        Try Again
                    </button>
                </div>
            </div>
        )
    }

    return (
        <div style={styles.container}>
            {/* User Detail Modal - renders when selectedUser exists */}
            <UserDetailModal />

            <div style={styles.header}>
                <h1 style={styles.title}>GitHub Users</h1>
                <p style={styles.subtitle}>Click on a user to view details</p>
            </div>

            {/* Stats component - reads from Redux state without dispatching */}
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
                            <span style={styles.viewDetails}>
                                View Details →
                            </span>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    )
}

const styles: { [key: string]: React.CSSProperties } = {
    container: {
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)',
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
    },
    avatar: {
        width: '60px',
        height: '60px',
        borderRadius: '50%',
        objectFit: 'cover',
        border: '2px solid rgba(255, 255, 255, 0.2)',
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
        color: '#667eea',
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
        borderTopColor: '#667eea',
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
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white',
    },
}

export default Page