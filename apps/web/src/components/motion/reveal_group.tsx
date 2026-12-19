"use client";

import { useMemo, type ReactNode } from "react";
import { motion_timing } from "@/lib/motion_presets";
import {
    reveal_variants,
    stagger_variants,
    type RevealKind,
} from "@/lib/motion_variants";
import { motion_tags, type MotionDiv, type MotionTag } from "./motion_tags";
import { play_props, type RevealTrigger } from "./play_props";

type RevealGroupProps = {
    as?: MotionTag;
    stagger?: number;
    delay?: number;
    trigger?: RevealTrigger;
    amount?: number;
    role?: string;
    className?: string;
    children: ReactNode;
};

export function RevealGroup({
    as = "div",
    stagger = motion_timing.stagger,
    delay = 0,
    trigger = "view",
    amount = 0.2,
    role,
    className,
    children,
}: RevealGroupProps) {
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
            {...play_props(trigger, amount)}
        >
            {children}
        </Tag>
    );
}

type RevealItemProps = {
    as?: MotionTag;
    kind?: RevealKind;
    distance?: number;
    blur?: boolean;
    className?: string;
    children: ReactNode;
};

export function RevealItem({
    as = "div",
    kind = "rise",
    distance = 16,
    blur = true,
    className,
    children,
}: RevealItemProps) {
    const Tag = motion_tags[as] as MotionDiv;
    const variants = useMemo(
        () => reveal_variants(kind, distance, 0, blur),
        [kind, distance, blur],
    );
    return (
        <Tag className={className} variants={variants}>
            {children}
        </Tag>
    );
}
