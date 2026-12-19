import type { TargetAndTransition, Variants } from "motion/react";
import { motion_presets, motion_timing } from "./motion_presets";
import { section_timing } from "./section_motion";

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

export type PartKind = "rise" | "slide" | "pop" | "fade" | "wipe";

type PartStates = {
    hidden: TargetAndTransition;
    shown: TargetAndTransition;
};

const part_states: Record<PartKind, PartStates> = {
    rise: { hidden: { opacity: 0, y: 12 }, shown: { opacity: 1, y: 0 } },
    slide: { hidden: { opacity: 0, x: -10 }, shown: { opacity: 1, x: 0 } },
    pop: {
        hidden: { opacity: 0, scale: 0.6 },
        shown: { opacity: 1, scale: 1 },
    },
    fade: { hidden: { opacity: 0 }, shown: { opacity: 1 } },
    wipe: {
        hidden: { clipPath: "inset(0% 100% 0% 0%)" },
        shown: { clipPath: "inset(0% 0% 0% 0%)" },
    },
};

export function part_variants(kind: PartKind = "rise", delay = 0): Variants {
    const states = part_states[kind];
    return {
        hidden: states.hidden,
        shown: {
            ...states.shown,
            transition: { ...motion_presets.reveal, delay },
        },
    };
}

export function card_variants(index: number): Variants {
    const delay = index * section_timing.card_stagger;
    return {
        hidden: { opacity: 0, y: 20 },
        shown: {
            opacity: 1,
            y: 0,
            transition: {
                ...motion_presets.reveal,
                delay,
                delayChildren: delay + section_timing.beat,
                staggerChildren: section_timing.inner_stagger,
            },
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
