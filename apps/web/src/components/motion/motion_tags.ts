import { motion } from "motion/react";

export const motion_tags = {
    div: motion.div,
    li: motion.li,
    ul: motion.ul,
    ol: motion.ol,
    p: motion.p,
    span: motion.span,
} as const;

export type MotionTag = keyof typeof motion_tags;

export type MotionDiv = typeof motion.div;
