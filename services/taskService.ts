// ===========================================
// Task Service - RabbitMQ API Layer
// ===========================================
// Service layer for interacting with the RabbitMQ backend.

const API_URL = process.env.NEXT_PUBLIC_RABBITMQ_API_URL || 'http://localhost:4000';

// ===========================================
// Types
// ===========================================

export interface TaskResult {
    taskId: string;
    success: boolean;
    result?: string;
    error?: string;
}

export interface Task {
    id: string;
    type: 'sync' | 'async';
    data: string;
    status: 'pending' | 'processing' | 'completed' | 'failed';
    result?: string;
    error?: string;
    createdAt: string;
    completedAt?: string;
}

export interface AsyncTaskResponse {
    taskId: string;
    status: string;
    message: string;
}

// ===========================================
// API Functions
// ===========================================

/**
 * Process a task synchronously (wait for result)
 * Uses RabbitMQ RPC pattern under the hood
 */
export async function processTaskSync(data: string): Promise<TaskResult> {
    const response = await fetch(`${API_URL}/api/task/sync`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ data }),
    });

    if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
    }

    return response.json();
}

/**
 * Submit a task for async processing (fire and forget)
 * Returns immediately with task ID
 */
export async function submitTaskAsync(data: string): Promise<AsyncTaskResponse> {
    const response = await fetch(`${API_URL}/api/task/async`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ data }),
    });

    if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
    }

    return response.json();
}

/**
 * Get the status of an async task
 */
export async function getTaskStatus(taskId: string): Promise<Task> {
    const response = await fetch(`${API_URL}/api/task/status/${taskId}`);

    if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
    }

    return response.json();
}

/**
 * Get all tasks (for debugging)
 */
export async function getAllTasks(): Promise<Task[]> {
    const response = await fetch(`${API_URL}/api/task/all`);

    if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
    }

    return response.json();
}

/**
 * Poll for task completion
 * Useful for async tasks - polls until task is completed or failed
 */
export async function pollTaskUntilComplete(
    taskId: string,
    onStatusUpdate?: (task: Task) => void,
    intervalMs = 1000,
    maxAttempts = 60
): Promise<Task> {
    let attempts = 0;

    while (attempts < maxAttempts) {
        const task = await getTaskStatus(taskId);

        if (onStatusUpdate) {
            onStatusUpdate(task);
        }

        if (task.status === 'completed' || task.status === 'failed') {
            return task;
        }

        await new Promise(resolve => setTimeout(resolve, intervalMs));
        attempts++;
    }

    throw new Error('Polling timeout: Task did not complete within expected time');
}
