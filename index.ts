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

import { addHook, addBuilderElement, type PluginMeta } from "@/hook";
import news1Element from "./elements/News-1";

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
}
