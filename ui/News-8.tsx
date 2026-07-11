/**
 * plugin/alo/ui/News-8.tsx
 *
 * Server Component — fetches data, renders Style8 client component.
 */

import connectDB from "@/lib/mongodb";
import Post from "@/models/post";
import PostInfo from "@/models/post_info";
import Cat from "@/models/cat";
import Permalink from "@/models/permalink";
import type { Types } from "mongoose";
import type { Tab, TabPost, NewsColors } from "./tabs";
import Style8 from "./Style8";

export interface News8Props {
    title: string;
    categoryIds: string[];
    limit: number;
    style?: number;
    columnsDesktop?: number;
    columnsTablet?: number;
    columnsMobile?: number;
    cardHeight?: number;
    showCategory?: string;
    showDate?: string;
    showLink?: string;
    colors?: NewsColors;
}

function buildUrl(prefix: string, slug: string): string {
    const trimmed = (prefix ?? "").trim().replace(/^\/+|\/+$/g, "");
    return trimmed ? `/${trimmed}/${slug}` : `/${slug}`;
}

function resolveImage(info: Record<string, string>): string {
    if (info.images) {
        try {
            const arr = JSON.parse(info.images);
            if (Array.isArray(arr) && arr[0]) return arr[0] as string;
        } catch {}
    }
    return info.image ?? "";
}

async function fetchData(props: Pick<News8Props, "categoryIds" | "limit">) {
    await connectDB();
    const safeLimit = Math.min(Math.max(Number(props.limit) || 4, 1), 48);

    const [postPermalink, catPermalink] = await Promise.all([
        Permalink.findOne({ contentType: "blog" }).lean() as Promise<any>,
        Permalink.findOne({ contentType: "blog-category" }).lean() as Promise<any>,
    ]);

    const postPrefix = (postPermalink?.prefix ?? "").trim().replace(/^\/+|\/+$/g, "");
    const catPrefix = (catPermalink?.prefix ?? "").trim().replace(/^\/+|\/+$/g, "");
    const { Types: MongoTypes } = await import("mongoose");

    let catDocs: any[] = [];
    if (props.categoryIds.length > 0) {
        const validIds = props.categoryIds.filter((id) => MongoTypes.ObjectId.isValid(id)).map((id) => new MongoTypes.ObjectId(id));
        catDocs = await Cat.find({ _id: { $in: validIds }, status: "published" }).select("_id title slug").lean();
        const order = new Map(props.categoryIds.map((id, i) => [id, i]));
        catDocs.sort((a: any, b: any) => (order.get(a._id.toString()) ?? 999) - (order.get(b._id.toString()) ?? 999));
    } else {
        catDocs = await Cat.find({ type: "blog-category", status: "published" }).select("_id title slug").sort({ title: 1 }).lean();
    }

    const tabs: Tab[] = catDocs.map((c: any) => ({
        _id: (c._id as Types.ObjectId).toString(),
        title: c.title,
        url: buildUrl(catPrefix, c.slug),
    }));

    const allPostsByCategory = tabs.length > 0
        ? await Promise.all(tabs.map((tab) =>
            Post.find({ type: "blog", status: "published", category: new MongoTypes.ObjectId(tab._id) })
                .select("_id title slug createdAt").sort({ createdAt: -1 }).limit(safeLimit).lean()
        ))
        : [];

    const allPosts = allPostsByCategory.flat();
    const infoMap: Record<string, Record<string, string>> = {};
    if (allPosts.length > 0) {
        const infos = await PostInfo.find({ postId: { $in: allPosts.map((p) => p._id as Types.ObjectId) }, name: { $in: ["image", "images", "excerpt"] } }).select("postId name value").lean();
        for (const info of infos) {
            const key = (info.postId as Types.ObjectId).toString();
            if (!infoMap[key]) infoMap[key] = {};
            infoMap[key][info.name] = info.value;
        }
    }

    const postsByCategory: Record<string, TabPost[]> = {};
    tabs.forEach((tab, i) => {
        postsByCategory[tab._id] = (allPostsByCategory[i] ?? []).map((p) => {
            const id = (p._id as Types.ObjectId).toString();
            const info = infoMap[id] ?? {};
            return {
                _id: id, title: p.title, slug: p.slug,
                postUrl: buildUrl(postPrefix, p.slug),
                categoryTitle: tab.title, categoryUrl: tab.url,
                createdAt: (p.createdAt as Date).toISOString(),
                image: resolveImage(info), excerpt: info.excerpt ?? "",
            };
        });
    });

    return { tabs, postsByCategory };
}

export default async function News8({
    title, categoryIds, limit, style = 2,
    columnsDesktop = 4, columnsTablet = 2, columnsMobile = 1, cardHeight = 250,
    showCategory = "true", showDate = "true", showLink = "true", colors,
}: News8Props) {
    const { tabs, postsByCategory } = await fetchData({ categoryIds, limit });

    return (
        <Style8
            title={title}
            tabs={tabs}
            postsByCategory={postsByCategory}
            colors={colors}
            columnsDesktop={Number(columnsDesktop) || 4}
            columnsTablet={Number(columnsTablet) || 2}
            columnsMobile={Number(columnsMobile) || 1}
            cardHeight={Number(cardHeight) || 250}
            showCategory={String(showCategory) !== "false"}
            showDate={String(showDate) !== "false"}
            showLink={String(showLink) !== "false"}
        />
    );
}
