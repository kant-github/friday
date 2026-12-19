"use client";

import { useMemo, type ReactNode } from "react";
import { section_timing } from "@/lib/section_motion";
import {
    part_variants,
    stagger_variants,
    type PartKind,
} from "@/lib/motion_variants";
import { motion_tags, type MotionDiv, type MotionTag } from "./motion_tags";
import { play_props, type RevealTrigger } from "./play_props";

type RevealSequenceProps = {
    as?: MotionTag;
    stagger?: number;
    delay?: number;
    trigger?: RevealTrigger;
    role?: string;
    className?: string;
    children: ReactNode;
};

export function RevealSequence({
    as = "div",
    stagger = section_timing.inner_stagger,
    delay = 0,
    trigger = "inherit",
    role,
    className,
    children,
}: RevealSequenceProps) {
    const Tag = motion_tags[as] as MotionDiv;
    const variants = useMemo(
        () => stagger_variants(stagger, delay),
        [stagger, delay],
    );
    return (
        <Tag
            role={role}
            className={className}
            variants={variants}
            {...play_props(trigger)}
        >
            {children}
        </Tag>
    );
}

type RevealPartProps = {
    as?: MotionTag;
    kind?: PartKind;
    delay?: number;
    trigger?: RevealTrigger;
    aria_hidden?: boolean;
    className?: string;
    children?: ReactNode;
};

export function RevealPart({
    as = "div",
    kind = "rise",
    delay = 0,
    trigger = "inherit",
    aria_hidden,
    className,
    children,
}: RevealPartProps) {
    const Tag = motion_tags[as] as MotionDiv;
    const variants = useMemo(() => part_variants(kind, delay), [kind, delay]);
    return (
        <Tag
            aria-hidden={aria_hidden}
            className={className}
            variants={variants}
            {...play_props(trigger)}
        >
            {children}
        </Tag>
    );
}
