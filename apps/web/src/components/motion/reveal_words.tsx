"use client";

import { Fragment, useMemo } from "react";
import { motion, type Variants } from "motion/react";
import { motion_presets } from "@/lib/motion_presets";
import { stagger_variants } from "@/lib/motion_variants";
import { cn } from "@/lib/utils";
import { play_props, type RevealTrigger } from "./play_props";

const wash_variants: Variants = {
    hidden: { opacity: 0, y: 8, filter: "blur(4px)" },
    shown: {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        transition: motion_presets.reveal,
    },
};

type RevealWordsProps = {
    text: string;
    trigger?: RevealTrigger;
    delay?: number;
    stagger?: number;
    className?: string;
};

export function RevealWords({
    text,
    trigger = "view",
    delay = 0,
    stagger = 0.014,
    className,
}: RevealWordsProps) {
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
                    <motion.span
                        className="inline-block"
                        variants={wash_variants}
                    >
                        {word}
                    </motion.span>
                </Fragment>
            ))}
        </motion.span>
    );
}
