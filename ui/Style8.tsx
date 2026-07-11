"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import NewsTabs, { type Tab, type TabPost, type NewsColors } from "./tabs";

const PLACEHOLDER = "https://placehold.co/600x400/e2e8f0/94a3b8?text=No+Image";

const CATEGORY_COLORS: Record<string, string> = {
    "শিক্ষা": "bg-yellow-500",
    "প্রযুক্তি": "bg-blue-500",
    "ধর্ম": "bg-red-500",
    "রাজনীতি": "bg-green-500",
    "খেলাধুলা": "bg-purple-500",
    "বিনোদন": "bg-pink-500",
    "অর্থনীতি": "bg-indigo-500",
    "স্বাস্থ্য": "bg-teal-500",
};

function getCategoryColor(categoryTitle: string | null): string {
    if (!categoryTitle) return "bg-gray-500";
    return CATEGORY_COLORS[categoryTitle] || "bg-gray-500";
}

function OverlayCard({ post, showCategory, cardHeight }: { post: TabPost; showCategory: boolean; cardHeight: number }) {
    return (
        <article className="group relative overflow-hidden rounded-xl bg-gray-100" style={{ height: cardHeight }}>
            <Link href={post.postUrl} className="block absolute inset-0">
                <img src={post.image || PLACEHOLDER} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
            </Link>
            <div className="absolute bottom-0 left-0 right-0 p-4">
                {showCategory && post.categoryTitle && (
                    <span className={`inline-block text-xs font-bold uppercase tracking-wide mb-2 px-2 py-1 rounded text-white ${getCategoryColor(post.categoryTitle)}`}>
                        {post.categoryTitle}
                    </span>
                )}
                <Link href={post.postUrl} className="no-underline">
                    <h3 className="text-sm font-bold text-white leading-snug group-hover:text-white/90 transition-colors line-clamp-2">{post.title}</h3>
                </Link>
            </div>
        </article>
    );
}

function useColumns(desktop: number, tablet: number, mobile: number): number {
    const [cols, setCols] = useState<number>(desktop);

    useEffect(() => {
        const update = () => {
            const w = window.innerWidth;
            if (w < 640) setCols(mobile);
            else if (w < 1024) setCols(tablet);
            else setCols(desktop);
        };
        update();
        window.addEventListener("resize", update);
        return () => window.removeEventListener("resize", update);
    }, [desktop, tablet, mobile]);

    return cols;
}

export interface Style8Props {
    title: string;
    tabs: Tab[];
    postsByCategory: Record<string, TabPost[]>;
    colors?: NewsColors;
    columnsDesktop: number;
    columnsTablet: number;
    columnsMobile: number;
    cardHeight: number;
    showCategory: boolean;
    showDate: boolean;
    showLink: boolean;
}

export default function Style8({ title, tabs, postsByCategory, colors, columnsDesktop, columnsTablet, columnsMobile, cardHeight, showCategory, showLink }: Style8Props) {
    const cols = useColumns(columnsDesktop, columnsTablet, columnsMobile);

    return (
        <NewsTabs
            title={title}
            tabs={tabs}
            postsByCategory={postsByCategory}
            colors={colors}
            showLink={showLink}
            renderPosts={(posts) => {
                if (posts.length === 0) {
                    return <div className="py-8 text-center text-sm text-gray-400">No posts found.</div>;
                }

                return (
                    <div
                        className="grid gap-4"
                        style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}
                    >
                        {posts.map((post) => (
                            <OverlayCard key={post._id} post={post} showCategory={showCategory} cardHeight={cardHeight} />
                        ))}
                    </div>
                );
            }}
        />
    );
}
