"use client";

import { motion, type Variants } from "motion/react";
import type { IconType } from "react-icons";
import {
    TbEye,
    TbFileText,
    TbFrame,
    TbHistory,
    TbPencil,
    TbPlug,
    TbShieldCheck,
    TbStack2,
    TbTerminal2,
} from "react-icons/tb";
import { motion_presets } from "@/lib/motion_presets";

export type CapabilityIconKind =
    | "file"
    | "terminal"
    | "history"
    | "pencil"
    | "frame"
    | "eye"
    | "plug"
    | "layers"
    | "shield";

const icons: Record<CapabilityIconKind, IconType> = {
    file: TbFileText,
    terminal: TbTerminal2,
    history: TbHistory,
    pencil: TbPencil,
    frame: TbFrame,
    eye: TbEye,
    plug: TbPlug,
    layers: TbStack2,
    shield: TbShieldCheck,
};

const icon_variants: Variants = {
    hidden: { opacity: 0, scale: 0.8 },
    shown: {
        opacity: 1,
        scale: 1,
        transition: { ...motion_presets.reveal, delay: 0.15 },
    },
};

type CapabilityIconProps = {
    kind: CapabilityIconKind;
};

export function CapabilityIcon({ kind }: CapabilityIconProps) {
    const Icon = icons[kind];
    return (
        <motion.span className="flex text-[#7d7771]" variants={icon_variants}>
            <Icon size={24} strokeWidth={1.25} aria-hidden />
        </motion.span>
    );
}
