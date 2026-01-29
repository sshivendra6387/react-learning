/**
 * Interview Prep Dashboard Page
 */

import Link from 'next/link';

export default function InterviewPage() {
    const resources = [
        {
            title: 'Core Concepts Deep Dive',
            description: 'Comprehensive guide to React fundamentals, hooks, and advanced patterns',
            href: '/interview/concepts',
            icon: '📚',
        },
        {
            title: '50+ Interview Questions',
            description: 'Common senior React interview questions with detailed answers',
            href: '/interview/questions',
            icon: '❓',
        },
        {
            title: 'Quick Cheatsheet',
            description: 'One-page reference for interview day - all key concepts at a glance',
            href: '/interview/cheatsheet',
            icon: '📝',
        },
    ];

    const practicePages = [
        {
            title: 'Hooks Practice',
            description: 'Interactive examples of useState, useEffect, useReducer, and more',
            href: '/concepts/hooks',
            icon: '🪝',
        },
        {
            title: 'Performance Patterns',
            description: 'React.memo, useMemo, useCallback with live demos',
            href: '/concepts/performance',
            icon: '⚡',
        },
        {
            title: 'Design Patterns',
            description: 'HOC, Render Props, Compound Components, and more',
            href: '/concepts/patterns',
            icon: '🏗️',
        },
        {
            title: 'React 19 Features',
            description: 'useTransition, useDeferredValue, Server Components',
            href: '/concepts/react19',
            icon: '✨',
        },
    ];

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 py-12 px-4">
            <div className="max-w-4xl mx-auto">
                <header className="mb-12 text-center">
                    <h1 className="text-5xl font-bold text-white mb-4">
                        🎯 Interview Prep Hub
                    </h1>
                    <p className="text-xl text-gray-300">
                        Everything you need for your Infosys senior React interview
                    </p>
                </header>

                <section className="mb-12">
                    <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                        <span className="text-3xl">📖</span> Study Materials
                    </h2>
                    <div className="grid gap-4">
                        {resources.map((resource) => (
                            <Link
                                key={resource.title}
                                href={resource.href}
                                className="block p-6 bg-white/10 backdrop-blur-lg rounded-xl border border-white/20 hover:bg-white/20 transition-all"
                            >
                                <div className="flex items-start gap-4">
                                    <span className="text-4xl">{resource.icon}</span>
                                    <div>
                                        <h3 className="text-xl font-semibold text-white mb-1">
                                            {resource.title}
                                        </h3>
                                        <p className="text-gray-300">{resource.description}</p>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </section>

                <section className="mb-12">
                    <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                        <span className="text-3xl">💻</span> Practice Pages
                    </h2>
                    <div className="grid md:grid-cols-2 gap-4">
                        {practicePages.map((page) => (
                            <Link
                                key={page.title}
                                href={page.href}
                                className="block p-6 bg-white/10 backdrop-blur-lg rounded-xl border border-white/20 hover:bg-white/20 transition-all hover:scale-[1.02]"
                            >
                                <div className="flex items-start gap-4">
                                    <span className="text-3xl">{page.icon}</span>
                                    <div>
                                        <h3 className="text-lg font-semibold text-white mb-1">
                                            {page.title}
                                        </h3>
                                        <p className="text-gray-300 text-sm">{page.description}</p>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </section>

                <section className="text-center p-8 bg-white/5 rounded-2xl border border-white/10">
                    <h2 className="text-2xl font-bold text-white mb-4">
                        💪 You&apos;ve Got This!
                    </h2>
                    <p className="text-gray-300 mb-6">
                        With 5 years of experience and this preparation, you&apos;re ready to ace it.
                        Focus on communicating your thought process clearly.
                    </p>
                    <div className="flex justify-center gap-4 text-sm">
                        <div className="px-4 py-2 bg-green-500/20 text-green-300 rounded-lg">
                            ✓ Know your hooks
                        </div>
                        <div className="px-4 py-2 bg-blue-500/20 text-blue-300 rounded-lg">
                            ✓ Explain trade-offs
                        </div>
                        <div className="px-4 py-2 bg-purple-500/20 text-purple-300 rounded-lg">
                            ✓ Stay calm
                        </div>
                    </div>
                </section>
            </div>
        </div>
    );
}
