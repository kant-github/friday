"use client";

import {
    motion,
    useTransform,
    type MotionValue,
    type Variants,
} from "motion/react";
import { RevealWords } from "@/components/motion/reveal_words";
import { Text } from "@/components/ui/text";
import { part_variants, stagger_variants } from "@/lib/motion_variants";
import { section_timing, section_viewport } from "@/lib/section_motion";
import { cn } from "@/lib/utils";

export type TimelineStepData = {
    id: string;
    date: string;
    body: string;
};

const step_variants: Variants = stagger_variants(section_timing.inner_stagger);
const dot_variants = part_variants("pop");
const date_variants = part_variants("slide");
const line_variants = part_variants("fade");
const step_viewport = { ...section_viewport, amount: 0.4 };

type TimelineStepProps = {
    step: TimelineStepData;
    index: number;
    count: number;
    progress: MotionValue<number>;
    is_reached: boolean;
    is_current: boolean;
};

export function TimelineStep({
    step,
    index,
    count,
    progress,
    is_reached,
    is_current,
}: TimelineStepProps) {
    const is_last = index === count - 1;
    const span = count > 1 ? 1 / (count - 1) : 1;
    const segment = useTransform(
        progress,
        [index * span, (index + 1) * span],
        [0, 1],
    );
    return (
        <motion.li
            className="grid grid-cols-[0.625rem_minmax(0,1fr)] gap-x-8 gap-y-6 sm:gap-x-12"
            variants={step_variants}
            initial="hidden"
            whileInView="shown"
            viewport={step_viewport}
        >
            <motion.div
                className="relative flex items-center justify-center"
                variants={dot_variants}
            >
                {is_current && (
                    <span className="absolute size-2.5 rounded-full bg-mark" />
                )}
                <span
                    className={cn(
                        "relative size-2.5 rounded-full transition-colors duration-500 ease-standard",
                        is_reached ? "bg-mark" : "bg-black/10",
                    )}
                />
            </motion.div>
            <motion.div variants={date_variants}>
                <Text
                    as="h3"
                    size="large"
                    tone="inherit"
                    className={cn(
                        "transition-colors duration-500 ease-standard",
                        is_current ? "text-ink" : "text-black/35",
                    )}
                >
                    {step.date}
                </Text>
            </motion.div>
            <motion.div
                className="relative flex justify-center"
                variants={line_variants}
            >
                {!is_last && (
                    <span className="absolute top-0 bottom-3 w-px overflow-hidden bg-black/10">
                        <motion.span
                            className="absolute inset-0 origin-top bg-ink/60"
                            style={{ scaleY: segment }}
                        />
                    </span>
                )}
            </motion.div>
            <Text
                size="body"
                tone="inherit"
                wrap="pretty"
                className={cn(
                    "max-w-xl transition-colors duration-500 ease-standard",
                    is_current ? "text-muted" : "text-black/25",
                    !is_last && "pb-20 sm:pb-24",
                )}
            >
                <RevealWords text={step.body} trigger="inherit" />
            </Text>
        </motion.li>
    );
}
