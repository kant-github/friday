"use client";

import { Fragment, useMemo } from "react";
import { motion } from "motion/react";
import { motion_timing } from "@/lib/motion_presets";
import { stagger_variants, word_variants } from "@/lib/motion_variants";
import { cn } from "@/lib/utils";
import { play_props, type RevealTrigger } from "./play_props";

type RevealTextProps = {
    text: string;
    trigger?: RevealTrigger;
    delay?: number;
    stagger?: number;
    className?: string;
};

export function RevealText({
    text,
    trigger = "view",
    delay = 0,
    stagger = motion_timing.word_stagger,
    className,
}: RevealTextProps) {
    const words = useMemo(() => text.split(" "), [text]);
    const variants = useMemo(
        () => stagger_variants(stagger, delay),
        [stagger, delay],
    );
    return (
        <motion.span
            className={cn("inline", className)}
            variants={variants}
            {...play_props(trigger, 0.5)}
        >
            {words.map((word, index) => (
                <Fragment key={index}>
                    {index > 0 && " "}
                    <span className="-mb-[0.14em] inline-block overflow-hidden pb-[0.14em] align-top">
                        <motion.span
                            className="inline-block"
                            variants={word_variants}
                        >
                            {word}
                        </motion.span>
                    </span>
                </Fragment>
            ))}
        </motion.span>
    );
}
