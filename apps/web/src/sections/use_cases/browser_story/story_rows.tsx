"use client";

import { motion } from "motion/react";
import type { ReactNode, Ref } from "react";
import { motion_presets } from "@/lib/motion_presets";
import { cn } from "@/lib/utils";
import { PricingSnippet } from "./pricing_snippet";

const row_transition = {
    ...motion_presets.terminal_line,
    layout: { type: "spring", duration: 0.45, bounce: 0 },
} as const;

type RowProps = {
    show: boolean;
    className?: string;
    children: ReactNode;
};

export function Row({ show, className, children }: RowProps) {
    if (!show) {
        return null;
    }
    return (
        <motion.div
            layout="position"
            className={className}
            initial={{ opacity: 0, y: 6, filter: "blur(3px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={row_transition}
        >
            {children}
        </motion.div>
    );
}

export function Cursor() {
    return (
        <span
            aria-hidden="true"
            className="inline-block h-[1lh] w-[1ch] animate-blink bg-neutral-800 align-top"
        />
    );
}

export function UserLine({ text, typing }: { text: string; typing: boolean }) {
    return (
        <div className="flex rounded-[3px] bg-neutral-200/60 px-[1ch] text-neutral-900">
            <span className="shrink-0 font-bold whitespace-pre">› </span>
            <span className="min-w-0 break-words">
                {text}
                {typing && <Cursor />}
            </span>
        </div>
    );
}

type StepLineProps = {
    done: boolean;
    spinner: string;
    verb: string;
    target: string;
    extra?: ReactNode;
};

export function StepLine({
    done,
    spinner,
    verb,
    target,
    extra,
}: StepLineProps) {
    return (
        <div className="flex min-w-0">
            <span
                className={cn(
                    "w-[2ch] shrink-0",
                    done ? "text-emerald-700" : "text-amber-600",
                )}
            >
                {done ? "•" : spinner}
            </span>
            <span className="min-w-0 truncate">
                <span className="font-bold text-neutral-900">{verb}</span>
                <span className="text-neutral-600"> {target}</span>
                {extra}
            </span>
        </div>
    );
}

export function TreeLine({ children }: { children: ReactNode }) {
    return (
        <div className="flex min-w-0 items-center text-neutral-500">
            <span className="shrink-0 whitespace-pre text-neutral-400">
                {"  └ "}
            </span>
            <span className="flex min-w-0 items-center gap-[1ch] truncate">
                {children}
            </span>
        </div>
    );
}

type ShotChipProps = {
    thumb_ref: Ref<HTMLSpanElement>;
    landed: boolean;
    fixed: boolean;
    label: string;
};

export function ShotChip({ thumb_ref, landed, fixed, label }: ShotChipProps) {
    return (
        <TreeLine>
            <span
                ref={thumb_ref}
                className={cn(
                    "relative block aspect-[3/2] h-[1.7lh] flex-none overflow-hidden rounded-[2px] shadow-[0_0_0_1px_rgb(0_0_0/10%)] transition-opacity duration-150",
                    landed ? "opacity-100" : "opacity-0",
                )}
            >
                <PricingSnippet fixed={fixed} />
            </span>
            <span
                className={cn(
                    "truncate transition-opacity duration-300",
                    landed ? "opacity-100" : "opacity-0",
                )}
            >
                {label}
            </span>
        </TreeLine>
    );
}

type ThinkingLineProps = {
    done: boolean;
    label: string;
    done_label: string;
};

export function ThinkingLine({ done, label, done_label }: ThinkingLineProps) {
    if (!done) {
        return (
            <div className="flex">
                <span className="w-[2ch] shrink-0 text-neutral-400">◦</span>
                <span className="animate-shimmer bg-[linear-gradient(90deg,#a3a3a3_0%,#a3a3a3_35%,#171717_50%,#a3a3a3_65%,#a3a3a3_100%)] bg-[length:200%_100%] bg-clip-text text-transparent">
                    {label}
                </span>
            </div>
        );
    }
    return (
        <div className="flex min-w-0">
            <span className="w-[2ch] shrink-0 text-emerald-700">•</span>
            <span className="min-w-0 text-neutral-900">{done_label}</span>
        </div>
    );
}

type DiffLineProps = {
    removed: string;
    added: string;
};

export function DiffLines({ removed, added }: DiffLineProps) {
    return (
        <div className="mt-px flex flex-col whitespace-pre">
            <span className="bg-red-600/[0.08] pl-[2ch] text-red-700">
                - {removed}
            </span>
            <span className="bg-emerald-600/[0.1] pl-[2ch] text-emerald-800">
                + {added}
            </span>
        </div>
    );
}
