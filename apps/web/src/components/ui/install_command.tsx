"use client";

import { cn } from "@/lib/utils";
import { CopyIconSwap } from "./copy_icon_swap";
import { useCopyText } from "./use_copy_text";

export const install_command = "curl -fsSL https://friday.sh/install | bash";
export const install_note = "Works on macOS and Linux";
export const copy_label = "Copy install command";
export const copied_label = "Copied";

type InstallCommandProps = {
    tone?: "light" | "dark";
    className?: string;
};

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
    className,
}: InstallCommandProps) {
    const { copied, copy } = useCopyText(install_command);
    const classes = tone_classes[tone];
    return (
        <div
            className={cn(
                "inline-flex h-11 max-w-full min-w-0 items-center gap-3 rounded-full pr-1.5 pl-4 font-mono type-small [font-variant-ligatures:none]",
                classes.shell,
                className,
            )}
        >
            <span className={classes.prompt} aria-hidden="true">
                $
            </span>
            <code className="min-w-0 truncate font-mono">
                {install_command}
            </code>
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
        </div>
    );
}
