"use client";

/**
 * plugin/alo/ui/News-1Client.tsx
 *
 * Client-side preview for builder canvas.
 */

import { useState, useEffect } from "react";
import { Icon } from "@iconify/react";
import { xFetch } from "@/lib/express";
import type { Tab, TabPost, NewsColors } from "./tabs";
import Style1 from "./Style1";

interface ApiPost {
    _id: string;
    title: string;
    slug: string;
    postUrl: string;
    categoryTitle: string | null;
    categoryUrl: string | null;
    createdAt: string;
    info: { image: string; excerpt: string };
}

export default function News1Client({ title, categoryIds, limit, style, showCategory, showDate, colors }: {
    title: string;
    categoryIds: string[];
    limit: number;
    style: number;
    showCategory: string;
    showDate: string;
    colors?: NewsColors;
}) {
    const [tabs, setTabs] = useState<Tab[]>([]);
    const [postsByCategory, setPostsByCategory] = useState<Record<string, TabPost[]>>({});
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        setLoading(true);
        xFetch("/builder-post/cats?type=blog-category")
            .then((r) => r.json())
            .then(async (data) => {
                const allCats: { _id: string; title: string; slug: string }[] = data.cats ?? [];
                const orderedTabs: Tab[] = categoryIds.length
                    ? categoryIds.map((id) => allCats.find((c) => c._id === id)).filter(Boolean).map((c) => ({ _id: c!._id, title: c!.title, url: `/${c!.slug}` }))
                    : allCats.map((c) => ({ _id: c._id, title: c.title, url: `/${c.slug}` }));

                setTabs(orderedTabs);
                const safeLimit = Math.min(Number(limit) || 6, 20);
                const results = await Promise.all(orderedTabs.map((tab) => {
                    const params = new URLSearchParams({ type: "blog", limit: String(safeLimit), cats: tab._id });
                    return xFetch(`/builder-post?${params}`).then((r) => r.json()).then((d) => ({
                        id: tab._id,
                        posts: ((d.posts ?? []) as ApiPost[]).map((p): TabPost => ({
                            _id: p._id, title: p.title, slug: p.slug, postUrl: p.postUrl,
                            categoryTitle: p.categoryTitle, categoryUrl: p.categoryUrl,
                            createdAt: p.createdAt, image: p.info?.image ?? "", excerpt: p.info?.excerpt ?? "",
                        })),
                    })).catch(() => ({ id: tab._id, posts: [] as TabPost[] }));
                }));

                const map: Record<string, TabPost[]> = {};
                for (const { id, posts } of results) map[id] = posts;
                setPostsByCategory(map);
                setLoading(false);
            })
            .catch(() => setLoading(false));
    }, [JSON.stringify(categoryIds), limit]);

    if (loading) {
        return (
            <div className="flex items-center justify-center py-10 gap-2 text-gray-400">
                <Icon icon="svg-spinners:ring-resize" width={20} />
                <span className="text-xs">Loading...</span>
            </div>
        );
    }

    if (!title) {
        return (
            <div className="flex flex-col items-center justify-center py-8 gap-2 text-gray-400 border-2 border-dashed border-gray-200 rounded-lg">
                <Icon icon="solar:newspaper-bold" width={28} className="opacity-40" />
                <p className="text-xs">Set a section title to display this element.</p>
            </div>
        );
    }

    return (
        <Style1
            title={title}
            tabs={tabs}
            postsByCategory={postsByCategory}
            colors={colors}
            showCategory={String(showCategory) !== "false"}
            showDate={String(showDate) !== "false"}
        />
    );
}
