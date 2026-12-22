"use client";

import { useMemo, type ReactNode } from "react";
import { motion } from "motion/react";
import { RevealPart } from "@/components/motion/reveal_part";
import { AvailabilityChip } from "@/components/ui/availability_chip";
import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/text";
import { card_variants } from "@/lib/motion_variants";
import { section_viewport } from "@/lib/section_motion";
import type { CodeToken } from "./code_visual";
import type { ShimmerThemeName } from "./shimmer/shimmer_themes";
import { ToolTag, type ToolTagData } from "./tool_tag";

export type UseCase = {
    id: string;
    title: string;
    body: string;
    tool: ToolTagData;
    metric: string;
    href: string;
    theme?: ShimmerThemeName;
    streaks?: "forward" | "mirrored";
    scene?: "browser" | "guide" | "connector";
    scene_title?: string;
    scene_leaves?: string[];
    command?: CodeToken[];
};

type UseCaseCardProps = {
    use_case: UseCase;
    learn_more_label: string;
    coming_label: string;
    background?: ReactNode;
    visual?: ReactNode;
    index?: number;
};

export function UseCaseCard({
    use_case,
    learn_more_label,
    coming_label,
    background,
    visual,
    index = 0,
}: UseCaseCardProps) {
    const variants = useMemo(() => card_variants(index), [index]);
    return (
        <motion.li
            variants={variants}
            initial="hidden"
            whileInView="shown"
            viewport={section_viewport}
            className="flex min-w-0 flex-col overflow-hidden rounded-[0.75rem] pb-[calc(var(--inset)+0.5rem)] card-surface sm:rounded-card"
        >
            <div className="@container relative isolate grid aspect-[3/2] w-full grid-cols-[minmax(0,1fr)] grid-rows-[minmax(0,1fr)] overflow-hidden p-(--inset)">
                {background}
                {visual}
            </div>
            <div className="flex flex-col gap-4 px-(--inset) pt-(--inset)">
                <RevealPart>
                    <Text as="h3" size="body" strong>
                        {use_case.title}
                    </Text>
                </RevealPart>
                <RevealPart>
                    <Text size="small" tone="muted" wrap="pretty">
                        {use_case.body}
                    </Text>
                </RevealPart>
            </div>
            <RevealPart className="mt-auto px-(--inset) pt-6">
                <div>
                    <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-x-4 gap-y-2.5">
                        <ToolTag
                            tool={use_case.tool}
                            coming_label={coming_label}
                            hide_chip
                            className="col-start-1 row-start-1"
                        />
                        {use_case.tool.availability === "coming" ? (
                            <AvailabilityChip
                                availability="coming"
                                label={coming_label}
                                className="col-start-1 row-start-2 justify-self-start"
                            />
                        ) : (
                            <Text
                                size="small"
                                tone="muted"
                                wrap="pretty"
                                className="col-start-1 row-start-2"
                            >
                                {use_case.metric}
                            </Text>
                        )}
                        <Button
                            size="sm"
                            href={use_case.href}
                            className="col-start-2 row-span-2 row-start-1 justify-self-end"
                        >
                            {learn_more_label}
                        </Button>
                    </div>
                </div>
            </RevealPart>
        </motion.li>
    );
}
