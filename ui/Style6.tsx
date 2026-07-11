"use client";

import Link from "next/link";
import NewsTabs, { type Tab, type TabPost, type NewsColors } from "./tabs";

const PLACEHOLDER = "https://placehold.co/600x400/e2e8f0/94a3b8?text=No+Image";

function FeaturedCard({ post, showDate }: { post: TabPost; showDate: boolean }) {
    return (
        <article className="pb-6 border-b border-gray-200">
            <Link href={post.postUrl} className="block overflow-hidden rounded-xl aspect-video bg-gray-100">
                <img src={post.image || PLACEHOLDER} alt={post.title} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
            </Link>
            <div className="flex flex-col pt-4">
                <Link href={post.postUrl} className="no-underline">
                    <h2 className="text-xl font-bold text-gray-900 leading-snug hover:text-indigo-600 transition-colors line-clamp-3">{post.title}</h2>
                </Link>
                {showDate && (
                    <time className="text-xs text-gray-400 mt-2">
                        {new Date(post.createdAt).toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" })}
                    </time>
                )}
            </div>
        </article>
    );
}

function TextCard({ post, showDate }: { post: TabPost; showDate: boolean }) {
    return (
        <article className="py-6 border-b border-gray-200 last:border-b-0">
            <div className="flex flex-col">
                <Link href={post.postUrl} className="no-underline">
                    <h3 className="text-lg text-gray-900 leading-snug hover:text-indigo-600 transition-colors line-clamp-2">{post.title}</h3>
                </Link>
                {showDate && (
                    <time className="text-xs text-gray-400 mt-2">
                        {new Date(post.createdAt).toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" })}
                    </time>
                )}
            </div>
        </article>
    );
}

export interface Style6Props {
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

export default function Style6({ title, tabs, postsByCategory, colors, showDate, showLink }: Style6Props) {
    return (
        <NewsTabs
            title={title}
            tabs={tabs}
            postsByCategory={postsByCategory}
            colors={colors}
            showLink={showLink}
            renderPosts={(posts) => {
                const featured = posts[0];
                const textPosts = posts.slice(1);

                if (!featured) {
                    return <div className="py-8 text-center text-sm text-gray-400">No posts found.</div>;
                }

                return (
                    <div className="flex flex-col">
                        <FeaturedCard post={featured} showDate={showDate} />
                        {textPosts.map((post) => (
                            <TextCard key={post._id} post={post} showDate={showDate} />
                        ))}
                    </div>
                );
            }}
        />
    );
}
