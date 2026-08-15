"use client";

import { useState, useEffect } from "react";
import { Icon } from "@iconify/react";
import {
    Text,
    NumberControl,
    Dimensions,
    AlignSelf,
    Section,
    ColorPickerPopup,
    Tabs,
    Typography,
    Border,
    Toggle,
} from "@/components/builder/controls";
import { xFetch } from "@/lib/express";
import News2Client from "@/plugin/alo/ui/News-2Client";
import { CategorySorter } from "../lib/CategorySorter";

// ─── Element definition ─────────────────────────────────────────────────────

const news2Element = {
    type:     "news-2",
    category: "News",
    label:    "News 2",
    icon:     "solar:sun-broken",

    schema: {
        content: {
            style:        2,
            title:        "",
            categoryIds:  [] as string[],
            limit:        6,
            columnsDesktop: 3,
            columnsMobile:  1,
            showCategory: "true",
            showDate:     "true",
            showLink:     "true",
        },
        style: {
            titleColor:          "",
            titleHoverColor:     "",
            titleTypography:     {
                fontFamily: "", fontSize: 20, fontSizeUnit: "px",
                fontWeight: "700", textTransform: "", fontStyle: "",
                textDecoration: "", lineHeight: 0, lineHeightUnit: "px",
                letterSpacing: 0, letterSpacingUnit: "px",
                wordSpacing: 0, wordSpacingUnit: "px",
            },
            activeTabColor:      "#6366f1",
            activeTabTextColor:  "#ffffff",
            inactiveTabColor:    "",
            inactiveTabTextColor: "",
            border:              {},
        },
        advanced: {
            margin:    { top: 0, right: 0, bottom: 0, left: 0, unit: "px" },
            padding:   { top: 0, right: 0, bottom: 0, left: 0, unit: "px" },
            alignSelf: "auto",
        },
    },

    controls: [
        // ═══════════════════════════════════════════════════════ LAYOUT ══════
        {
            tab:     "Layout",
            section: "Content",
            controls: [
                {
                    name:       "title",
                    responsive: false,
                    render:     (value: any, onChange: any) => (
                        <Section label="Section Title" defaultOpen>
                            <Text label="Title" value={value ?? ""} onChange={onChange} />
                        </Section>
                    ),
                },
                {
                    name:       "categoryIds",
                    responsive: false,
                    render:     (value: any, onChange: any) => (
                        <Section label="Categories" defaultOpen>
                            <CategorySorter value={value ?? []} onChange={onChange} />
                        </Section>
                    ),
                },
                {
                    name:       "limit",
                    responsive: false,
                    render:     (value: any, onChange: any) => (
                        <Section label="Number of Posts">
                            <NumberControl label="Limit" value={value ?? 6} onChange={onChange} min={2} max={20} />
                        </Section>
                    ),
                },
                {
                    name:       "columnsDesktop",
                    responsive: false,
                    render:     (value: any, onChange: any) => (
                        <Section label="Desktop Layout">
                            <NumberControl label="Posts per row (desktop)" value={value ?? 3} onChange={onChange} min={1} max={6} />
                        </Section>
                    ),
                },
                {
                    name:       "columnsMobile",
                    responsive: false,
                    render:     (value: any, onChange: any) => (
                        <Section label="Mobile Layout">
                            <NumberControl label="Posts per row (mobile)" value={value ?? 1} onChange={onChange} min={1} max={4} />
                        </Section>
                    ),
                },
                {
                    name:       "showCategory",
                    responsive: false,
                    render:     (value: any, onChange: any) => (
                        <Section label="Display">
                            <Toggle label="Show Category" value={value !== "false"} onChange={(v: boolean) => onChange(v ? "true" : "false")} />
                        </Section>
                    ),
                },
                {
                    name:       "showDate",
                    responsive: false,
                    render:     (value: any, onChange: any) => (
                        <Section label="Display">
                            <Toggle label="Show Date" value={value !== "false"} onChange={(v: boolean) => onChange(v ? "true" : "false")} />
                        </Section>
                    ),
                },
                {
                    name:       "showLink",
                    responsive: false,
                    render:     (value: any, onChange: any) => (
                        <Section label="Display">
                            <Toggle label="Show Link" value={value !== "false"} onChange={(v: boolean) => onChange(v ? "true" : "false")} />
                        </Section>
                    ),
                },
            ],
        },

        // ════════════════════════════════════════════════════════ STYLE ══════
        {
            tab:     "Style",
            section: "Title",
            controls: [
                {
                    name:       "titleColor",
                    responsive: false,
                    render:     (value: any, onChange: any, { schema, updateSchema }: any) => (
                        <Section label="Title Color" defaultOpen>
                            <Tabs tabs={[
                                {
                                    label:   "Normal",
                                    content: <ColorPickerPopup label="Color" value={value ?? ""} onChange={onChange} />,
                                },
                                {
                                    label:   "Hover",
                                    content: <ColorPickerPopup label="Color"
                                        value={schema.style?.titleHoverColor ?? ""}
                                        onChange={(v: string) => updateSchema("style", "titleHoverColor", v)} />,
                                },
                            ]} />
                        </Section>
                    ),
                },
                {
                    name:       "titleTypography",
                    responsive: true,
                    render:     (value: any, onChange: any) => (
                        <Section label="Title Typography">
                            <Typography value={value} onChange={onChange} />
                        </Section>
                    ),
                },
            ],
        },

        {
            tab:     "Style",
            section: "Active Tab",
            controls: [
                {
                    name:       "activeTabColor",
                    responsive: false,
                    render:     (value: any, onChange: any) => (
                        <Section label="Active Tab" defaultOpen>
                            <ColorPickerPopup label="Background" value={value ?? "#6366f1"} onChange={onChange} />
                        </Section>
                    ),
                },
                {
                    name:       "activeTabTextColor",
                    responsive: false,
                    render:     (value: any, onChange: any) => (
                        <Section label="Active Tab Text">
                            <ColorPickerPopup label="Text Color" value={value ?? "#ffffff"} onChange={onChange} />
                        </Section>
                    ),
                },
            ],
        },

        {
            tab:     "Style",
            section: "Inactive Tab",
            controls: [
                {
                    name:       "inactiveTabColor",
                    responsive: false,
                    render:     (value: any, onChange: any) => (
                        <Section label="Inactive Tab" defaultOpen>
                            <ColorPickerPopup label="Background" value={value ?? ""} onChange={onChange} />
                        </Section>
                    ),
                },
                {
                    name:       "inactiveTabTextColor",
                    responsive: false,
                    render:     (value: any, onChange: any) => (
                        <Section label="Inactive Tab Text">
                            <ColorPickerPopup label="Text Color" value={value ?? ""} onChange={onChange} />
                        </Section>
                    ),
                },
            ],
        },

        {
            tab:     "Style",
            section: "Border",
            controls: [
                {
                    name:       "border",
                    responsive: false,
                    render:     (value: any, onChange: any) => (
                        <Section label="Header Border">
                            <Border value={value ?? {}} onChange={onChange} />
                        </Section>
                    ),
                },
            ],
        },

        // ══════════════════════════════════════════════════════ ADVANCED ═════
        {
            tab:     "Advanced",
            section: "Spacing",
            controls: [
                {
                    name:       "margin",
                    responsive: true,
                    render:     (value: any, onChange: any) => (
                        <Dimensions type="margin" value={value} onChange={onChange} />
                    ),
                },
                {
                    name:       "padding",
                    responsive: true,
                    render:     (value: any, onChange: any) => (
                        <Dimensions type="padding" value={value} onChange={onChange} />
                    ),
                },
                {
                    name:       "alignSelf",
                    responsive: true,
                    render:     (value: any, onChange: any) => (
                        <AlignSelf value={value} onChange={onChange} />
                    ),
                },
            ],
        },
    ],

    render: (element: any) => {
        const c = element.schema?.content ?? {};
        const s = element.schema?.style   ?? {};
        return (
            <News2Client
                title={c.title       ?? ""}
                categoryIds={c.categoryIds ?? []}
                limit={c.limit       ?? 6}
                style={c.style       ?? 2}
                columnsDesktop={Number(c.columnsDesktop) || 3}
                columnsMobile={Number(c.columnsMobile) || 1}
                showCategory={c.showCategory ?? "true"}
                showDate={c.showDate ?? "true"}
                showLink={c.showLink ?? "true"}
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
    },
};

export default news2Element;
