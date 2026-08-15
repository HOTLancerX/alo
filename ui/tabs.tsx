"use client";

import { useState } from "react";
import Link from "next/link";

// ─── Shared types (used by all layouts) ─────────────────────────────────────

export interface Tab {
    _id: string;
    title: string;
    url: string;
}

export interface TabPost {
    _id: string;
    title: string;
    slug: string;
    postUrl: string;
    categoryTitle: string | null;
    categoryUrl: string | null;
    createdAt: string;
    image: string;
    excerpt: string;
}

export interface NewsColors {
    active?:       string;
    activeText?:   string;
    inactive?:     string;
    inactiveText?: string;
    title?:        string;
    titleHover?:   string;
}

// ─── Shared header ──────────────────────────────────────────────────────────

interface NewsHeaderProps {
    title?:     string;
    tabs?:      Tab[];
    activeId:   string;
    onTabChange: (id: string) => void;
    showLink?:  boolean;
    colors?:    NewsColors;
}

export function NewsHeader({ title = "", tabs = [], activeId, onTabChange, showLink = true, colors = {} }: NewsHeaderProps) {
    const hasTitle        = Boolean(title && title.trim().length > 0);
    const showTabs        = tabs && tabs.length >= 2;

    if (!hasTitle && !showTabs) {
        return null;
    }

    const activeColor     = colors.active     || "#6366f1";
    const activeTextColor = colors.activeText || "#ffffff";
    const inactiveColor   = colors.inactive   || undefined;
    const inactiveTextColor = colors.inactiveText || undefined;
    const titleColor      = colors.title      || undefined;

    return (
        <div className={`flex items-center justify-between gap-4 mb-5 ${showTabs ? "border-b border-gray-100 pb-3" : ""}`}>
            {hasTitle && (
                <h2 className="text-xl font-bold shrink-0" style={titleColor ? { color: titleColor } : undefined}>
                    {title}
                </h2>
            )}
            {showTabs ? (
                <div className="flex flex-wrap gap-2">
                    {tabs.map((tab) => {
                        const isActive = activeId === tab._id;
                        return (
                            <button
                                key={tab._id}
                                onClick={() => onTabChange(tab._id)}
                                className="px-3 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer border-0 outline-none"
                                style={isActive
                                    ? { background: activeColor, color: activeTextColor }
                                    : { background: inactiveColor || "#f3f4f6", color: inactiveTextColor || "#4b5563" }
                                }
                            >
                                {tab.title}
                            </button>
                        );
                    })}
                </div>
            ) : (
                showLink && (
                    <Link
                        href={tabs[0]?.url || "/"}
                        className="text-xs font-semibold text-indigo-500 hover:text-indigo-700 transition-colors no-underline shrink-0"
                    >
                        {tabs[0]?.title || "View All"}
                    </Link>
                )
            )}
        </div>
    );
}

// ─── Tabs wrapper (renders header + delegates to layout) ────────────────────

export interface NewsTabsProps {
    title?:          string;
    tabs?:           Tab[];
    postsByCategory: Record<string, TabPost[]>;
    colors?:         NewsColors;
    showLink?:       boolean;
    renderPosts:     (posts: TabPost[]) => React.ReactNode;
}

export default function NewsTabs({ title = "", tabs = [], postsByCategory, colors = {}, showLink = true, renderPosts }: NewsTabsProps) {
    const [activeId, setActiveId] = useState<string>(tabs[0]?._id ?? "");

    const posts = postsByCategory[activeId] ?? [];

    return (
        <div className="w-full">
            <NewsHeader
                title={title}
                tabs={tabs}
                activeId={activeId}
                onTabChange={setActiveId}
                showLink={showLink}
                colors={colors}
            />
            {posts.length === 0 ? (
                <div className="py-8 text-center text-sm text-gray-400">No posts found.</div>
            ) : (
                renderPosts(posts)
            )}
        </div>
    );
}
