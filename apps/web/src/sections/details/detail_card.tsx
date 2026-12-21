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
import { cn } from "@/lib/utils";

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

export type DetailShape = "single" | "wide" | "tall";

export type Detail = {
    id: string;
    eyebrow: string;
    icon: DetailIconKind;
    title: string;
    body: string;
    shape?: DetailShape;
    place: string;
    index: number;
};

const shape_classes: Record<DetailShape, string> = {
    single: "",
    wide: "col-span-2",
    tall: "col-span-2 lg:col-span-1",
};

const text_classes: Record<DetailShape, string> = {
    single: "",
    wide: "max-w-[26rem]",
    tall: "",
};

type DetailCardProps = {
    detail: Detail;
};

export function DetailCard({ detail }: DetailCardProps) {
    const variants = useMemo(() => card_variants(detail.index), [detail.index]);
    const Icon = icons[detail.icon];
    const shape = detail.shape ?? "single";
    return (
        <motion.li
            variants={variants}
            initial="hidden"
            whileInView="shown"
            viewport={section_viewport}
            className={cn(
                "flex min-h-48 min-w-0 flex-col justify-between gap-6 rounded-[0.75rem] p-5 card-surface sm:rounded-card lg:min-h-56 xl:min-h-60",
                shape_classes[shape],
                detail.place,
            )}
        >
            <RevealPart className="flex items-center justify-between gap-3">
                <span className="font-mono type-micro text-muted [font-variant-ligatures:none]">
                    {detail.eyebrow}
                </span>
                <span className="flex text-muted">
                    <Icon size={24} strokeWidth={1.25} aria-hidden />
                </span>
            </RevealPart>
            <div className={cn("flex flex-col gap-3", text_classes[shape])}>
                <RevealPart>
                    <Text
                        as="h3"
                        size="body"
                        strong
                        wrap="balance"
                        className="leading-[1.3em] [--leading:1.3em]"
                    >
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
