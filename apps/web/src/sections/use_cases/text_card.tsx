"use client";

import { useMemo } from "react";
import { motion } from "motion/react";
import { RevealPart, RevealSequence } from "@/components/motion/reveal_part";
import {
    AvailabilityChip,
    type Availability,
} from "@/components/ui/availability_chip";
import { Text } from "@/components/ui/text";
import { card_variants } from "@/lib/motion_variants";
import { section_viewport } from "@/lib/section_motion";

export type TextFeature = {
    id: string;
    eyebrow: string;
    availability: Availability;
    title: string;
    body: string;
    tags: string[];
};

type TextCardProps = {
    feature: TextFeature;
    coming_label: string;
    index?: number;
};

export function TextCard({ feature, coming_label, index = 0 }: TextCardProps) {
    const variants = useMemo(() => card_variants(index), [index]);
    return (
        <motion.li
            variants={variants}
            initial="hidden"
            whileInView="shown"
            viewport={section_viewport}
            className="flex min-w-0 flex-col justify-between gap-12 rounded-[0.75rem] p-6 card-surface sm:rounded-card sm:p-8"
        >
            <div className="flex flex-col gap-5">
                <RevealPart className="flex h-5 items-center gap-2.5">
                    <span className="font-mono type-micro text-muted [font-variant-ligatures:none]">
                        {feature.eyebrow}
                    </span>
                    <AvailabilityChip
                        availability={feature.availability}
                        label={coming_label}
                    />
                </RevealPart>
                <RevealPart>
                    <Text as="h3" size="lead" strong wrap="balance">
                        {feature.title}
                    </Text>
                </RevealPart>
                <RevealPart>
                    <Text
                        size="small"
                        tone="muted"
                        wrap="pretty"
                        className="max-w-[34ch]"
                    >
                        {feature.body}
                    </Text>
                </RevealPart>
            </div>
            <RevealSequence as="ul" className="flex flex-wrap gap-1.5">
                {feature.tags.map((tag) => (
                    <RevealPart
                        as="li"
                        key={tag}
                        className="rounded-full bg-black/[0.04] px-2.5 py-1 type-micro text-ink/70"
                    >
                        {tag}
                    </RevealPart>
                ))}
            </RevealSequence>
        </motion.li>
    );
}
