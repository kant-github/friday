"use client";

import { Fragment } from "react";
import { Button } from "@/components/ui/button";
import { CopyIconSwap } from "@/components/ui/copy_icon_swap";
import { useCopyText } from "@/components/ui/use_copy_text";

export type CodeToken = {
    text: string;
    accent?: boolean;
};

type CodeVisualProps = {
    tokens: CodeToken[];
    copy_label: string;
    copied_label: string;
};

export function CodeVisual({
    tokens,
    copy_label,
    copied_label,
}: CodeVisualProps) {
    const command = tokens.map((token) => token.text).join(" ");
    const { copied, copy } = useCopyText(command);

    return (
        <div className="-mx-[calc(var(--inset)/2)] flex h-full items-center justify-center">
            <div className="pointer-events-auto flex w-full max-w-md min-w-0 items-center gap-2.5 rounded-[0.875rem] bg-white py-1.5 pr-1.5 pl-3.5 text-left font-mono text-[min(0.875rem,calc((100cqw+var(--inset)-4.5rem)/26))] leading-[1.5] text-black shadow-card [font-variant-ligatures:none]">
                <code className="min-w-0 flex-1 overflow-hidden font-mono whitespace-nowrap">
                    {tokens.map((token, index) => (
                        <Fragment key={index}>
                            {index > 0 && " "}
                            {token.accent ? (
                                <span className="text-code-token">
                                    {token.text}
                                </span>
                            ) : (
                                token.text
                            )}
                        </Fragment>
                    ))}
                </code>
                <Button
                    variant="soft"
                    size="xs"
                    icon_only
                    label={copied ? copied_label : copy_label}
                    onClick={copy}
                >
                    <CopyIconSwap copied={copied} />
                </Button>
            </div>
        </div>
    );
}
