"use client";

import { useState, useEffect } from "react";
import { xFetch } from "@/lib/express";
import type { Tab, TabPost, NewsColors } from "./tabs";
import Style8 from "./Style8";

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

export default function News8Client({ title, categoryIds, limit, style, columnsDesktop, columnsTablet, columnsMobile, cardHeight, showCategory, showDate, showLink, colors }: {
    title: string;
    categoryIds: string[];
    limit: number;
    style: number;
    columnsDesktop: number;
    columnsTablet: number;
    columnsMobile: number;
    cardHeight: number;
    showCategory: string;
    showDate: string;
    showLink: string;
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
                const safeLimit = Math.min(Number(limit) || 4, 20);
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
                <span className="text-xs">Loading...</span>
            </div>
        );
    }

    return (
        <Style8
            title={title}
            tabs={tabs}
            postsByCategory={postsByCategory}
            colors={colors}
            columnsDesktop={columnsDesktop}
            columnsTablet={columnsTablet}
            columnsMobile={columnsMobile}
            cardHeight={cardHeight}
            showCategory={String(showCategory) !== "false"}
            showDate={String(showDate) !== "false"}
            showLink={String(showLink) !== "false"}
        />
    );
}
