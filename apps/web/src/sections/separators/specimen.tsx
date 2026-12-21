import type { ReactNode } from "react";
import { text_edge_padding } from "@/components/marks/mark_position";
import { Text } from "@/components/ui/text";
import { cn } from "@/lib/utils";

type SpecimenProps = {
    index?: string;
    name: string;
    note: string;
    dark?: boolean;
    children: ReactNode;
};

export function Specimen({
    index,
    name,
    note,
    dark = false,
    children,
}: SpecimenProps) {
    return (
        <li>
            <div
                className={cn(
                    "page-container flex flex-col gap-4 pt-20 pb-8 sm:flex-row sm:items-end sm:justify-between sm:gap-10 sm:pt-28",
                    text_edge_padding,
                )}
            >
                <Text as="h3" size="lead">
                    {index && (
                        <span className="pr-3 font-mono text-[0.7em] text-faded">
                            {index}
                        </span>
                    )}
                    {name}
                </Text>
                <Text
                    size="body"
                    tone="muted"
                    wrap="balance"
                    className="max-w-md sm:text-right"
                >
                    {note}
                </Text>
            </div>
            <div
                className={cn(
                    "relative overflow-x-clip border-y border-line",
                    dark
                        ? "dark-surface bg-night [--mark-surface:var(--color-night)]"
                        : "bg-page",
                )}
            >
                {children}
            </div>
        </li>
    );
}
