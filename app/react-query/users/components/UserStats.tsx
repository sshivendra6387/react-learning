'use client';

import { useUsers } from '@/hooks/useUsers';

/**
 * SENIOR-LEVEL APPROACH:
 * 
 * This component uses the SAME useUsers() hook as the parent.
 * React Query automatically deduplicates queries with the same key.
 * 
 * Benefits:
 * - Reactive: re-renders when cache updates
 * - No duplicate fetch: uses cached data if fresh
 * - Type-safe: uses typed hook
 * - Consistent pattern across app
 */
const UserStats = () => {
    // Same hook as parent - React Query handles caching automatically
    // If data is cached and fresh, NO network request is made!
    const { data: users } = useUsers();

    // If no data in cache yet, show nothing
    if (!users) {
        return (
            <div style={styles.container}>
                <p style={styles.noData}>⏳ No data in React Query cache yet</p>
            </div>
        );
    }

    return (
        <div style={styles.container}>
            <h3 style={styles.title}>📊 React Query Cache Stats</h3>
            <p style={styles.subtitle}>Using same useUsers() hook (no extra fetch)</p>

            <div style={styles.statsGrid}>
                <div style={styles.statCard}>
                    <span style={styles.statValue}>{users.length}</span>
                    <span style={styles.statLabel}>Total Users</span>
                </div>
                <div style={styles.statCard}>
                    <span style={styles.statValue}>{users[0]?.login || '-'}</span>
                    <span style={styles.statLabel}>First User</span>
                </div>
                <div style={styles.statCard}>
                    <span style={styles.statValue}>{users[users.length - 1]?.login || '-'}</span>
                    <span style={styles.statLabel}>Last User</span>
                </div>
            </div>

            <p style={styles.info}>
                ✅ This uses <code style={styles.code}>useUsers()</code> hook.
                React Query dedupes queries automatically - no extra network request!
            </p>
        </div>
    );
};

const styles: { [key: string]: React.CSSProperties } = {
    container: {
        background: 'rgba(16, 185, 129, 0.1)',
        border: '1px solid rgba(16, 185, 129, 0.3)',
        borderRadius: '16px',
        padding: '24px',
        marginBottom: '30px',
        maxWidth: '1200px',
        marginInline: 'auto',
    },
    title: {
        fontSize: '18px',
        fontWeight: '600',
        color: '#10b981',
        margin: '0 0 4px 0',
    },
    subtitle: {
        fontSize: '12px',
        color: 'rgba(255, 255, 255, 0.5)',
        margin: '0 0 20px 0',
    },
    noData: {
        color: 'rgba(255, 255, 255, 0.5)',
        margin: 0,
        textAlign: 'center',
    },
    statsGrid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gap: '16px',
        marginBottom: '16px',
    },
    statCard: {
        background: 'rgba(16, 185, 129, 0.1)',
        borderRadius: '12px',
        padding: '16px',
        textAlign: 'center',
    },
    statValue: {
        display: 'block',
        fontSize: '20px',
        fontWeight: '700',
        color: '#ffffff',
    },
    statLabel: {
        display: 'block',
        fontSize: '11px',
        color: 'rgba(255, 255, 255, 0.5)',
        marginTop: '4px',
        textTransform: 'uppercase',
    },
    info: {
        fontSize: '12px',
        color: 'rgba(255, 255, 255, 0.6)',
        margin: 0,
        lineHeight: '1.6',
    },
    code: {
        background: 'rgba(16, 185, 129, 0.2)',
        padding: '2px 6px',
        borderRadius: '4px',
        fontFamily: 'monospace',
        fontSize: '11px',
    },
};

export default UserStats;
