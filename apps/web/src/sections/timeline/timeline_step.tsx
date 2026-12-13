"use client";

import { motion, useTransform, type MotionValue } from "motion/react";
import { Text } from "@/components/ui/text";
import { motion_presets } from "@/lib/motion_presets";
import { cn } from "@/lib/utils";

export type TimelineStepData = {
    id: string;
    date: string;
    body: string;
};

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
            initial={{ opacity: 0, y: 24, filter: "blur(6px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true, amount: 0.6 }}
            transition={motion_presets.reveal}
        >
            <div className="relative flex items-center justify-center">
                {is_current && (
                    <span className="absolute size-2.5 rounded-full bg-ink" />
                )}
                <span
                    className={cn(
                        "relative size-2.5 rounded-full transition-colors duration-500 ease-standard",
                        is_reached ? "bg-ink" : "bg-black/10",
                    )}
                />
            </div>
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
            <div className="relative flex justify-center">
                {!is_last && (
                    <span className="absolute top-0 bottom-3 w-px overflow-hidden bg-black/10">
                        <motion.span
                            className="absolute inset-0 origin-top bg-ink/60"
                            style={{ scaleY: segment }}
                        />
                    </span>
                )}
            </div>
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
                {step.body}
            </Text>
        </motion.li>
    );
}
