"use client";

import type { CSSProperties } from "react";
import { motion, type Variants } from "motion/react";
import { Dot } from "@/components/marks/dot";
import { line_background } from "@/components/marks/line_fade";
import { MarkLabel } from "@/components/marks/mark_label";
import {
    column_text_x,
    mark_x,
    type MarkPosition,
} from "@/components/marks/mark_position";
import { play_props, type RevealTrigger } from "@/components/motion/play_props";
import { motion_presets } from "@/lib/motion_presets";
import { part_variants } from "@/lib/motion_variants";
import { cn } from "@/lib/utils";

export type CrosshairRail = "left" | "right" | "middle";
export type CrosshairSize = "full" | "compact" | "quiet";
export type CrosshairTail = "short" | "long";

type CrosshairProps = {
    rail?: CrosshairRail;
    size?: CrosshairSize;
    tail?: CrosshairTail;
    column?: number;
    on_edge?: boolean;
    trigger?: RevealTrigger;
    index?: string;
    label?: string;
    className?: string;
};

type SizeSpec = {
    box: string;
    rail_up: string | null;
    rail_down: string | null;
};

const size_specs: Record<CrosshairSize, SizeSpec> = {
    full: {
        box: "[--cross-below:4.5rem] [--cross-y:5rem] sm:[--cross-below:6rem] sm:[--cross-y:8rem]",
        rail_up: "4rem",
        rail_down: "var(--cross-below)",
    },
    compact: {
        box: "[--cross-below:3.5rem] [--cross-y:5rem] sm:[--cross-below:4.5rem] sm:[--cross-y:6rem]",
        rail_up: "4rem",
        rail_down: "var(--cross-below)",
    },
    quiet: {
        box: "[--cross-below:3rem] [--cross-y:3rem] sm:[--cross-below:4rem] sm:[--cross-y:4rem]",
        rail_up: null,
        rail_down: null,
    },
};

const long_tail = "var(--cross-tail)";
const long_tail_box =
    "[--cross-tail:var(--cross-below)] lg:[--cross-tail:calc(var(--cross-below)+9rem)]";

const narrow_rails: Record<CrosshairRail, MarkPosition> = {
    left: "left",
    right: "right",
    middle: "left",
};

const group_variants: Variants = { hidden: {}, shown: {} };
const dot_variants = part_variants("pop");
const label_variants = part_variants("fade", 0.7);

function line_variants(key: "scaleX" | "scaleY", delay: number): Variants {
    const transition = { ...motion_presets.reveal, duration: 1.2, delay };
    if (key === "scaleX") {
        return {
            hidden: { scaleX: 0 },
            shown: { scaleX: 1, transition },
        };
    }
    return {
        hidden: { scaleY: 0 },
        shown: { scaleY: 1, transition },
    };
}

const rule_variants = line_variants("scaleX", 0.15);
const rail_variants = line_variants("scaleY", 0.35);

export function Crosshair({
    rail = "right",
    size = "full",
    tail = "short",
    column = 7,
    on_edge = false,
    trigger = "view",
    index,
    label,
    className,
}: CrosshairProps) {
    const spec = size_specs[size];
    const is_quiet = size === "quiet";
    const wide_x = is_quiet
        ? mark_x("center")
        : rail === "middle"
          ? column_text_x(column, on_edge)
          : mark_x(rail);
    const anchor_style = {
        "--cross-x": mark_x(is_quiet ? "center" : narrow_rails[rail]),
        "--cross-x-wide": wide_x,
    } as CSSProperties;
    const is_long = tail === "long" && size === "full";
    const rail_down = is_long ? long_tail : spec.rail_down;
    return (
        <motion.div
            className={cn(
                "relative h-[calc(var(--cross-y)+var(--cross-below))] overflow-x-clip",
                spec.box,
                is_long && long_tail_box,
                className,
            )}
            variants={group_variants}
            {...play_props(trigger)}
        >
            <div className="pointer-events-none absolute inset-0">
                <div className="page-container relative h-full">
                    <div
                        className="absolute inset-y-0 left-(--cross-x) w-0 lg:left-(--cross-x-wide)"
                        style={anchor_style}
                    >
                        <motion.div
                            aria-hidden="true"
                            className={cn(
                                "absolute top-(--cross-y) right-0 h-px origin-right",
                                is_quiet ? "w-[50vw]" : "w-screen",
                            )}
                            style={line_background(
                                "x",
                                is_quiet ? "start" : "none",
                            )}
                            variants={rule_variants}
                        />
                        <motion.div
                            aria-hidden="true"
                            className={cn(
                                "absolute top-(--cross-y) left-0 h-px origin-left",
                                is_quiet ? "w-[50vw]" : "w-screen",
                            )}
                            style={line_background(
                                "x",
                                is_quiet ? "end" : "none",
                            )}
                            variants={rule_variants}
                        />
                        {spec.rail_up && (
                            <motion.div
                                aria-hidden="true"
                                className="absolute left-0 w-px origin-bottom"
                                style={{
                                    top: `calc(var(--cross-y) - ${spec.rail_up})`,
                                    height: spec.rail_up,
                                    ...line_background("y", "start"),
                                }}
                                variants={rail_variants}
                            />
                        )}
                        {rail_down && (
                            <motion.div
                                aria-hidden="true"
                                className="absolute top-(--cross-y) left-0 w-px origin-top"
                                style={{
                                    height: rail_down,
                                    ...line_background("y", "end"),
                                }}
                                variants={rail_variants}
                            />
                        )}
                        <div className="absolute top-(--cross-y) left-0 -translate-x-1/2 -translate-y-1/2">
                            <motion.div variants={dot_variants}>
                                <Dot
                                    knockout
                                    tone={is_quiet ? "quiet" : "ink"}
                                />
                            </motion.div>
                            {label && !is_quiet && (
                                <motion.div
                                    className={cn(
                                        "absolute top-1/2 flex -translate-y-1/2 bg-(--mark-surface) px-3",
                                        rail === "right"
                                            ? "right-full"
                                            : "left-full",
                                    )}
                                    variants={label_variants}
                                >
                                    <MarkLabel index={index}>{label}</MarkLabel>
                                </motion.div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </motion.div>
    );
}
