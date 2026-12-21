"use client";

import { useMemo } from "react";
import { motion, type Variants } from "motion/react";
import { motion_presets } from "@/lib/motion_presets";
import { ConnectorTree } from "./connector_tree";

type ConnectorTreeVisualProps = {
    source: string;
    kind: string;
    leaves: string[];
};

const start_delay = 0.35;
const leaf_stagger = 0.16;

function line_variants(index: number): Variants {
    return {
        hidden: { pathLength: 0, opacity: 0 },
        shown: {
            pathLength: 1,
            opacity: 1,
            transition: {
                ...motion_presets.reveal,
                duration: 0.9,
                delay: start_delay + index * leaf_stagger,
            },
        },
    };
}

function pill_variants(delay: number): Variants {
    return {
        hidden: { opacity: 0, scale: 0.94 },
        shown: {
            opacity: 1,
            scale: 1,
            transition: { ...motion_presets.reveal, duration: 0.5, delay },
        },
    };
}

const pill_class =
    "absolute flex h-[9cqw] -translate-y-1/2 items-center rounded-full px-[4.2cqw] text-[4cqw] leading-none whitespace-nowrap tracking-[-0.01em]";

export function ConnectorTreeVisual({
    source,
    kind,
    leaves,
}: ConnectorTreeVisualProps) {
    const tree = useMemo(
        () =>
            new ConnectorTree(leaves, {
                root_x: 26,
                root_y: 43,
                first_right: 166,
                step_x: 42,
                step_y: 38,
                drop_gap: 20,
                radius: 6,
            }),
        [leaves],
    );
    const root = tree.root();
    const tree_leaves = tree.leaves();

    return (
        <div className="absolute inset-0">
            <svg
                className="absolute inset-0 size-full"
                viewBox={`0 0 ${tree.width} ${tree.height}`}
                fill="none"
                aria-hidden="true"
            >
                {tree_leaves.map((leaf, index) => (
                    <motion.path
                        key={leaf.label}
                        d={leaf.path}
                        stroke="rgb(255 255 255 / 0.95)"
                        strokeWidth="1"
                        strokeLinecap="round"
                        vectorEffect="non-scaling-stroke"
                        variants={line_variants(index)}
                    />
                ))}
            </svg>
            <motion.span
                className={`${pill_class} origin-left bg-black text-white`}
                style={{
                    left: `${(root.x / tree.width) * 100}%`,
                    top: `${(root.y / tree.height) * 100}%`,
                }}
                variants={pill_variants(0.15)}
            >
                <span className="font-semibold">{source}</span>
                <span className="ml-[1cqw] text-white/85">{kind}</span>
            </motion.span>
            {tree_leaves.map((leaf, index) => (
                <motion.span
                    key={leaf.label}
                    className={`${pill_class} origin-right bg-white text-black shadow-[0_1px_2px_rgb(0_0_0/6%),0_8px_20px_-10px_rgb(0_0_0/30%)]`}
                    style={{
                        right: `${(1 - leaf.right / tree.width) * 100}%`,
                        top: `${(leaf.y / tree.height) * 100}%`,
                    }}
                    variants={pill_variants(
                        start_delay + 0.45 + index * leaf_stagger,
                    )}
                >
                    {leaf.label}
                </motion.span>
            ))}
        </div>
    );
}
