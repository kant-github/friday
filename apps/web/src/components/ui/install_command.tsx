"use client";

import { useMemo } from "react";
import { motion, type Variants } from "motion/react";
import { motion_presets } from "@/lib/motion_presets";
import { cn } from "@/lib/utils";
import { CopyIconSwap } from "./copy_icon_swap";
import { useCopyText } from "./use_copy_text";

export const install_command = "curl -fsSL https://friday.sh/install | bash";
export const install_note = "Works on macOS and Linux";
export const copy_label = "Copy install command";
export const copied_label = "Copied";

type InstallCommandProps = {
    tone?: "light" | "dark";
    intro_delay?: number;
    intro_trigger?: "mount" | "inherit";
    className?: string;
};

type IntroVariants = {
    shell: Variants;
    prompt: Variants;
    command: Variants;
    button: Variants;
};

function intro_variants(delay: number): IntroVariants {
    return {
        shell: {
            hidden: { opacity: 0, y: 14, scale: 0.97 },
            shown: {
                opacity: 1,
                y: 0,
                scale: 1,
                transition: { ...motion_presets.reveal, delay },
            },
        },
        prompt: {
            hidden: { opacity: 0 },
            shown: {
                opacity: 1,
                transition: { ...motion_presets.soft, delay: delay + 0.2 },
            },
        },
        command: {
            hidden: { opacity: 0, clipPath: "inset(0% 100% 0% 0%)" },
            shown: {
                opacity: 1,
                clipPath: "inset(0% 0% 0% 0%)",
                transition: {
                    opacity: { ...motion_presets.fade, delay: delay + 0.25 },
                    clipPath: {
                        duration: 0.9,
                        ease: [0.4, 0, 0.2, 1],
                        delay: delay + 0.25,
                    },
                },
            },
        },
        button: {
            hidden: { opacity: 0, scale: 0.7 },
            shown: {
                opacity: 1,
                scale: 1,
                transition: {
                    ...motion_presets.reveal_fast,
                    delay: delay + 0.7,
                },
            },
        },
    };
}

const tone_classes = {
    light: {
        shell: "bg-white text-ink shadow-card",
        prompt: "text-muted",
        button: "bg-stone hover:bg-[#ebe8e4]",
    },
    dark: {
        shell: "bg-white/10 text-white ring-1 ring-white/15 backdrop-blur-md",
        prompt: "text-white/45",
        button: "bg-white/10 hover:bg-white/20",
    },
} as const;

export function InstallCommand({
    tone = "light",
    intro_delay,
    intro_trigger = "mount",
    className,
}: InstallCommandProps) {
    const { copied, copy } = useCopyText(install_command);
    const classes = tone_classes[tone];
    const has_intro = intro_delay !== undefined;
    const shell_play = useMemo(() => {
        if (!has_intro) {
            return { initial: false, animate: "shown" } as const;
        }
        if (intro_trigger === "inherit") {
            return {} as const;
        }
        return { initial: "hidden", animate: "shown" } as const;
    }, [has_intro, intro_trigger]);
    const variants = useMemo(
        () => intro_variants(intro_delay ?? 0),
        [intro_delay],
    );
    return (
        <motion.div
            variants={variants.shell}
            {...shell_play}
            className={cn(
                "inline-flex h-11 max-w-full min-w-0 items-center gap-3 rounded-full pr-1.5 pl-4 font-mono type-small [font-variant-ligatures:none]",
                classes.shell,
                className,
            )}
        >
            <motion.span
                variants={variants.prompt}
                className={classes.prompt}
                aria-hidden="true"
            >
                $
            </motion.span>
            <motion.code
                variants={variants.command}
                className="min-w-0 truncate font-mono"
            >
                {install_command}
            </motion.code>
            <motion.span variants={variants.button} className="flex shrink-0">
                <button
                    type="button"
                    onClick={copy}
                    aria-label={copied ? copied_label : copy_label}
                    className={cn(
                        "grid size-8 shrink-0 place-items-center rounded-full transition-[background-color,transform] duration-150 ease-standard outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 active:scale-[0.96]",
                        classes.button,
                    )}
                >
                    <CopyIconSwap copied={copied} />
                </button>
            </motion.span>
        </motion.div>
    );
}
