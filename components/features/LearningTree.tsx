/**
 * Interactive Learning Tree Component
 * 
 * Renders a binary tree structure for navigating React topics
 */

'use client';

import { useState, useCallback } from 'react';
import { TreeNode } from '@/data/learningTree';
import Link from 'next/link';

interface TreeNodeComponentProps {
    node: TreeNode;
    onNodeClick: (node: TreeNode) => void;
    level: number;
}

function TreeNodeComponent({ node, onNodeClick, level }: TreeNodeComponentProps) {
    const hasChildren = node.left || node.right;
    const isLeaf = !hasChildren;
    const isClickable = isLeaf || node.content;

    return (
        <div className="flex flex-col items-center">
            {/* Node */}
            <div
                onClick={() => isClickable && onNodeClick(node)}
                className={`
          relative
          px-4 py-3 rounded-xl
          text-center
          transition-all duration-300
          ${isClickable ? 'cursor-pointer hover:scale-105' : 'cursor-default'}
          ${isLeaf
                        ? 'bg-gradient-to-br from-green-500 to-emerald-600 text-white shadow-lg shadow-green-500/25 hover:shadow-green-500/40'
                        : node.href
                            ? 'bg-gradient-to-br from-blue-500 to-purple-600 text-white shadow-lg shadow-blue-500/25'
                            : 'bg-white/10 backdrop-blur-sm border border-white/20 text-white'
                    }
          ${level === 0 ? 'min-w-[120px]' : 'min-w-[100px]'}
        `}
            >
                <span className="font-semibold text-sm">{node.label}</span>
                {node.description && (
                    <p className="text-xs opacity-75 mt-1 hidden sm:block">{node.description}</p>
                )}
                {isLeaf && (
                    <div className="absolute -top-1 -right-1 w-3 h-3 bg-yellow-400 rounded-full animate-pulse" />
                )}
                {node.href && (
                    <Link
                        href={node.href}
                        className="absolute inset-0 z-10"
                        onClick={(e) => e.stopPropagation()}
                    />
                )}
            </div>

            {/* Children */}
            {hasChildren && (
                <div className="relative mt-4">
                    {/* Connection lines */}
                    <svg className="absolute w-full h-8 -top-4 left-0" style={{ overflow: 'visible' }}>
                        {node.left && (
                            <line
                                x1="50%"
                                y1="0"
                                x2="25%"
                                y2="32"
                                stroke="rgba(255,255,255,0.3)"
                                strokeWidth="2"
                            />
                        )}
                        {node.right && (
                            <line
                                x1="50%"
                                y1="0"
                                x2="75%"
                                y2="32"
                                stroke="rgba(255,255,255,0.3)"
                                strokeWidth="2"
                            />
                        )}
                    </svg>

                    <div className="flex gap-4 md:gap-8 pt-4">
                        {node.left && (
                            <TreeNodeComponent
                                node={node.left}
                                onNodeClick={onNodeClick}
                                level={level + 1}
                            />
                        )}
                        {node.right && (
                            <TreeNodeComponent
                                node={node.right}
                                onNodeClick={onNodeClick}
                                level={level + 1}
                            />
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}

interface LearningTreeProps {
    tree: TreeNode;
}

export function LearningTree({ tree }: LearningTreeProps) {
    const [selectedNode, setSelectedNode] = useState<TreeNode | null>(null);

    const handleNodeClick = useCallback((node: TreeNode) => {
        if (node.content || node.href) {
            setSelectedNode(node);
        }
    }, []);

    const closeModal = useCallback(() => {
        setSelectedNode(null);
    }, []);

    return (
        <div className="relative">
            {/* Tree visualization */}
            <div className="overflow-x-auto pb-8">
                <div className="min-w-fit flex justify-center p-8">
                    <TreeNodeComponent
                        node={tree}
                        onNodeClick={handleNodeClick}
                        level={0}
                    />
                </div>
            </div>

            {/* Legend */}
            <div className="flex justify-center gap-6 mt-4 text-sm">
                <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded bg-white/10 border border-white/20" />
                    <span className="text-gray-400">Branch</span>
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded bg-gradient-to-br from-blue-500 to-purple-600" />
                    <span className="text-gray-400">Has Demo Page</span>
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded bg-gradient-to-br from-green-500 to-emerald-600 relative">
                        <div className="absolute -top-0.5 -right-0.5 w-1.5 h-1.5 bg-yellow-400 rounded-full" />
                    </div>
                    <span className="text-gray-400">Leaf (Click to learn)</span>
                </div>
            </div>

            {/* Content Modal */}
            {selectedNode?.content && (
                <div
                    className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
                    onClick={closeModal}
                >
                    <div
                        className="bg-gray-900 rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto"
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Header */}
                        <div className="sticky top-0 bg-gray-900 p-6 border-b border-white/10 flex justify-between items-start">
                            <div>
                                <h2 className="text-2xl font-bold text-white">
                                    {selectedNode.content.title}
                                </h2>
                            </div>
                            <button
                                onClick={closeModal}
                                className="text-gray-400 hover:text-white p-2 hover:bg-white/10 rounded-lg transition-colors"
                            >
                                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        </div>

                        {/* Content */}
                        <div className="p-6 space-y-6">
                            {/* Explanation */}
                            <div>
                                <h3 className="text-lg font-semibold text-white mb-2">Explanation</h3>
                                <p className="text-gray-300 leading-relaxed">
                                    {selectedNode.content.explanation}
                                </p>
                            </div>

                            {/* Code Example */}
                            {selectedNode.content.codeExample && (
                                <div>
                                    <h3 className="text-lg font-semibold text-white mb-2">Code Example</h3>
                                    <pre className="bg-black/50 p-4 rounded-lg overflow-x-auto text-sm">
                                        <code className="text-green-400">
                                            {selectedNode.content.codeExample}
                                        </code>
                                    </pre>
                                </div>
                            )}

                            {/* Key Points */}
                            <div>
                                <h3 className="text-lg font-semibold text-white mb-2">Key Points</h3>
                                <ul className="space-y-2">
                                    {selectedNode.content.keyPoints.map((point, i) => (
                                        <li key={i} className="flex items-start gap-2 text-gray-300">
                                            <span className="text-green-400 mt-1">✓</span>
                                            <span>{point}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Interview Tip */}
                            {selectedNode.content.interviewTip && (
                                <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-4">
                                    <h3 className="text-lg font-semibold text-yellow-400 mb-2 flex items-center gap-2">
                                        <span>💡</span> Interview Tip
                                    </h3>
                                    <p className="text-yellow-200/90">
                                        {selectedNode.content.interviewTip}
                                    </p>
                                </div>
                            )}
                        </div>

                        {/* Footer */}
                        <div className="sticky bottom-0 bg-gray-900 p-4 border-t border-white/10 flex justify-end">
                            <button
                                onClick={closeModal}
                                className="px-6 py-2 bg-white/10 hover:bg-white/20 text-white rounded-lg transition-colors"
                            >
                                Close
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
