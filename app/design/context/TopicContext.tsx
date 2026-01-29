"use client";

import React, { createContext, useContext, useState, ReactNode } from "react";
import { Topic, SubTopic, topics as initialTopics } from "../data/topics";

interface TopicContextType {
    topics: Topic[];
    selectedTopic: Topic | null;
    selectedSubtopic: SubTopic | null;
    expandedTopics: Set<string>;
    selectTopic: (topic: Topic) => void;
    selectSubtopic: (topic: Topic, subtopic: SubTopic) => void;
    toggleExpand: (topicId: string) => void;
    searchQuery: string;
    setSearchQuery: (query: string) => void;
    filteredTopics: Topic[];
}

const TopicContext = createContext<TopicContextType | undefined>(undefined);

export function TopicProvider({ children }: { children: ReactNode }) {
    const [topics] = useState<Topic[]>(initialTopics);
    const [selectedTopic, setSelectedTopic] = useState<Topic | null>(
        initialTopics[0] || null
    );
    const [selectedSubtopic, setSelectedSubtopic] = useState<SubTopic | null>(null);
    const [expandedTopics, setExpandedTopics] = useState<Set<string>>(
        new Set([initialTopics[0]?.id])
    );
    const [searchQuery, setSearchQuery] = useState("");

    const selectTopic = (topic: Topic) => {
        setSelectedTopic(topic);
        setSelectedSubtopic(null);
        // Auto-expand when selecting
        setExpandedTopics((prev) => new Set(prev).add(topic.id));
    };

    const selectSubtopic = (topic: Topic, subtopic: SubTopic) => {
        setSelectedTopic(topic);
        setSelectedSubtopic(subtopic);
    };

    const toggleExpand = (topicId: string) => {
        setExpandedTopics((prev) => {
            const next = new Set(prev);
            if (next.has(topicId)) {
                next.delete(topicId);
            } else {
                next.add(topicId);
            }
            return next;
        });
    };

    // Filter topics based on search query
    const filteredTopics = topics.filter((topic) => {
        const matchesTopic =
            topic.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            topic.answer.toLowerCase().includes(searchQuery.toLowerCase());

        const matchesSubtopic = topic.subtopics?.some(
            (sub) =>
                sub.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                sub.answer.toLowerCase().includes(searchQuery.toLowerCase())
        );

        return matchesTopic || matchesSubtopic;
    });

    return (
        <TopicContext.Provider
            value={{
                topics,
                selectedTopic,
                selectedSubtopic,
                expandedTopics,
                selectTopic,
                selectSubtopic,
                toggleExpand,
                searchQuery,
                setSearchQuery,
                filteredTopics,
            }}
        >
            {children}
        </TopicContext.Provider>
    );
}

export function useTopicContext() {
    const context = useContext(TopicContext);
    if (context === undefined) {
        throw new Error("useTopicContext must be used within a TopicProvider");
    }
    return context;
}
