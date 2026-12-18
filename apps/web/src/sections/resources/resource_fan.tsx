"use client";

import { useRef, useState } from "react";
import { motion, type Variants } from "motion/react";
import { ResourceCard, type Resource } from "./resource_card";
import { SectionFrame, ContentGrid } from "@/components/ui/section_frame";
import { motion_presets } from "@/lib/motion_presets";

type ResourceFanProps = {
    items: Resource[];
};

type FanHover = {
    index: number;
    overlap: number;
};

const tuck = 14;
const spread_transition = { duration: 0.3, ease: [0, 0, 0.2, 1] } as const;

const fan_group: Variants = {
    hidden: {},
    shown: { transition: { staggerChildren: 0.07, staggerDirection: -1 } },
};

const fan_item: Variants = {
    hidden: (distance: number) => ({
        opacity: 0,
        x: distance,
        filter: "blur(6px)",
    }),
    shown: {
        opacity: 1,
        x: 0,
        filter: "blur(0px)",
        transition: { ...motion_presets.reveal, duration: 1.1 },
    },
};

function read_overlap(list: HTMLUListElement | null) {
    const second = list?.children[1];
    if (!second) {
        return 0;
    }
    return Math.abs(parseFloat(getComputedStyle(second).marginLeft)) || 0;
}

function offset_for(index: number, last_index: number, hover: FanHover | null) {
    if (!hover || hover.index === last_index) {
        return 0;
    }
    const half = Math.max(0, hover.overlap - tuck) / 2;
    return index <= hover.index ? -half : half;
}

export function ResourceFan({ items }: ResourceFanProps) {
    const list_ref = useRef<HTMLUListElement>(null);
    const [hover, set_hover] = useState<FanHover | null>(null);
    const last_index = items.length - 1;
    return (
        <SectionFrame
            container_class_name="pt-6 sm:pt-10"
            className="overflow-x-clip"
        >
            <ContentGrid>
                <div className="relative col-span-full lg:col-span-8 lg:col-start-3">
                    <motion.ul
                        ref={list_ref}
                        variants={fan_group}
                        initial="hidden"
                        whileInView="shown"
                        viewport={{ once: true, amount: 0.35 }}
                        className="relative flex items-center justify-center [--total_w:54.665497rem] [--overlap:calc((var(--total_w)-100%)/4)] sm:[--total_w:67.444444rem]"
                        onPointerLeave={() => set_hover(null)}
                    >
                        {items.map((item, index) => (
                            <motion.li
                                key={item.id}
                                className="relative flex-none -ml-(--overlap) first:ml-0"
                                animate={{
                                    x: offset_for(index, last_index, hover),
                                }}
                                transition={spread_transition}
                                onPointerEnter={() =>
                                    set_hover({
                                        index,
                                        overlap: read_overlap(list_ref.current),
                                    })
                                }
                                onFocus={() =>
                                    set_hover({
                                        index,
                                        overlap: read_overlap(list_ref.current),
                                    })
                                }
                                onBlur={() => set_hover(null)}
                            >
                                <motion.div
                                    custom={(last_index - index) * 56}
                                    variants={fan_item}
                                >
                                    <ResourceCard
                                        item={item}
                                        featured={index === last_index}
                                    />
                                </motion.div>
                            </motion.li>
                        ))}
                    </motion.ul>
                </div>
            </ContentGrid>
        </SectionFrame>
    );
}
