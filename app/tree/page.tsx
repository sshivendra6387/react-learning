/**
 * Interactive Learning Tree Page
 * 
 * Navigate React concepts through a binary tree structure
 */

import { LearningTree } from '@/components/features/LearningTree';
import { reactLearningTree } from '@/data/learningTree';
import Link from 'next/link';

export default function TreePage() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-900 via-slate-900 to-gray-900">
            {/* Header */}
            <header className="border-b border-white/10 bg-black/20 backdrop-blur-sm sticky top-0 z-40">
                <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
                    <Link href="/" className="text-white font-bold text-xl hover:text-blue-400 transition-colors">
                        ← React Learning Deep
                    </Link>
                    <div className="text-gray-400 text-sm">
                        Click on <span className="text-green-400">green nodes</span> to learn
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="py-12 px-4">
                <div className="max-w-7xl mx-auto">
                    {/* Title Section */}
                    <div className="text-center mb-12">
                        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
                            🌳 React Learning Tree
                        </h1>
                        <p className="text-xl text-gray-400 max-w-2xl mx-auto">
                            Navigate React concepts through this interactive tree.
                            Click on any <span className="text-green-400 font-semibold">leaf node</span> to learn about that topic.
                        </p>
                    </div>

                    {/* Instructions */}
                    <div className="bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 p-6 mb-8 max-w-2xl mx-auto">
                        <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                            <span>📖</span> How to Use
                        </h2>
                        <ul className="space-y-2 text-gray-300">
                            <li className="flex items-start gap-2">
                                <span className="text-blue-400">1.</span>
                                <span>Start from the <strong>root</strong> (React) and explore branches</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <span className="text-blue-400">2.</span>
                                <span>Click on <span className="text-green-400">green leaf nodes</span> to open detailed explanations</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <span className="text-blue-400">3.</span>
                                <span><span className="text-purple-400">Purple nodes</span> link to interactive demo pages</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <span className="text-blue-400">4.</span>
                                <span>Each topic includes code examples and interview tips</span>
                            </li>
                        </ul>
                    </div>

                    {/* Tree */}
                    <div className="bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 p-4 md:p-8">
                        <LearningTree tree={reactLearningTree} />
                    </div>

                    {/* Bottom Navigation */}
                    <div className="mt-12 flex flex-wrap justify-center gap-4">
                        <Link
                            href="/concepts/hooks"
                            className="px-6 py-3 bg-blue-500/20 hover:bg-blue-500/30 text-blue-400 rounded-lg transition-colors border border-blue-500/30"
                        >
                            🪝 Hooks Practice
                        </Link>
                        <Link
                            href="/concepts/performance"
                            className="px-6 py-3 bg-yellow-500/20 hover:bg-yellow-500/30 text-yellow-400 rounded-lg transition-colors border border-yellow-500/30"
                        >
                            ⚡ Performance
                        </Link>
                        <Link
                            href="/concepts/patterns"
                            className="px-6 py-3 bg-purple-500/20 hover:bg-purple-500/30 text-purple-400 rounded-lg transition-colors border border-purple-500/30"
                        >
                            🏗️ Patterns
                        </Link>
                        <Link
                            href="/interview"
                            className="px-6 py-3 bg-green-500/20 hover:bg-green-500/30 text-green-400 rounded-lg transition-colors border border-green-500/30"
                        >
                            🎯 Interview Prep
                        </Link>
                    </div>
                </div>
            </main>
        </div>
    );
}
