"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import NewsTabs, { type Tab, type TabPost, type NewsColors } from "./tabs";

const PLACEHOLDER = "https://placehold.co/600x400/e2e8f0/94a3b8?text=No+Image";

// ─── Post card ──────────────────────────────────────────────────────────────

function PostCard({ post, showCategory, showDate }: { post: TabPost; showCategory: boolean; showDate: boolean }) {
    return (
        <article className="group flex flex-col overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm hover:shadow-md transition-shadow h-full">
            <Link href={post.postUrl} className="block overflow-hidden aspect-video bg-gray-100">
                <img
                    src={post.image || PLACEHOLDER}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
            </Link>
            <div className="flex flex-col flex-1 p-4 gap-2">
                {showCategory && post.categoryTitle && post.categoryUrl && (
                    <Link href={post.categoryUrl} className="text-xs font-semibold text-indigo-500 uppercase tracking-wide hover:text-indigo-700 transition-colors no-underline w-fit">
                        {post.categoryTitle}
                    </Link>
                )}
                <Link href={post.postUrl} className="no-underline flex-1">
                    <h3 className="text-base font-bold text-gray-900 leading-snug group-hover:text-indigo-600 transition-colors line-clamp-3">{post.title}</h3>
                </Link>
                {post.excerpt && <p className="text-xs text-gray-500 line-clamp-2 leading-relaxed">{post.excerpt}</p>}
                {showDate && (
                    <time className="text-xs text-gray-400 mt-auto pt-2 border-t border-gray-50">
                        {new Date(post.createdAt).toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" })}
                    </time>
                )}
            </div>
        </article>
    );
}

// ─── Responsive grid ────────────────────────────────────────────────────────

function useColumns(desktop: number, mobile: number): number {
    const [cols, setCols] = useState<number>(desktop);

    useEffect(() => {
        const mq = window.matchMedia("(min-width: 768px)");
        const update = () => setCols(mq.matches ? desktop : mobile);
        update();
        mq.addEventListener("change", update);
        return () => mq.removeEventListener("change", update);
    }, [desktop, mobile]);

    return cols;
}

function PostGrid({ posts, showCategory, showDate, columnsDesktop, columnsMobile }: {
    posts: TabPost[];
    showCategory: boolean;
    showDate: boolean;
    columnsDesktop: number;
    columnsMobile: number;
}) {
    const cols = useColumns(columnsDesktop, columnsMobile);
    return (
        <div
            className="grid gap-5"
            style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}
        >
            {posts.map((post) => (
                <PostCard key={post._id} post={post} showCategory={showCategory} showDate={showDate} />
            ))}
        </div>
    );
}

// ─── Main export ──────────────────────────────────────────────────────────────

export interface Style2Props {
    title:           string;
    tabs:            Tab[];
    postsByCategory: Record<string, TabPost[]>;
    colors?:         NewsColors;
    columnsDesktop:  number;
    columnsMobile:   number;
    showCategory:    boolean;
    showDate:        boolean;
    showLink:        boolean;
}

export default function Style2({ title, tabs, postsByCategory, colors, columnsDesktop, columnsMobile, showCategory, showDate, showLink }: Style2Props) {
    return (
        <NewsTabs
            title={title}
            tabs={tabs}
            postsByCategory={postsByCategory}
            colors={colors}
            showLink={showLink}
            renderPosts={(posts) => (
                <PostGrid
                    posts={posts}
                    showCategory={showCategory}
                    showDate={showDate}
                    columnsDesktop={columnsDesktop}
                    columnsMobile={columnsMobile}
                />
            )}
        />
    );
}
