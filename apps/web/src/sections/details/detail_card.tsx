"use client";

import { useMemo } from "react";
import { motion } from "motion/react";
import type { IconType } from "react-icons";
import {
    TbArrowsExchange,
    TbBolt,
    TbBrandOpenai,
    TbFileText,
    TbHandStop,
    TbHistory,
    TbLifebuoy,
    TbLock,
    TbRepeat,
    TbScissors,
    TbTerminal2,
    TbWaveSine,
} from "react-icons/tb";
import { RevealPart } from "@/components/motion/reveal_part";
import { Text } from "@/components/ui/text";
import { card_variants } from "@/lib/motion_variants";
import { section_viewport } from "@/lib/section_motion";

export type DetailIconKind =
    | "loop"
    | "stream"
    | "events"
    | "approval"
    | "file"
    | "terminal"
    | "trim"
    | "errors"
    | "model"
    | "history"
    | "bolt"
    | "lock";

const icons: Record<DetailIconKind, IconType> = {
    loop: TbRepeat,
    stream: TbWaveSine,
    events: TbArrowsExchange,
    approval: TbHandStop,
    file: TbFileText,
    terminal: TbTerminal2,
    trim: TbScissors,
    errors: TbLifebuoy,
    model: TbBrandOpenai,
    history: TbHistory,
    bolt: TbBolt,
    lock: TbLock,
};

export type Detail = {
    id: string;
    eyebrow: string;
    icon: DetailIconKind;
    title: string;
    body: string;
};

type DetailCardProps = {
    detail: Detail;
    index?: number;
};

export function DetailCard({ detail, index = 0 }: DetailCardProps) {
    const variants = useMemo(() => card_variants(index), [index]);
    const Icon = icons[detail.icon];
    return (
        <motion.li
            variants={variants}
            initial="hidden"
            whileInView="shown"
            viewport={section_viewport}
            className="flex min-h-48 min-w-0 flex-col justify-between gap-6 rounded-[0.75rem] p-5 lg:aspect-square card-surface sm:rounded-card"
        >
            <RevealPart className="flex items-center justify-between gap-3">
                <span className="font-mono type-micro text-muted [font-variant-ligatures:none]">
                    {detail.eyebrow}
                </span>
                <span className="flex text-muted">
                    <Icon size={24} strokeWidth={1.25} aria-hidden />
                </span>
            </RevealPart>
            <div className="flex flex-col gap-1.5">
                <RevealPart>
                    <Text as="h3" size="body" strong wrap="balance">
                        {detail.title}
                    </Text>
                </RevealPart>
                <RevealPart>
                    <Text size="small" tone="muted" wrap="pretty">
                        {detail.body}
                    </Text>
                </RevealPart>
            </div>
        </motion.li>
    );
}
