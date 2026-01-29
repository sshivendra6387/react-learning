'use client';

import { useState, useCallback } from 'react';
import {
    processTaskSync,
    submitTaskAsync,
    pollTaskUntilComplete,
    TaskResult,
    Task,
} from '@/services/taskService';
import styles from './styles.module.css';

// ===========================================
// RabbitMQ Demo Page
// ===========================================
// This page demonstrates two RabbitMQ patterns:
// 1. Sync RPC: Wait for result
// 2. Async Fire-and-Forget: Submit and poll

export default function RabbitMQPage() {
    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <h1>🐰 RabbitMQ Learning</h1>
                <p>Explore message queue patterns with Express.js backend</p>
            </header>

            <div className={styles.grid}>
                <SyncTaskSection />
                <AsyncTaskSection />
            </div>

            <footer className={styles.footer}>
                <p>
                    Make sure the backend is running: <code>cd rabbitmq-backend && npm run dev</code>
                </p>
                <p>
                    View queues at: <a href="http://localhost:15672" target="_blank" rel="noopener noreferrer">
                        RabbitMQ Management UI
                    </a>
                </p>
            </footer>
        </div>
    );
}

// ===========================================
// Pattern 1: Synchronous RPC
// ===========================================
function SyncTaskSection() {
    const [input, setInput] = useState('');
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState<TaskResult | null>(null);
    const [error, setError] = useState<string | null>(null);

    const handleSubmit = useCallback(async (e: React.FormEvent) => {
        e.preventDefault();
        if (!input.trim() || loading) return;

        setLoading(true);
        setResult(null);
        setError(null);

        try {
            const res = await processTaskSync(input.trim());
            setResult(res);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Unknown error');
        } finally {
            setLoading(false);
        }
    }, [input, loading]);

    return (
        <section className={styles.section}>
            <div className={styles.sectionHeader}>
                <h2>⚡ Sync Processing (RPC)</h2>
                <span className={styles.badge}>Wait for Result</span>
            </div>

            <p className={styles.description}>
                Sends a task to RabbitMQ and <strong>waits</strong> for the worker to process it.
                Uses reply-to queues and correlation IDs for the RPC pattern.
            </p>

            <form onSubmit={handleSubmit} className={styles.form}>
                <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Enter task data..."
                    className={styles.input}
                    disabled={loading}
                />
                <button type="submit" className={styles.button} disabled={loading || !input.trim()}>
                    {loading ? (
                        <>
                            <span className={styles.spinner}></span>
                            Processing...
                        </>
                    ) : (
                        'Process (Wait for Result)'
                    )}
                </button>
            </form>

            {error && (
                <div className={`${styles.resultBox} ${styles.error}`}>
                    <strong>Error:</strong> {error}
                </div>
            )}

            {result && (
                <div className={`${styles.resultBox} ${result.success ? styles.success : styles.error}`}>
                    <div className={styles.resultHeader}>
                        <span>{result.success ? '✅ Success' : '❌ Failed'}</span>
                        <code>ID: {result.taskId.slice(0, 8)}...</code>
                    </div>
                    <pre>{result.success ? result.result : result.error}</pre>
                </div>
            )}

            <div className={styles.codeBlock}>
                <h4>How it works:</h4>
                <pre>{`// Client sends request
POST /api/task/sync { data: "..." }

// Server waits for RabbitMQ reply
→ Publish to tasks_queue (with replyTo)
→ Worker processes task
→ Worker sends result to reply_queue
← Server receives result
← Return to client`}</pre>
            </div>
        </section>
    );
}

// ===========================================
// Pattern 2: Asynchronous Fire-and-Forget
// ===========================================
function AsyncTaskSection() {
    const [input, setInput] = useState('');
    const [submitting, setSubmitting] = useState(false);
    const [polling, setPolling] = useState(false);
    const [taskId, setTaskId] = useState<string | null>(null);
    const [task, setTask] = useState<Task | null>(null);
    const [error, setError] = useState<string | null>(null);

    const handleSubmit = useCallback(async (e: React.FormEvent) => {
        e.preventDefault();
        if (!input.trim() || submitting) return;

        setSubmitting(true);
        setTaskId(null);
        setTask(null);
        setError(null);

        try {
            // Submit task (returns immediately)
            const res = await submitTaskAsync(input.trim());
            setTaskId(res.taskId);
            setSubmitting(false);

            // Start polling for status
            setPolling(true);
            const completedTask = await pollTaskUntilComplete(
                res.taskId,
                (statusUpdate) => setTask(statusUpdate), // Update on each poll
                1000, // Poll every 1 second
                60    // Max 60 attempts
            );
            setTask(completedTask);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Unknown error');
        } finally {
            setSubmitting(false);
            setPolling(false);
        }
    }, [input, submitting]);

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'pending': return styles.pending;
            case 'processing': return styles.processing;
            case 'completed': return styles.success;
            case 'failed': return styles.error;
            default: return '';
        }
    };

    return (
        <section className={styles.section}>
            <div className={styles.sectionHeader}>
                <h2>🚀 Async Processing</h2>
                <span className={styles.badge}>Fire & Forget</span>
            </div>

            <p className={styles.description}>
                Submits a task and returns <strong>immediately</strong> with a task ID.
                Client polls for status updates until completion.
            </p>

            <form onSubmit={handleSubmit} className={styles.form}>
                <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Enter task data..."
                    className={styles.input}
                    disabled={submitting || polling}
                />
                <button
                    type="submit"
                    className={styles.button}
                    disabled={submitting || polling || !input.trim()}
                >
                    {submitting ? 'Submitting...' : polling ? 'Polling...' : 'Submit Task'}
                </button>
            </form>

            {error && (
                <div className={`${styles.resultBox} ${styles.error}`}>
                    <strong>Error:</strong> {error}
                </div>
            )}

            {taskId && (
                <div className={styles.statusTracker}>
                    <div className={styles.taskIdBadge}>
                        <span>Task ID:</span>
                        <code>{taskId.slice(0, 8)}...</code>
                    </div>

                    {task && (
                        <div className={styles.statusTimeline}>
                            <div className={`${styles.statusItem} ${task.status === 'pending' || task.status === 'processing' || task.status === 'completed' ? styles.active : ''}`}>
                                <span className={styles.statusDot}></span>
                                <span>Pending</span>
                            </div>
                            <div className={styles.statusLine}></div>
                            <div className={`${styles.statusItem} ${task.status === 'processing' || task.status === 'completed' ? styles.active : ''}`}>
                                <span className={`${styles.statusDot} ${task.status === 'processing' ? styles.pulsing : ''}`}></span>
                                <span>Processing</span>
                            </div>
                            <div className={styles.statusLine}></div>
                            <div className={`${styles.statusItem} ${task.status === 'completed' || task.status === 'failed' ? styles.active : ''}`}>
                                <span className={styles.statusDot}></span>
                                <span>{task.status === 'failed' ? 'Failed' : 'Completed'}</span>
                            </div>
                        </div>
                    )}

                    {task && (task.status === 'completed' || task.status === 'failed') && (
                        <div className={`${styles.resultBox} ${getStatusColor(task.status)}`}>
                            <div className={styles.resultHeader}>
                                <span>{task.status === 'completed' ? '✅ Completed' : '❌ Failed'}</span>
                            </div>
                            <pre>{task.result || task.error}</pre>
                        </div>
                    )}
                </div>
            )}

            <div className={styles.codeBlock}>
                <h4>How it works:</h4>
                <pre>{`// Client submits task
POST /api/task/async { data: "..." }
← Returns immediately: { taskId, status: "pending" }

// Worker processes in background
→ Publish to async_tasks_queue
→ Worker picks up task
→ Worker updates task store

// Client polls for status
GET /api/task/status/:id
← { status: "processing" }
← { status: "completed", result: "..." }`}</pre>
            </div>
        </section>
    );
}
