"use client";

import { useMemo } from "react";
import { motion } from "motion/react";
import { play_props, type RevealTrigger } from "@/components/motion/play_props";
import { MaskedWords } from "@/components/motion/reveal_text";
import { stagger_variants } from "@/lib/motion_variants";
import { section_timing } from "@/lib/section_motion";
import { Text } from "./text";

type SectionTitleProps = {
    title: string;
    faded: string;
    as?: "h1" | "h2" | "h3";
    trigger?: RevealTrigger;
    delay?: number;
    className?: string;
};

export function SectionTitle({
    title,
    faded,
    as = "h2",
    trigger = "view",
    delay = 0,
    className,
}: SectionTitleProps) {
    const variants = useMemo(
        () => stagger_variants(section_timing.title_stagger, delay),
        [delay],
    );
    return (
        <Text as={as} size="title" wrap="balance" className={className}>
            <motion.span
                className="block"
                variants={variants}
                {...play_props(trigger)}
            >
                <MaskedWords text={title} />{" "}
                <span className="block font-light text-faded">
                    <MaskedWords text={faded} />
                </span>
            </motion.span>
        </Text>
    );
}
