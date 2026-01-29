"use client";

import React from "react";
import { useTopicContext } from "../context/TopicContext";
import { iconMap } from "../data/topics";
import { ArrowLeft, Code, Tag, BarChart3 } from "lucide-react";

export default function ContentPanel() {
    const { selectedTopic, selectedSubtopic, selectTopic } = useTopicContext();

    const getDifficultyInfo = (difficulty?: string) => {
        switch (difficulty) {
            case "beginner":
                return {
                    color: "from-emerald-500 to-teal-500",
                    text: "Beginner",
                    bgColor: "bg-emerald-500/10",
                    borderColor: "border-emerald-500/30",
                };
            case "intermediate":
                return {
                    color: "from-amber-500 to-orange-500",
                    text: "Intermediate",
                    bgColor: "bg-amber-500/10",
                    borderColor: "border-amber-500/30",
                };
            case "advanced":
                return {
                    color: "from-rose-500 to-pink-500",
                    text: "Advanced",
                    bgColor: "bg-rose-500/10",
                    borderColor: "border-rose-500/30",
                };
            default:
                return {
                    color: "from-gray-500 to-slate-500",
                    text: "General",
                    bgColor: "bg-gray-500/10",
                    borderColor: "border-gray-500/30",
                };
        }
    };

    // If viewing subtopic
    if (selectedSubtopic && selectedTopic) {
        const difficulty = getDifficultyInfo(selectedSubtopic.difficulty);
        const SubIconComponent = selectedSubtopic.icon
            ? iconMap[selectedSubtopic.icon]
            : null;

        return (
            <main className="flex-1 h-screen overflow-y-auto bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
                <div className="max-w-4xl mx-auto p-8">
                    {/* Breadcrumb */}
                    <button
                        onClick={() => selectTopic(selectedTopic)}
                        className="flex items-center gap-2 text-slate-400 hover:text-blue-400 transition-colors mb-6 group"
                    >
                        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                        <span className="text-sm">Back to {selectedTopic.title}</span>
                    </button>

                    {/* Subtopic Header */}
                    <div className="mb-8">
                        <div className="flex items-start gap-4 mb-4">
                            {SubIconComponent && (
                                <div
                                    className="p-4 rounded-2xl"
                                    style={{ backgroundColor: `${selectedTopic.color}15` }}
                                >
                                    <SubIconComponent
                                        className="w-8 h-8"
                                        style={{ color: selectedTopic.color }}
                                    />
                                </div>
                            )}
                            <div>
                                <h1 className="text-3xl font-bold text-white mb-2">
                                    {selectedSubtopic.title}
                                </h1>
                                <div className="flex items-center gap-3">
                                    <span
                                        className={`px-3 py-1 rounded-full text-sm font-medium bg-gradient-to-r ${difficulty.color} text-white`}
                                    >
                                        {difficulty.text}
                                    </span>
                                    <span className="text-slate-500 text-sm">
                                        Part of {selectedTopic.title}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Subtopic Content */}
                    <div
                        className={`${difficulty.bgColor} ${difficulty.borderColor} border rounded-2xl p-8 mb-8`}
                    >
                        <p className="text-slate-300 text-lg leading-relaxed">
                            {selectedSubtopic.answer}
                        </p>
                    </div>

                    {/* Code Example */}
                    {selectedSubtopic.codeExample && (
                        <div className="rounded-2xl overflow-hidden border border-slate-700/50 bg-slate-900/50">
                            <div className="flex items-center gap-2 px-4 py-3 bg-slate-800/50 border-b border-slate-700/50">
                                <Code className="w-4 h-4 text-blue-400" />
                                <span className="text-slate-300 text-sm font-medium">
                                    Code Example
                                </span>
                            </div>
                            <pre className="p-6 overflow-x-auto">
                                <code className="text-emerald-400 text-sm font-mono">
                                    {selectedSubtopic.codeExample}
                                </code>
                            </pre>
                        </div>
                    )}
                </div>
            </main>
        );
    }

    // If viewing topic
    if (selectedTopic) {
        const IconComponent = iconMap[selectedTopic.icon];
        const difficulty = getDifficultyInfo(selectedTopic.difficulty);

        return (
            <main className="flex-1 h-screen overflow-y-auto bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
                <div className="max-w-4xl mx-auto p-8">
                    {/* Hero Section */}
                    <div className="relative mb-10">
                        {/* Background Glow */}
                        <div
                            className="absolute -top-20 -left-20 w-64 h-64 rounded-full blur-3xl opacity-20"
                            style={{ backgroundColor: selectedTopic.color }}
                        />

                        <div className="relative">
                            <div className="flex items-start gap-5 mb-6">
                                {IconComponent && (
                                    <div
                                        className="p-5 rounded-2xl shadow-2xl"
                                        style={{
                                            backgroundColor: `${selectedTopic.color}20`,
                                            boxShadow: `0 0 60px ${selectedTopic.color}30`,
                                        }}
                                    >
                                        <IconComponent
                                            className="w-10 h-10"
                                            style={{ color: selectedTopic.color }}
                                        />
                                    </div>
                                )}
                                <div>
                                    <h1 className="text-4xl font-bold text-white mb-3">
                                        {selectedTopic.title}
                                    </h1>
                                    <div className="flex items-center gap-3 flex-wrap">
                                        <span
                                            className={`px-4 py-1.5 rounded-full text-sm font-semibold bg-gradient-to-r ${difficulty.color} text-white shadow-lg`}
                                        >
                                            {difficulty.text}
                                        </span>
                                        {selectedTopic.tags?.map((tag) => (
                                            <span
                                                key={tag}
                                                className="flex items-center gap-1 px-3 py-1 rounded-full bg-slate-800/50 text-slate-400 text-sm border border-slate-700/50"
                                            >
                                                <Tag className="w-3 h-3" />
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Main Content Card */}
                    <div
                        className={`${difficulty.bgColor} ${difficulty.borderColor} border rounded-2xl p-8 mb-10 backdrop-blur-sm`}
                    >
                        <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
                            <BarChart3 className="w-5 h-5 text-slate-400" />
                            Overview
                        </h2>
                        <p className="text-slate-300 text-lg leading-relaxed">
                            {selectedTopic.answer}
                        </p>
                    </div>

                    {/* Subtopics Grid */}
                    {selectedTopic.subtopics && selectedTopic.subtopics.length > 0 && (
                        <div>
                            <h2 className="text-xl font-semibold text-white mb-6">
                                Related Subtopics ({selectedTopic.subtopics.length})
                            </h2>
                            <div className="grid gap-4">
                                {selectedTopic.subtopics.map((subtopic, index) => {
                                    const SubIconComponent = subtopic.icon
                                        ? iconMap[subtopic.icon]
                                        : null;
                                    const subDifficulty = getDifficultyInfo(subtopic.difficulty);

                                    return (
                                        <div
                                            key={subtopic.id}
                                            className="group relative rounded-xl border border-slate-700/50 bg-slate-900/30 p-6 hover:bg-slate-800/30 hover:border-slate-600/50 transition-all cursor-pointer"
                                            style={{
                                                animationDelay: `${index * 100}ms`,
                                            }}
                                        >
                                            <div className="flex items-start gap-4">
                                                {SubIconComponent && (
                                                    <div
                                                        className="p-3 rounded-xl transition-colors"
                                                        style={{ backgroundColor: `${selectedTopic.color}10` }}
                                                    >
                                                        <SubIconComponent
                                                            className="w-5 h-5"
                                                            style={{ color: selectedTopic.color }}
                                                        />
                                                    </div>
                                                )}
                                                <div className="flex-1">
                                                    <div className="flex items-center gap-3 mb-2">
                                                        <h3 className="text-lg font-semibold text-white group-hover:text-blue-400 transition-colors">
                                                            {subtopic.title}
                                                        </h3>
                                                        {subtopic.difficulty && (
                                                            <span
                                                                className={`px-2 py-0.5 rounded-full text-xs font-medium ${subDifficulty.bgColor} ${subDifficulty.borderColor} border`}
                                                            >
                                                                <span
                                                                    className={`bg-gradient-to-r ${subDifficulty.color} bg-clip-text text-transparent`}
                                                                >
                                                                    {subDifficulty.text}
                                                                </span>
                                                            </span>
                                                        )}
                                                    </div>
                                                    <p className="text-slate-400 text-sm line-clamp-2">
                                                        {subtopic.answer}
                                                    </p>
                                                    {subtopic.codeExample && (
                                                        <div className="flex items-center gap-1 mt-3 text-blue-400 text-sm">
                                                            <Code className="w-3.5 h-3.5" />
                                                            <span>Includes code example</span>
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    )}
                </div>
            </main>
        );
    }

    // Empty State
    return (
        <main className="flex-1 h-screen flex items-center justify-center bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
            <div className="text-center">
                <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-slate-800/50 flex items-center justify-center">
                    <Code className="w-10 h-10 text-slate-600" />
                </div>
                <h2 className="text-xl font-semibold text-slate-400 mb-2">
                    Select a Topic
                </h2>
                <p className="text-slate-500">
                    Choose a topic from the sidebar to get started
                </p>
            </div>
        </main>
    );
}
