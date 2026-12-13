import type { Transition } from "motion/react";

const ease_out_expo = [0.16, 1, 0.3, 1] as const;

export const motion_presets = {
    slide: { type: "spring", duration: 0.6, bounce: 0 },
    fade: { duration: 0.3, ease: [0.4, 0, 0.2, 1] },
    accordion: { duration: 0.3, ease: [0.4, 0, 0.2, 1] },
    soft: { duration: 0.5, ease: [0.2, 0.8, 0.2, 1] },
    reveal: { duration: 0.9, ease: ease_out_expo },
    reveal_fast: { duration: 0.6, ease: ease_out_expo },
    hover: { duration: 0.2, ease: [0.4, 0, 0.2, 1] },
    terminal_line: { duration: 0.35, ease: ease_out_expo },
} satisfies Record<string, Transition>;

export const motion_timing = {
    stagger: 0.06,
    word_stagger: 0.04,
} as const;
