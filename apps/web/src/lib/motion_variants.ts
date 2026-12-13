import type { Variants } from "motion/react";
import { motion_presets, motion_timing } from "./motion_presets";

export type RevealKind = "rise" | "slide" | "settle";

function hidden_offset(kind: RevealKind, distance: number) {
    if (kind === "slide") {
        return { x: distance };
    }
    if (kind === "settle") {
        return { scale: 0.98 };
    }
    return { y: distance };
}

function shown_offset(kind: RevealKind) {
    if (kind === "slide") {
        return { x: 0 };
    }
    if (kind === "settle") {
        return { scale: 1 };
    }
    return { y: 0 };
}

export function reveal_variants(
    kind: RevealKind = "rise",
    distance = 16,
    delay = 0,
    blur = true,
): Variants {
    return {
        hidden: {
            opacity: 0,
            ...(blur ? { filter: "blur(6px)" } : {}),
            ...hidden_offset(kind, distance),
        },
        shown: {
            opacity: 1,
            ...(blur ? { filter: "blur(0px)" } : {}),
            ...shown_offset(kind),
            transition: { ...motion_presets.reveal, delay },
        },
    };
}

export function stagger_variants(stagger: number, delay = 0): Variants {
    return {
        hidden: {},
        shown: {
            transition: { staggerChildren: stagger, delayChildren: delay },
        },
    };
}

export const word_variants: Variants = {
    hidden: { y: "110%" },
    shown: { y: "0%", transition: motion_presets.reveal },
};

export function word_delay(text: string) {
    return text.split(" ").length * motion_timing.word_stagger;
}
