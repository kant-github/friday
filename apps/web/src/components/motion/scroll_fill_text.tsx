"use client";

import { motion, useTransform, type MotionValue } from "motion/react";
import { Fragment, useMemo } from "react";
import { usePrefersReducedMotion } from "./use_prefers_reduced_motion";

const faded_opacity = 0.16;
const spread = 8;

type FillCharProps = {
    char: string;
    progress: MotionValue<number>;
    from: number;
    to: number;
};

function FillChar({ char, progress, from, to }: FillCharProps) {
    const reduce_motion = usePrefersReducedMotion();
    const opacity = useTransform(progress, [from, to], [faded_opacity, 1]);
    return (
        <motion.span style={reduce_motion ? undefined : { opacity }}>
            {char}
        </motion.span>
    );
}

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
    const words = useMemo(() => {
        const parts = text.split(" ");
        return parts.map((word, index) => {
            const before = parts.slice(0, index);
            const start = before.reduce(
                (sum, part) => sum + part.length,
                offset,
            );
            return { word, start };
        });
    }, [text, offset]);
    const count = (total ?? fill_length(text)) + spread;
    return (
        <span aria-hidden="true">
            {words.map(({ word, start }, word_index) => (
                <Fragment key={word_index}>
                    {word_index > 0 && " "}
                    <span className="inline-block whitespace-nowrap">
                        {Array.from(word).map((char, char_index) => {
                            const index = start + char_index;
                            return (
                                <FillChar
                                    key={char_index}
                                    char={char}
                                    progress={progress}
                                    from={index / count}
                                    to={(index + spread) / count}
                                />
                            );
                        })}
                    </span>
                </Fragment>
            ))}
        </span>
    );
}

export function fill_length(text: string) {
    return text.replaceAll(" ", "").length;
}
