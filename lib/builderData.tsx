/**
 * plugin/alo/lib/builderData.tsx
 *
 * SERVER-ONLY. Registers server-side renderers for alo elements.
 */

import { registerBuilderElement } from "@/hook/builderDataHooks";
import News1 from "@/plugin/alo/ui/News-1";
import News2 from "@/plugin/alo/ui/News-2";
import News3 from "@/plugin/alo/ui/News-3";
import News4 from "@/plugin/alo/ui/News-4";
import News5 from "@/plugin/alo/ui/News-5";
import News6 from "@/plugin/alo/ui/News-6";
import News7 from "@/plugin/alo/ui/News-7";
import News8 from "@/plugin/alo/ui/News-8";

registerBuilderElement("news-1", (schema) => {
    const c = schema?.content ?? {};
    const s = schema?.style   ?? {};

    return (
        <News1
            title={c.title ?? ""}
            categoryIds={c.categoryIds ?? []}
            limit={c.limit ?? 6}
            style={c.style ?? 1}
            showCategory={String(c.showCategory ?? "true")}
            showDate={String(c.showDate ?? "true")}
            showLink={String(c.showLink ?? "true")}
            colors={{
                active:       s.activeTabColor       || "#6366f1",
                activeText:   s.activeTabTextColor   || "#ffffff",
                inactive:     s.inactiveTabColor     || "",
                inactiveText: s.inactiveTabTextColor || "",
                title:        s.titleColor           || "",
                titleHover:   s.titleHoverColor      || "",
            }}
        />
    );
});

registerBuilderElement("news-2", (schema) => {
    const c = schema?.content ?? {};
    const s = schema?.style   ?? {};

    return (
        <News2
            title={c.title ?? ""}
            categoryIds={c.categoryIds ?? []}
            limit={c.limit ?? 6}
            style={c.style ?? 2}
            columnsDesktop={Number(c.columnsDesktop) || 3}
            columnsMobile={Number(c.columnsMobile) || 1}
            showCategory={String(c.showCategory ?? "true")}
            showDate={String(c.showDate ?? "true")}
            showLink={String(c.showLink ?? "true")}
            colors={{
                active:       s.activeTabColor       || "#6366f1",
                activeText:   s.activeTabTextColor   || "#ffffff",
                inactive:     s.inactiveTabColor     || "",
                inactiveText: s.inactiveTabTextColor || "",
                title:        s.titleColor           || "",
                titleHover:   s.titleHoverColor      || "",
            }}
        />
    );
});

registerBuilderElement("news-3", (schema) => {
    const c = schema?.content ?? {};
    const s = schema?.style   ?? {};

    return (
        <News3
            title={c.title ?? ""}
            categoryIds={c.categoryIds ?? []}
            limit={c.limit ?? 6}
            style={c.style ?? 3}
            columnsDesktop={Number(c.columnsDesktop) || 4}
            columnsMobile={Number(c.columnsMobile) || 2}
            showCategory={String(c.showCategory ?? "true")}
            showDate={String(c.showDate ?? "true")}
            showLink={String(c.showLink ?? "true")}
            colors={{
                active:       s.activeTabColor       || "#6366f1",
                activeText:   s.activeTabTextColor   || "#ffffff",
                inactive:     s.inactiveTabColor     || "",
                inactiveText: s.inactiveTabTextColor || "",
                title:        s.titleColor           || "",
                titleHover:   s.titleHoverColor      || "",
            }}
        />
    );
});

registerBuilderElement("news-4", (schema) => {
    const c = schema?.content ?? {};
    const s = schema?.style   ?? {};

    return (
        <News4
            title={c.title ?? ""}
            categoryIds={c.categoryIds ?? []}
            limit={c.limit ?? 6}
            style={c.style ?? 4}
            columnsDesktop={Number(c.columnsDesktop) || 3}
            columnsMobile={Number(c.columnsMobile) || 1}
            showCategory={String(c.showCategory ?? "true")}
            showDate={String(c.showDate ?? "true")}
            showLink={String(c.showLink ?? "true")}
            colors={{
                active:       s.activeTabColor       || "#6366f1",
                activeText:   s.activeTabTextColor   || "#ffffff",
                inactive:     s.inactiveTabColor     || "",
                inactiveText: s.inactiveTabTextColor || "",
                title:        s.titleColor           || "",
                titleHover:   s.titleHoverColor      || "",
            }}
        />
    );
});

registerBuilderElement("news-5", (schema) => {
    const c = schema?.content ?? {};
    const s = schema?.style   ?? {};

    return (
        <News5
            title={c.title ?? ""}
            categoryIds={c.categoryIds ?? []}
            limit={c.limit ?? 7}
            style={c.style ?? 5}
            columnsDesktop={Number(c.columnsDesktop) || 3}
            columnsMobile={Number(c.columnsMobile) || 1}
            showCategory={String(c.showCategory ?? "true")}
            showDate={String(c.showDate ?? "true")}
            showLink={String(c.showLink ?? "true")}
            colors={{
                active:       s.activeTabColor       || "#6366f1",
                activeText:   s.activeTabTextColor   || "#ffffff",
                inactive:     s.inactiveTabColor     || "",
                inactiveText: s.inactiveTabTextColor || "",
                title:        s.titleColor           || "",
                titleHover:   s.titleHoverColor      || "",
            }}
        />
    );
});

registerBuilderElement("news-6", (schema) => {
    const c = schema?.content ?? {};
    const s = schema?.style   ?? {};

    return (
        <News6
            title={c.title ?? ""}
            categoryIds={c.categoryIds ?? []}
            limit={c.limit ?? 5}
            style={c.style ?? 6}
            columnsDesktop={Number(c.columnsDesktop) || 1}
            columnsMobile={Number(c.columnsMobile) || 1}
            showCategory={String(c.showCategory ?? "true")}
            showDate={String(c.showDate ?? "true")}
            showLink={String(c.showLink ?? "true")}
            colors={{
                active:       s.activeTabColor       || "#6366f1",
                activeText:   s.activeTabTextColor   || "#ffffff",
                inactive:     s.inactiveTabColor     || "",
                inactiveText: s.inactiveTabTextColor || "",
                title:        s.titleColor           || "",
                titleHover:   s.titleHoverColor      || "",
            }}
        />
    );
});

registerBuilderElement("news-7", (schema) => {
    const c = schema?.content ?? {};
    const s = schema?.style   ?? {};

    return (
        <News7
            title={c.title ?? ""}
            categoryIds={c.categoryIds ?? []}
            limit={c.limit ?? 5}
            style={c.style ?? 7}
            columnsDesktop={Number(c.columnsDesktop) || 2}
            columnsMobile={Number(c.columnsMobile) || 1}
            showCategory={String(c.showCategory ?? "true")}
            showDate={String(c.showDate ?? "true")}
            showLink={String(c.showLink ?? "true")}
            colors={{
                active:       s.activeTabColor       || "#6366f1",
                activeText:   s.activeTabTextColor   || "#ffffff",
                inactive:     s.inactiveTabColor     || "",
                inactiveText: s.inactiveTabTextColor || "",
                title:        s.titleColor           || "",
                titleHover:   s.titleHoverColor      || "",
            }}
        />
    );
});

registerBuilderElement("news-8", (schema) => {
    const c = schema?.content ?? {};
    const s = schema?.style   ?? {};

    return (
        <News8
            title={c.title ?? ""}
            categoryIds={c.categoryIds ?? []}
            limit={c.limit ?? 4}
            style={c.style ?? 8}
            columnsDesktop={Number(c.columnsDesktop) || 4}
            columnsTablet={Number(c.columnsTablet) || 2}
            columnsMobile={Number(c.columnsMobile) || 1}
            cardHeight={Number(c.cardHeight) || 250}
            showCategory={String(c.showCategory ?? "true")}
            showDate={String(c.showDate ?? "true")}
            showLink={String(c.showLink ?? "true")}
            colors={{
                active:       s.activeTabColor       || "#6366f1",
                activeText:   s.activeTabTextColor   || "#ffffff",
                inactive:     s.inactiveTabColor     || "",
                inactiveText: s.inactiveTabTextColor || "",
                title:        s.titleColor           || "",
                titleHover:   s.titleHoverColor      || "",
            }}
        />
    );
});
