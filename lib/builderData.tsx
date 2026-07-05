/**
 * plugin/alo/lib/builderData.tsx
 *
 * SERVER-ONLY. Registers server-side renderers for alo elements.
 */

import { registerBuilderElement } from "@/hook/builderDataHooks";
import News1 from "@/plugin/alo/ui/News-1";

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
