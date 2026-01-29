"use client";

import React from "react";
import { TopicProvider } from "./context/TopicContext";
import Sidebar from "./components/Sidebar";
import ContentPanel from "./components/ContentPanel";

export default function DesignPage() {
    return (
        <TopicProvider>
            <div className="flex min-h-screen bg-slate-950">
                <Sidebar />
                <ContentPanel />
            </div>
        </TopicProvider>
    );
}
