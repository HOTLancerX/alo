"use client";

import Link from "next/link";
import NewsTabs, { type Tab, type TabPost, type NewsColors } from "./tabs";

const PLACEHOLDER = "https://placehold.co/600x400/e2e8f0/94a3b8?text=No+Image";

function FeaturedCard({ post, showCategory, showDate }: { post: TabPost; showCategory: boolean; showDate: boolean }) {
    return (
        <article className="group flex flex-col h-full bg-amber-500 text-white p-6 rounded-xl">
            <div className="flex flex-col flex-1">
                {showCategory && post.categoryTitle && (
                    <span className="inline-block text-xs font-bold uppercase tracking-wide mb-3 bg-white/20 w-fit px-2 py-1 rounded">
                        {post.categoryTitle}
                    </span>
                )}
                <Link href={post.postUrl} className="no-underline">
                    <h2 className="text-2xl font-bold leading-snug group-hover:text-white/90 transition-colors line-clamp-4">{post.title}</h2>
                </Link>
                {post.excerpt && <p className="text-sm text-white/80 mt-3 line-clamp-4 leading-relaxed">{post.excerpt}</p>}
            </div>
            <div className="mt-auto pt-4 border-t border-white/20">
                <span className="text-xs text-white/70">মনোজ দে</span>
            </div>
        </article>
    );
}

function SideCard({ post, showCategory, showDate }: { post: TabPost; showCategory: boolean; showDate: boolean }) {
    return (
        <article className="group flex gap-4 py-4 border-b border-gray-100 last:border-b-0">
            <Link href={post.postUrl} className="block shrink-0 w-16 h-16 overflow-hidden rounded-full bg-gray-100">
                <img src={post.image || PLACEHOLDER} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
            </Link>
            <div className="flex flex-col flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                    {showCategory && post.categoryTitle && (
                        <span className="text-xs font-bold text-red-500">{post.categoryTitle}</span>
                    )}
                </div>
                <Link href={post.postUrl} className="no-underline">
                    <h3 className="text-sm font-bold text-gray-900 leading-snug group-hover:text-indigo-600 transition-colors line-clamp-2">{post.title}</h3>
                </Link>
                {showDate && (
                    <time className="text-xs text-gray-400 mt-1">
                        {new Date(post.createdAt).toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" })}
                    </time>
                )}
            </div>
        </article>
    );
}

export interface Style7Props {
    title: string;
    tabs: Tab[];
    postsByCategory: Record<string, TabPost[]>;
    colors?: NewsColors;
    columnsDesktop: number;
    columnsMobile: number;
    showCategory: boolean;
    showDate: boolean;
    showLink: boolean;
}

export default function Style7({ title, tabs, postsByCategory, colors, showCategory, showDate, showLink }: Style7Props) {
    return (
        <NewsTabs
            title={title}
            tabs={tabs}
            postsByCategory={postsByCategory}
            colors={colors}
            showLink={showLink}
            renderPosts={(posts) => {
                const featured = posts[0];
                const sidePosts = posts.slice(1, 5);

                if (!featured) {
                    return <div className="py-8 text-center text-sm text-gray-400">No posts found.</div>;
                }

                return (
                    <div className="flex flex-col lg:flex-row gap-6">
                        <div className="lg:w-[35%]">
                            <FeaturedCard post={featured} showCategory={showCategory} showDate={showDate} />
                        </div>
                        <div className="lg:w-[65%]">
                            {sidePosts.map((post) => (
                                <SideCard key={post._id} post={post} showCategory={showCategory} showDate={showDate} />
                            ))}
                        </div>
                    </div>
                );
            }}
        />
    );
}
