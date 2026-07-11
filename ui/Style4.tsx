"use client";

import Link from "next/link";
import NewsTabs, { type Tab, type TabPost, type NewsColors } from "./tabs";

const PLACEHOLDER = "https://placehold.co/600x400/e2e8f0/94a3b8?text=No+Image";

function FeaturedCard({ post, showDate }: { post: TabPost; showDate: boolean }) {
    return (
        <article className="group flex flex-col h-full">
            <Link href={post.postUrl} className="block overflow-hidden rounded-xl aspect-[4/5] bg-gray-100">
                <img src={post.image || PLACEHOLDER} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            </Link>
            <div className="flex flex-col flex-1 pt-4">
                <Link href={post.postUrl} className="no-underline">
                    <h2 className="text-xl font-bold text-gray-900 leading-snug group-hover:text-indigo-600 transition-colors line-clamp-3">{post.title}</h2>
                </Link>
                {post.excerpt && <p className="text-sm text-gray-500 mt-2 line-clamp-3 leading-relaxed">{post.excerpt}</p>}
                {showDate && (
                    <time className="text-xs text-gray-400 mt-3">
                        {new Date(post.createdAt).toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" })}
                    </time>
                )}
            </div>
        </article>
    );
}

function MediumCard({ post, showDate }: { post: TabPost; showDate: boolean }) {
    return (
        <article className="group flex flex-col py-5 border-b border-gray-100 last:border-b-0">
            <div className="flex gap-4">
                <div className="flex flex-col flex-1 min-w-0">
                    <Link href={post.postUrl} className="no-underline">
                        <h3 className="text-base font-bold text-gray-900 leading-snug group-hover:text-indigo-600 transition-colors line-clamp-2">{post.title}</h3>
                    </Link>
                    {post.excerpt && <p className="text-sm text-gray-500 mt-2 line-clamp-2 leading-relaxed">{post.excerpt}</p>}
                    {showDate && (
                        <time className="text-xs text-gray-400 mt-2">
                            {new Date(post.createdAt).toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" })}
                        </time>
                    )}
                </div>
                <Link href={post.postUrl} className="block shrink-0 w-32 h-24 overflow-hidden rounded-lg bg-gray-100">
                    <img src={post.image || PLACEHOLDER} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                </Link>
            </div>
        </article>
    );
}

function SmallCard({ post, showDate }: { post: TabPost; showDate: boolean }) {
    return (
        <article className="group flex flex-col py-4 border-b border-gray-100 last:border-b-0">
            <div className="flex gap-3">
                <div className="flex flex-col flex-1 min-w-0">
                    <Link href={post.postUrl} className="no-underline">
                        <h3 className="text-sm font-bold text-gray-900 leading-snug group-hover:text-indigo-600 transition-colors line-clamp-3">{post.title}</h3>
                    </Link>
                    {showDate && (
                        <time className="text-xs text-gray-400 mt-2">
                            {new Date(post.createdAt).toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" })}
                        </time>
                    )}
                </div>
                <Link href={post.postUrl} className="block shrink-0 w-20 h-16 overflow-hidden rounded-lg bg-gray-100">
                    <img src={post.image || PLACEHOLDER} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                </Link>
            </div>
        </article>
    );
}

export interface Style4Props {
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

export default function Style4({ title, tabs, postsByCategory, colors, showDate, showLink }: Style4Props) {
    return (
        <NewsTabs
            title={title}
            tabs={tabs}
            postsByCategory={postsByCategory}
            colors={colors}
            showLink={showLink}
            renderPosts={(posts) => {
                const featured = posts[0];
                const mediumPosts = posts.slice(1, 4);
                const smallPosts = posts.slice(4, 6);

                if (!featured) {
                    return <div className="py-8 text-center text-sm text-gray-400">No posts found.</div>;
                }

                return (
                    <div className="flex flex-col lg:flex-row gap-6">
                        <div className="lg:w-[35%]">
                            <FeaturedCard post={featured} showDate={showDate} />
                        </div>
                        <div className="lg:w-[40%]">
                            {mediumPosts.map((post) => (
                                <MediumCard key={post._id} post={post} showDate={showDate} />
                            ))}
                        </div>
                        <div className="lg:w-[25%]">
                            {smallPosts.map((post) => (
                                <SmallCard key={post._id} post={post} showDate={showDate} />
                            ))}
                        </div>
                    </div>
                );
            }}
        />
    );
}
