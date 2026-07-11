"use client";

import Link from "next/link";
import NewsTabs, { type Tab, type TabPost, type NewsColors } from "./tabs";

const PLACEHOLDER = "https://placehold.co/600x400/e2e8f0/94a3b8?text=No+Image";

function FeaturedCard({ post, showDate }: { post: TabPost; showDate: boolean }) {
    return (
        <article className="group relative overflow-hidden rounded-xl bg-gray-100 h-full min-h-[400px]">
            <Link href={post.postUrl} className="block absolute inset-0">
                <img src={post.image || PLACEHOLDER} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
            </Link>
            <div className="absolute bottom-0 left-0 right-0 p-6">
                <Link href={post.postUrl} className="no-underline">
                    <h2 className="text-2xl font-bold text-white leading-snug mb-2">{post.title}</h2>
                </Link>
                {showDate && (
                    <time className="text-sm text-gray-300">
                        {new Date(post.createdAt).toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" })}
                    </time>
                )}
            </div>
        </article>
    );
}

function MediumCard({ post, showDate }: { post: TabPost; showDate: boolean }) {
    return (
        <article className="group flex flex-col overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm hover:shadow-md transition-shadow h-full">
            <Link href={post.postUrl} className="block overflow-hidden aspect-video bg-gray-100">
                <img src={post.image || PLACEHOLDER} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
            </Link>
            <div className="flex flex-col flex-1 p-4 gap-2">
                <Link href={post.postUrl} className="no-underline flex-1">
                    <h3 className="text-base font-bold text-gray-900 leading-snug group-hover:text-indigo-600 transition-colors line-clamp-2">{post.title}</h3>
                </Link>
                {showDate && (
                    <time className="text-xs text-gray-400 mt-auto pt-2 border-t border-gray-50">
                        {new Date(post.createdAt).toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" })}
                    </time>
                )}
            </div>
        </article>
    );
}

function SmallCard({ post, showDate }: { post: TabPost; showDate: boolean }) {
    return (
        <article className="group flex gap-4 py-4 border-b border-gray-100 last:border-b-0">
            <Link href={post.postUrl} className="block shrink-0 w-24 h-[72px] overflow-hidden rounded-lg bg-gray-100">
                <img src={post.image || PLACEHOLDER} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
            </Link>
            <div className="flex flex-col flex-1 min-w-0">
                <Link href={post.postUrl} className="no-underline">
                    <h3 className="text-sm font-bold text-gray-900 leading-snug line-clamp-3 group-hover:text-indigo-600 transition-colors">{post.title}</h3>
                </Link>
                {showDate && (
                    <time className="text-xs text-gray-400 mt-auto pt-1">
                        {new Date(post.createdAt).toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" })}
                    </time>
                )}
            </div>
        </article>
    );
}

export interface Style3Props {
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

export default function Style3({ title, tabs, postsByCategory, colors, showDate, showLink }: Style3Props) {
    return (
        <NewsTabs
            title={title}
            tabs={tabs}
            postsByCategory={postsByCategory}
            colors={colors}
            showLink={showLink}
            renderPosts={(posts) => {
                const featured = posts[0];
                const bottomPosts = posts.slice(1, 3);
                const sidePosts = posts.slice(3, 6);

                if (!featured) {
                    return <div className="py-8 text-center text-sm text-gray-400">No posts found.</div>;
                }

                return (
                    <div className="flex flex-col lg:flex-row gap-5">
                        <div className="flex flex-col gap-5 lg:w-[70%]">
                            <FeaturedCard post={featured} showDate={showDate} />
                            {bottomPosts.length > 0 && (
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                    {bottomPosts.map((post) => (
                                        <MediumCard key={post._id} post={post} showDate={showDate} />
                                    ))}
                                </div>
                            )}
                        </div>
                        <div className="lg:w-[30%]">
                            {sidePosts.map((post) => (
                                <SmallCard key={post._id} post={post} showDate={showDate} />
                            ))}
                        </div>
                    </div>
                );
            }}
        />
    );
}
