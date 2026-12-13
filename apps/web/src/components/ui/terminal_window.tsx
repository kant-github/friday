"use client";

import { motion } from "motion/react";
import { motion_presets } from "@/lib/motion_presets";
import { cn } from "@/lib/utils";
import type { TerminalLine } from "./terminal_line";
import { useSessionPlayer, type IdleState } from "./use_session_player";

type TerminalWindowProps = {
    title: string;
    lines: readonly TerminalLine[];
    playing: boolean;
    idle?: IdleState;
    size?: "sm" | "lg";
    className?: string;
};

const size_classes = {
    sm: "gap-1.5 p-4 type-micro",
    lg: "gap-2.5 p-5 type-micro sm:p-6 sm:type-small",
} as const;

function Cursor() {
    return (
        <span
            aria-hidden="true"
            className="ml-px inline-block h-[1.05em] w-[0.5em] translate-y-[0.18em] animate-blink bg-white/75"
        />
    );
}

type LineViewProps = {
    line: TerminalLine;
    typed: number | null;
    done: boolean;
    show_cursor: boolean;
};

function LineView({ line, typed, done, show_cursor }: LineViewProps) {
    if (line.kind === "prompt") {
        return (
            <div className="flex gap-2">
                <span className="text-[#a5b4fc]">›</span>
                <span className="text-white">
                    {typed === null ? line.text : line.text.slice(0, typed)}
                    {show_cursor && <Cursor />}
                </span>
            </div>
        );
    }
    if (line.kind === "tool") {
        return (
            <div className="flex min-w-0 items-baseline gap-2">
                <span
                    className={cn(
                        "transition-colors duration-300",
                        done
                            ? "text-emerald-400"
                            : "animate-pulse text-amber-300",
                    )}
                >
                    ●
                </span>
                <span className="shrink-0 text-white/90">{line.name}</span>
                <span className="min-w-0 truncate text-white/45">
                    {line.target}
                </span>
                {line.result && (
                    <span
                        className={cn(
                            "ml-auto shrink-0 pl-3 text-white/45 transition-opacity duration-300",
                            !done && "opacity-0",
                        )}
                    >
                        {line.result}
                    </span>
                )}
            </div>
        );
    }
    if (line.kind === "output") {
        return (
            <div className="pl-4 text-white/45">
                <span className="text-white/25">└ </span>
                {line.text}
            </div>
        );
    }
    return <div className="pt-1 text-pretty text-white/80">{line.text}</div>;
}

export function TerminalWindow({
    title,
    lines,
    playing,
    idle = "full",
    size = "lg",
    className,
}: TerminalWindowProps) {
    const frame = useSessionPlayer(lines, playing, idle);
    const visible = lines.slice(0, frame.line_count);
    const finished = frame.line_count >= lines.length;
    const last_index = frame.line_count - 1;
    return (
        <div
            className={cn(
                "flex size-full min-h-0 flex-col overflow-hidden rounded-[0.75rem] bg-[#0f0e0d] text-white shadow-[0_0_0_0.5px_rgb(0_0_0/40%),0_24px_48px_-16px_rgb(0_0_0/45%)] sm:rounded-card",
                className,
            )}
        >
            <div className="relative flex h-9 flex-none items-center border-b border-white/6 px-3.5">
                <div className="flex gap-1.5" aria-hidden="true">
                    <span className="size-2.5 rounded-full bg-white/15" />
                    <span className="size-2.5 rounded-full bg-white/15" />
                    <span className="size-2.5 rounded-full bg-white/15" />
                </div>
                <span className="absolute inset-x-16 truncate text-center font-mono type-micro text-white/40">
                    {title}
                </span>
            </div>
            <div className="relative min-h-0 flex-1 overflow-hidden">
                <div
                    className={cn(
                        "absolute inset-x-0 bottom-0 flex min-h-full flex-col justify-end font-mono transition-opacity duration-500 ease-out [font-variant-ligatures:none]",
                        size_classes[size],
                        !frame.shown && "opacity-0",
                    )}
                >
                    {visible.map((line, index) => {
                        const is_last = index === last_index;
                        const typing =
                            playing && is_last && line.kind === "prompt";
                        return (
                            <motion.div
                                key={index}
                                initial={{
                                    opacity: 0,
                                    y: 6,
                                    filter: "blur(4px)",
                                }}
                                animate={{
                                    opacity: 1,
                                    y: 0,
                                    filter: "blur(0px)",
                                }}
                                transition={motion_presets.terminal_line}
                            >
                                <LineView
                                    line={line}
                                    typed={typing ? frame.typed : null}
                                    done={!is_last || finished || !playing}
                                    show_cursor={typing}
                                />
                            </motion.div>
                        );
                    })}
                </div>
                <div className="pointer-events-none absolute inset-x-0 top-0 h-12 bg-linear-to-b from-[#0f0e0d] to-transparent" />
            </div>
        </div>
    );
}
