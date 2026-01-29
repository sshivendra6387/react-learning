'use client';
import { useDispatch, useSelector } from 'react-redux';
import type { AppDispatch } from '@/redux/store';
import {
    selectSelectedUser,
    selectIsLoadingUser,
    selectError,
    clearSelectedUser,
    IUserDetails
} from '@/redux/feature/user/userSlice';

const UserDetailModal = () => {
    const dispatch = useDispatch<AppDispatch>();
    const selectedUser = useSelector(selectSelectedUser);
    const isLoadingUser = useSelector(selectIsLoadingUser);
    const error = useSelector(selectError);

    // Don't render if no user selected and not loading
    if (!selectedUser && !isLoadingUser) {
        return null;
    }

    const handleClose = () => {
        dispatch(clearSelectedUser());
    };

    const handleBackdropClick = (e: React.MouseEvent) => {
        if (e.target === e.currentTarget) {
            handleClose();
        }
    };

    return (
        <div style={styles.backdrop} onClick={handleBackdropClick}>
            <div style={styles.modal}>
                {/* Close button */}
                <button style={styles.closeButton} onClick={handleClose}>
                    ✕
                </button>

                {/* Loading state */}
                {isLoadingUser && (
                    <div style={styles.loadingContainer}>
                        <div style={styles.spinner} />
                        <p style={styles.loadingText}>Loading user details...</p>
                    </div>
                )}

                {/* Error state */}
                {error && !isLoadingUser && (
                    <div style={styles.errorContainer}>
                        <span style={styles.errorIcon}>⚠️</span>
                        <p style={styles.errorText}>{error}</p>
                    </div>
                )}

                {/* User details */}
                {selectedUser && !isLoadingUser && (
                    <UserDetails user={selectedUser} />
                )}
            </div>
        </div>
    );
};

// Separate component for user details (clean separation)
const UserDetails = ({ user }: { user: IUserDetails }) => {
    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    };

    return (
        <>
            {/* Header with avatar and name */}
            <div style={styles.header}>
                <img
                    src={user.avatar_url}
                    alt={user.login}
                    style={styles.avatar}
                />
                <div style={styles.headerInfo}>
                    <h2 style={styles.name}>{user.name || user.login}</h2>
                    <p style={styles.username}>@{user.login}</p>
                </div>
            </div>

            {/* Bio */}
            {user.bio && (
                <p style={styles.bio}>{user.bio}</p>
            )}

            {/* Stats grid */}
            <div style={styles.statsGrid}>
                <div style={styles.statItem}>
                    <span style={styles.statValue}>{user.public_repos}</span>
                    <span style={styles.statLabel}>Repos</span>
                </div>
                <div style={styles.statItem}>
                    <span style={styles.statValue}>{user.followers}</span>
                    <span style={styles.statLabel}>Followers</span>
                </div>
                <div style={styles.statItem}>
                    <span style={styles.statValue}>{user.following}</span>
                    <span style={styles.statLabel}>Following</span>
                </div>
            </div>

            {/* Details list */}
            <div style={styles.detailsList}>
                {user.location && (
                    <div style={styles.detailItem}>
                        <span style={styles.detailIcon}>📍</span>
                        <span style={styles.detailText}>{user.location}</span>
                    </div>
                )}
                {user.company && (
                    <div style={styles.detailItem}>
                        <span style={styles.detailIcon}>🏢</span>
                        <span style={styles.detailText}>{user.company}</span>
                    </div>
                )}
                {user.blog && (
                    <div style={styles.detailItem}>
                        <span style={styles.detailIcon}>🔗</span>
                        <a
                            href={user.blog.startsWith('http') ? user.blog : `https://${user.blog}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            style={styles.detailLink}
                        >
                            {user.blog}
                        </a>
                    </div>
                )}
                {user.email && (
                    <div style={styles.detailItem}>
                        <span style={styles.detailIcon}>📧</span>
                        <a href={`mailto:${user.email}`} style={styles.detailLink}>
                            {user.email}
                        </a>
                    </div>
                )}
                <div style={styles.detailItem}>
                    <span style={styles.detailIcon}>📅</span>
                    <span style={styles.detailText}>Joined {formatDate(user.created_at)}</span>
                </div>
            </div>

            {/* View on GitHub button */}
            <a
                href={user.html_url}
                target="_blank"
                rel="noopener noreferrer"
                style={styles.githubButton}
            >
                View on GitHub →
            </a>
        </>
    );
};

const styles: { [key: string]: React.CSSProperties } = {
    backdrop: {
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: 'rgba(0, 0, 0, 0.7)',
        backdropFilter: 'blur(4px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1000,
        padding: '20px',
    },
    modal: {
        background: 'linear-gradient(145deg, rgba(30, 30, 50, 0.95), rgba(20, 20, 40, 0.95))',
        borderRadius: '24px',
        padding: '32px',
        maxWidth: '450px',
        width: '100%',
        position: 'relative',
        border: '1px solid rgba(255, 255, 255, 0.1)',
        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
        maxHeight: '90vh',
        overflowY: 'auto',
    },
    closeButton: {
        position: 'absolute',
        top: '16px',
        right: '16px',
        background: 'rgba(255, 255, 255, 0.1)',
        border: 'none',
        color: 'rgba(255, 255, 255, 0.7)',
        width: '36px',
        height: '36px',
        borderRadius: '50%',
        fontSize: '16px',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
    },
    loadingContainer: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        padding: '40px 0',
    },
    spinner: {
        width: '40px',
        height: '40px',
        border: '3px solid rgba(255, 255, 255, 0.1)',
        borderTopColor: '#667eea',
        borderRadius: '50%',
        animation: 'spin 1s linear infinite',
    },
    loadingText: {
        color: 'rgba(255, 255, 255, 0.7)',
        marginTop: '16px',
        fontSize: '14px',
    },
    errorContainer: {
        textAlign: 'center',
        padding: '40px 0',
    },
    errorIcon: {
        fontSize: '40px',
        display: 'block',
        marginBottom: '12px',
    },
    errorText: {
        color: '#ff6b6b',
        fontSize: '14px',
        margin: 0,
    },
    header: {
        display: 'flex',
        alignItems: 'center',
        gap: '16px',
        marginBottom: '20px',
    },
    avatar: {
        width: '80px',
        height: '80px',
        borderRadius: '50%',
        border: '3px solid rgba(102, 126, 234, 0.5)',
    },
    headerInfo: {
        flex: 1,
    },
    name: {
        fontSize: '24px',
        fontWeight: '700',
        color: '#ffffff',
        margin: '0 0 4px 0',
    },
    username: {
        fontSize: '14px',
        color: 'rgba(255, 255, 255, 0.5)',
        margin: 0,
    },
    bio: {
        fontSize: '14px',
        color: 'rgba(255, 255, 255, 0.8)',
        lineHeight: '1.6',
        margin: '0 0 24px 0',
        padding: '16px',
        background: 'rgba(255, 255, 255, 0.05)',
        borderRadius: '12px',
    },
    statsGrid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gap: '12px',
        marginBottom: '24px',
    },
    statItem: {
        background: 'rgba(255, 255, 255, 0.05)',
        borderRadius: '12px',
        padding: '16px',
        textAlign: 'center',
    },
    statValue: {
        display: 'block',
        fontSize: '24px',
        fontWeight: '700',
        color: '#667eea',
    },
    statLabel: {
        display: 'block',
        fontSize: '12px',
        color: 'rgba(255, 255, 255, 0.5)',
        marginTop: '4px',
        textTransform: 'uppercase',
        letterSpacing: '1px',
    },
    detailsList: {
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
        marginBottom: '24px',
    },
    detailItem: {
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
    },
    detailIcon: {
        fontSize: '16px',
    },
    detailText: {
        fontSize: '14px',
        color: 'rgba(255, 255, 255, 0.8)',
    },
    detailLink: {
        fontSize: '14px',
        color: '#667eea',
        textDecoration: 'none',
    },
    githubButton: {
        display: 'block',
        width: '100%',
        padding: '14px',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white',
        textAlign: 'center',
        borderRadius: '12px',
        textDecoration: 'none',
        fontWeight: '600',
        fontSize: '14px',
    },
};

export default UserDetailModal;
