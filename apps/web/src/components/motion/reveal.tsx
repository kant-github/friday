"use client";

import { useMemo, type ReactNode } from "react";
import { reveal_variants, type RevealKind } from "@/lib/motion_variants";
import { motion_tags, type MotionDiv, type MotionTag } from "./motion_tags";
import { play_props, type RevealTrigger } from "./play_props";

type RevealProps = {
    as?: MotionTag;
    kind?: RevealKind;
    distance?: number;
    delay?: number;
    trigger?: RevealTrigger;
    amount?: number;
    blur?: boolean;
    className?: string;
    children: ReactNode;
};

export function Reveal({
    as = "div",
    kind = "rise",
    distance = 16,
    delay = 0,
    trigger = "view",
    amount,
    blur = true,
    className,
    children,
}: RevealProps) {
    const Tag = motion_tags[as] as MotionDiv;
    const variants = useMemo(
        () => reveal_variants(kind, distance, delay, blur),
        [kind, distance, delay, blur],
    );
    return (
        <Tag
            className={className}
            variants={variants}
            {...play_props(trigger, amount)}
        >
            {children}
        </Tag>
    );
}
