"use client";

import { useMemo } from "react";
import { motion, useTransform, type MotionValue } from "motion/react";
import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/text";
import { ShimmerBackdrop } from "@/sections/use_cases/shimmer/shimmer_backdrop";
import type { ShimmerThemeName } from "@/sections/use_cases/shimmer/shimmer_themes";
import { cn } from "@/lib/utils";
import { CardPath } from "./card_path";

export type ShowcaseSlot = "left" | "center" | "right";

export type ShowcaseItem = {
    id: string;
    eyebrow: string;
    title: string;
    body: string;
    href: string;
    action: string;
    theme: ShimmerThemeName;
    slot: ShowcaseSlot;
};

type ShowcaseCardProps = {
    item: ShowcaseItem;
    index: number;
    scrolled: MotionValue<number>;
};

const slot_class: Record<ShowcaseSlot, string> = {
    left: "min-[921px]:left-[3%]",
    center: "",
    right: "min-[921px]:left-[calc(96.5%-var(--card-w))]",
};

const card_shadow =
    "shadow-[0_0_0_0.5px_rgb(0_0_0/10%),4px_8px_16px_-6px_rgb(0_0_0/8%),12px_28px_56px_-18px_rgb(0_0_0/16%)]";

export function ShowcaseCard({
    item,
    index,
    scrolled,
}: ShowcaseCardProps) {
    const path = useMemo(() => new CardPath(index), [index]);
    const y = useTransform(scrolled, (value) => path.y(value));
    return (
        <motion.div
            className={cn(
                "absolute top-0 left-[calc(50%-var(--card-w)/2)] w-(--card-w) will-change-transform [--card-w:min(443px,calc(100%-2rem))]",
                slot_class[item.slot],
            )}
            style={{ y, zIndex: 10 + index }}
        >
            <article
                className={cn(
                    "pointer-events-auto flex min-w-0 flex-col overflow-hidden rounded-[0.75rem] bg-[#f4f4f4] pb-[calc(var(--inset)+0.5rem)] [--color-muted:#737373] sm:rounded-card",
                    card_shadow,
                )}
            >
                <div className="relative isolate aspect-[3/2] w-full overflow-hidden">
                    <ShimmerBackdrop
                        theme={item.theme}
                        className="absolute inset-0 -z-10"
                    />
                </div>
                <div className="flex flex-col gap-4 px-(--inset) pt-(--inset)">
                    <span className="font-mono type-micro text-muted [font-variant-ligatures:none]">
                        {item.eyebrow}
                    </span>
                    <Text as="h3" size="body" strong>
                        {item.title}
                    </Text>
                    <Text size="small" tone="muted" wrap="pretty">
                        {item.body}
                    </Text>
                </div>
                <div className="px-(--inset) pt-6">
                    <Button variant="light" size="sm" href={item.href}>
                        {item.action}
                    </Button>
                </div>
            </article>
        </motion.div>
    );
}
