"use client";

import Link from "next/link";
import NewsTabs, { type Tab, type TabPost, type NewsColors } from "./tabs";

const PLACEHOLDER = "https://placehold.co/600x400/e2e8f0/94a3b8?text=No+Image";

// ─── Featured: 1 large post ──────────────────────────────────────────────────

function FeaturedPost({ post, showCategory, showDate }: { post: TabPost; showCategory: boolean; showDate: boolean }) {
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
                    <h2 className="text-lg font-bold text-gray-900 leading-snug group-hover:text-indigo-600 transition-colors line-clamp-3">{post.title}</h2>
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

// ─── Side: small post card ───────────────────────────────────────────────────

function SidePost({ post, showDate }: { post: TabPost; showDate: boolean }) {
    return (
        <article className="group flex flex-col overflow-hidden rounded-lg border border-gray-100 bg-white hover:shadow-md transition-shadow">
            <Link href={post.postUrl} className="block overflow-hidden aspect-video bg-gray-100">
                <img
                    src={post.image || PLACEHOLDER}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
            </Link>
            <div className="flex flex-col gap-1 p-3">
                <Link href={post.postUrl} className="no-underline">
                    <h3 className="text-sm font-semibold text-gray-900 leading-snug group-hover:text-indigo-600 transition-colors line-clamp-2">{post.title}</h3>
                </Link>
                {showDate && (
                    <time className="text-[11px] text-gray-400">
                        {new Date(post.createdAt).toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" })}
                    </time>
                )}
            </div>
        </article>
    );
}

// ─── Post grid ───────────────────────────────────────────────────────────────

function PostGrid({ posts, showCategory, showDate }: { posts: TabPost[]; showCategory: boolean; showDate: boolean }) {
    const featured = posts[0];
    const sidePosts = posts.slice(1, 5);

    return (
        <div className="flex flex-col lg:flex-row gap-5">
            <div className="w-full lg:w-3/5">
                {featured && <FeaturedPost post={featured} showCategory={showCategory} showDate={showDate} />}
            </div>
            {sidePosts.length > 0 && (
                <div className="w-full lg:w-2/5 grid grid-cols-2 gap-3">
                    {sidePosts.map((post) => (
                        <SidePost key={post._id} post={post} showDate={showDate} />
                    ))}
                </div>
            )}
        </div>
    );
}

// ─── Main export ──────────────────────────────────────────────────────────────

export interface Style1Props {
    title:           string;
    tabs:            Tab[];
    postsByCategory: Record<string, TabPost[]>;
    colors?:         NewsColors;
    showCategory:    boolean;
    showDate:        boolean;
    showLink:        boolean;
}

export default function Style1({ title, tabs, postsByCategory, colors, showCategory, showDate, showLink }: Style1Props) {
    return (
        <NewsTabs
            title={title}
            tabs={tabs}
            postsByCategory={postsByCategory}
            colors={colors}
            showLink={showLink}
            renderPosts={(posts) => <PostGrid posts={posts} showCategory={showCategory} showDate={showDate} />}
        />
    );
}
