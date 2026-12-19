"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { motion, useInView } from "motion/react";
import { ResourceCard, type Resource } from "./resource_card";
import { SectionFrame, ContentGrid } from "@/components/ui/section_frame";
import { section_timing, section_viewport } from "@/lib/section_motion";

type ResourceFanProps = {
    items: Resource[];
};

type FanHover = {
    index: number;
    overlap: number;
};

const tuck = 14;
const peek = 10;
const shrink = 0.035;
const stagger = section_timing.item_stagger;
const spread_transition = { duration: 0.3, ease: [0, 0, 0.2, 1] } as const;
const open_spring = { type: "spring", duration: 0.9, bounce: 0 } as const;
const instant = { duration: 0 } as const;

function read_overlap(list: HTMLUListElement | null) {
    const second = list?.children[1];
    if (!second) {
        return 0;
    }
    return Math.abs(parseFloat(getComputedStyle(second).marginLeft)) || 0;
}

function read_pile_offsets(list: HTMLUListElement) {
    const cards = Array.from(list.children) as HTMLElement[];
    const last_index = cards.length - 1;
    const pile_left = cards[last_index]?.offsetLeft ?? 0;
    return cards.map(
        (card, index) =>
            pile_left - card.offsetLeft - (last_index - index) * peek,
    );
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
    const [pile_offsets, set_pile_offsets] = useState<number[]>([]);
    const opened = useInView(list_ref, { ...section_viewport, amount: 0.35 });
    const last_index = items.length - 1;

    useLayoutEffect(() => {
        const list = list_ref.current;
        if (!list) {
            return;
        }
        const measure = () => set_pile_offsets(read_pile_offsets(list));
        measure();
        const observer = new ResizeObserver(measure);
        observer.observe(list);
        return () => observer.disconnect();
    }, []);

    return (
        <SectionFrame
            container_class_name="pt-6 sm:pt-10"
            className="overflow-x-clip"
        >
            <ContentGrid>
                <div className="relative col-span-full lg:col-span-8 lg:col-start-3">
                    <ul
                        ref={list_ref}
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
                                    className="origin-left"
                                    initial={false}
                                    animate={{
                                        x: opened
                                            ? 0
                                            : (pile_offsets[index] ?? 0),
                                        scale: opened
                                            ? 1
                                            : 1 - (last_index - index) * shrink,
                                    }}
                                    transition={
                                        opened
                                            ? {
                                                  ...open_spring,
                                                  delay: index * stagger,
                                              }
                                            : instant
                                    }
                                >
                                    <ResourceCard
                                        item={item}
                                        featured={index === last_index}
                                    />
                                </motion.div>
                            </motion.li>
                        ))}
                    </ul>
                </div>
            </ContentGrid>
        </SectionFrame>
    );
}
