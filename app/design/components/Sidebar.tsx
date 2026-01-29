"use client";

import React from "react";
import { useTopicContext } from "../context/TopicContext";
import { iconMap } from "../data/topics";
import { ChevronDown, ChevronRight, Search } from "lucide-react";

export default function Sidebar() {
    const {
        filteredTopics,
        selectedTopic,
        selectedSubtopic,
        expandedTopics,
        selectTopic,
        selectSubtopic,
        toggleExpand,
        searchQuery,
        setSearchQuery,
    } = useTopicContext();

    const getDifficultyColor = (difficulty?: string) => {
        switch (difficulty) {
            case "beginner":
                return "bg-emerald-500/20 text-emerald-400";
            case "intermediate":
                return "bg-amber-500/20 text-amber-400";
            case "advanced":
                return "bg-rose-500/20 text-rose-400";
            default:
                return "bg-gray-500/20 text-gray-400";
        }
    };

    return (
        <aside className="w-80 h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 border-r border-slate-700/50 flex flex-col overflow-hidden">
            {/* Header */}
            <div className="p-6 border-b border-slate-700/50">
                <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                    React Topics
                </h1>
                <p className="text-slate-400 text-sm mt-1">Master React concepts</p>
            </div>

            {/* Search */}
            <div className="px-4 py-3">
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input
                        type="text"
                        placeholder="Search topics..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-10 pr-4 py-2.5 bg-slate-800/50 border border-slate-700/50 rounded-xl text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all"
                    />
                </div>
            </div>

            {/* Topics List */}
            <nav className="flex-1 overflow-y-auto px-3 py-2 scrollbar-thin scrollbar-thumb-slate-700 scrollbar-track-transparent">
                {filteredTopics.map((topic) => {
                    const IconComponent = iconMap[topic.icon];
                    const isExpanded = expandedTopics.has(topic.id);
                    const isSelected = selectedTopic?.id === topic.id && !selectedSubtopic;

                    return (
                        <div key={topic.id} className="mb-1">
                            {/* Parent Topic */}
                            <div
                                className={`group flex items-center gap-3 px-3 py-3 rounded-xl cursor-pointer transition-all duration-200 ${isSelected
                                        ? "bg-gradient-to-r from-blue-600/30 to-purple-600/30 border border-blue-500/30"
                                        : "hover:bg-slate-800/50"
                                    }`}
                            >
                                {/* Expand/Collapse Button */}
                                {topic.subtopics && topic.subtopics.length > 0 && (
                                    <button
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            toggleExpand(topic.id);
                                        }}
                                        className="p-0.5 rounded hover:bg-slate-700/50 transition-colors"
                                    >
                                        {isExpanded ? (
                                            <ChevronDown className="w-4 h-4 text-slate-400" />
                                        ) : (
                                            <ChevronRight className="w-4 h-4 text-slate-400" />
                                        )}
                                    </button>
                                )}

                                {/* Topic Content */}
                                <div
                                    className="flex-1 flex items-center gap-3"
                                    onClick={() => selectTopic(topic)}
                                >
                                    {IconComponent && (
                                        <div
                                            className="p-2 rounded-lg"
                                            style={{ backgroundColor: `${topic.color}20` }}
                                        >
                                            <IconComponent
                                                className="w-4 h-4"
                                                style={{ color: topic.color }}
                                            />
                                        </div>
                                    )}
                                    <div className="flex-1 min-w-0">
                                        <span className="text-slate-200 font-medium text-sm truncate block">
                                            {topic.title}
                                        </span>
                                        {topic.difficulty && (
                                            <span
                                                className={`inline-block mt-1 px-2 py-0.5 rounded-full text-xs font-medium ${getDifficultyColor(
                                                    topic.difficulty
                                                )}`}
                                            >
                                                {topic.difficulty}
                                            </span>
                                        )}
                                    </div>
                                </div>
                            </div>

                            {/* Subtopics */}
                            {isExpanded && topic.subtopics && (
                                <div className="ml-6 mt-1 space-y-1 border-l-2 border-slate-700/50 pl-3">
                                    {topic.subtopics.map((subtopic) => {
                                        const SubIconComponent = subtopic.icon
                                            ? iconMap[subtopic.icon]
                                            : null;
                                        const isSubSelected = selectedSubtopic?.id === subtopic.id;

                                        return (
                                            <div
                                                key={subtopic.id}
                                                onClick={() => selectSubtopic(topic, subtopic)}
                                                className={`group flex items-center gap-2 px-3 py-2 rounded-lg cursor-pointer transition-all duration-200 ${isSubSelected
                                                        ? "bg-blue-600/20 border border-blue-500/30"
                                                        : "hover:bg-slate-800/30"
                                                    }`}
                                            >
                                                {SubIconComponent && (
                                                    <SubIconComponent className="w-3.5 h-3.5 text-slate-500" />
                                                )}
                                                <span className="text-slate-400 text-sm group-hover:text-slate-200 transition-colors">
                                                    {subtopic.title}
                                                </span>
                                                {subtopic.difficulty && (
                                                    <span
                                                        className={`ml-auto px-1.5 py-0.5 rounded text-xs ${getDifficultyColor(
                                                            subtopic.difficulty
                                                        )}`}
                                                    >
                                                        {subtopic.difficulty.charAt(0).toUpperCase()}
                                                    </span>
                                                )}
                                            </div>
                                        );
                                    })}
                                </div>
                            )}
                        </div>
                    );
                })}

                {filteredTopics.length === 0 && (
                    <div className="text-center py-8">
                        <p className="text-slate-500 text-sm">No topics found</p>
                    </div>
                )}
            </nav>

            {/* Footer */}
            <div className="p-4 border-t border-slate-700/50">
                <div className="text-xs text-slate-500 text-center">
                    {filteredTopics.length} topics available
                </div>
            </div>
        </aside>
    );
}
