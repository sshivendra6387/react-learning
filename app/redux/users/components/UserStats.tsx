'use client';

import { useSelector } from 'react-redux';
import { selectUsers } from '@/redux/feature/user/userSlice';

/**
 * This component demonstrates reading from Redux state
 * WITHOUT dispatching any action or triggering a fetch.
 * 
 * It simply reads the cached/existing state from the store.
 */
const UserStats = () => {
    // Just reading from Redux state - NO dispatch, NO fetch
    const users = useSelector(selectUsers);

    // If no data in store yet, show nothing
    if (!users) {
        return (
            <div style={styles.container}>
                <p style={styles.noData}>⏳ No data in Redux store yet</p>
            </div>
        );
    }

    return (
        <div style={styles.container}>
            <h3 style={styles.title}>📊 Redux State Stats</h3>
            <p style={styles.subtitle}>Reading cached state (no dispatch)</p>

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
                ✅ This component uses <code style={styles.code}>useSelector(selectUsers)</code>
                to read existing state without triggering any API call.
            </p>
        </div>
    );
};

const styles: { [key: string]: React.CSSProperties } = {
    container: {
        background: 'rgba(102, 126, 234, 0.1)',
        border: '1px solid rgba(102, 126, 234, 0.3)',
        borderRadius: '16px',
        padding: '24px',
        marginBottom: '30px',
        maxWidth: '1200px',
        marginInline: 'auto',
    },
    title: {
        fontSize: '18px',
        fontWeight: '600',
        color: '#667eea',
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
        background: 'rgba(102, 126, 234, 0.1)',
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
        background: 'rgba(102, 126, 234, 0.2)',
        padding: '2px 6px',
        borderRadius: '4px',
        fontFamily: 'monospace',
        fontSize: '11px',
    },
};

export default UserStats;
