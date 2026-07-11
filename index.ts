/**
 * plugin/alo/index.ts — Alo News plugin.
 *
 * Extends the core blog post type with:
 *   - Blog box templates (blog-box type)
 *   - Blog category layouts with real posts + active box
 *   - Alo News builder element (multi-category post feed)
 *
 * NO server-only / Mongoose imports here — server hooks live in serverHooks.ts.
 */

import { addBuilderElement, type PluginMeta } from "@/hook";
import news1Element from "./elements/News-1";
import news2Element from "./elements/News-2";
import news3Element from "./elements/News-3";
import news4Element from "./elements/News-4";
import news5Element from "./elements/News-5";
import news6Element from "./elements/News-6";
import news7Element from "./elements/News-7";
import news8Element from "./elements/News-8";


export const PLUGINS: PluginMeta = {
    nx:          "com.system.alo",
    name:        "alo",
    version:     "1.0.0",
    description: "Alo news cards and category layouts with dynamic style selection.",
    author:      "System",
    path:        "https://github.com/HOTLancerX/alo.git",
    icon:        "solar:newspaper-bold",
    color:       "from-emerald-500 to-teal-600",
};

export function register() {
    addBuilderElement(news1Element, PLUGINS.nx);
    addBuilderElement(news2Element, PLUGINS.nx);
    addBuilderElement(news3Element, PLUGINS.nx);
    addBuilderElement(news4Element, PLUGINS.nx);
    addBuilderElement(news5Element, PLUGINS.nx);
    addBuilderElement(news6Element, PLUGINS.nx);
    addBuilderElement(news7Element, PLUGINS.nx);
    addBuilderElement(news8Element, PLUGINS.nx);
}
