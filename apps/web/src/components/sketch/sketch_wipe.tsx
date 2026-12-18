"use client";

import { motion } from "motion/react";
import type { CSSProperties, ReactNode } from "react";
import { usePrefersReducedMotion } from "@/components/motion/use_prefers_reduced_motion";
import { cn } from "@/lib/utils";

const wipe_ease = [0.45, 0, 0.2, 1] as const;
const wipe_mask =
    "[mask-image:linear-gradient(90deg,black_45%,transparent_55%)] [mask-size:260%_100%]";
const hidden_position = "100% 0%";
const shown_position = "0% 0%";

type SketchWipeProps = {
    shown: boolean;
    seconds?: number;
    label: string;
    class_name?: string;
    style?: CSSProperties;
    children: ReactNode;
};

export function SketchWipe({
    shown,
    seconds = 2.4,
    label,
    class_name,
    style,
    children,
}: SketchWipeProps) {
    const reduce_motion = usePrefersReducedMotion();
    const visible = shown || reduce_motion;
    return (
        <motion.div
            role="img"
            aria-label={label}
            className={cn(wipe_mask, class_name)}
            style={style}
            initial={{ maskPosition: hidden_position }}
            animate={{
                maskPosition: visible ? shown_position : hidden_position,
            }}
            transition={{
                duration: reduce_motion ? 0 : seconds,
                ease: wipe_ease,
            }}
        >
            {children}
        </motion.div>
    );
}
