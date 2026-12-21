"use client";

import {
    motion,
    useTransform,
    type MotionStyle,
    type MotionValue,
} from "motion/react";
import { usePrefersReducedMotion } from "./use_prefers_reduced_motion";

const spread = 8;

const fill_class =
    "[-webkit-text-fill-color:transparent] bg-clip-text bg-no-repeat [background-image:linear-gradient(90deg,currentColor_var(--fill_from),color-mix(in_srgb,currentColor_16%,transparent)_var(--fill_to))]";

type ScrollFillTextProps = {
    text: string;
    progress: MotionValue<number>;
    offset?: number;
    total?: number;
};

export function ScrollFillText({
    text,
    progress,
    offset = 0,
    total,
}: ScrollFillTextProps) {
    const reduce_motion = usePrefersReducedMotion();
    const length = fill_length(text);
    const count = (total ?? length) + spread;
    const fill_from = useTransform(
        progress,
        (value) => `${((value * count - spread - offset) / length) * 100}%`,
    );
    const fill_to = useTransform(
        progress,
        (value) => `${((value * count - offset) / length) * 100}%`,
    );
    const fill_style = {
        "--fill_from": fill_from,
        "--fill_to": fill_to,
    } as MotionStyle;
    if (reduce_motion) {
        return <span aria-hidden="true">{text}</span>;
    }
    return (
        <motion.span
            aria-hidden="true"
            className={fill_class}
            style={fill_style}
        >
            {text}
        </motion.span>
    );
}

export function fill_length(text: string) {
    return text.replaceAll(" ", "").length;
}
