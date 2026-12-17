import type { ElementType, ReactNode } from "react";
import { cn } from "@/lib/utils";

export type TextSize =
    "display" | "title" | "lead" | "large" | "body" | "small" | "micro";
export type TextTone = "ink" | "muted" | "paper" | "inherit";

const size_classes: Record<TextSize, string> = {
    display: "type-display",
    title: "type-title",
    lead: "type-lead",
    large: "type-large",
    body: "type-body",
    small: "type-small",
    micro: "type-micro",
};

const tone_classes: Record<TextTone, string> = {
    ink: "text-ink",
    muted: "text-muted",
    paper: "text-paper",
    inherit: "text-inherit",
};

type TextProps = {
    as?: ElementType;
    size: TextSize;
    tone?: TextTone;
    strong?: boolean;
    trim?: boolean;
    wrap?: "balance" | "pretty";
    center?: boolean;
    aria_label?: string;
    className?: string;
    children: ReactNode;
};

export function Text({
    as: Tag = "p",
    size,
    tone = "ink",
    strong = false,
    trim = true,
    wrap,
    center,
    aria_label,
    className,
    children,
}: TextProps) {
    return (
        <Tag
            aria-label={aria_label}
            className={cn(
                size_classes[size],
                tone_classes[tone],
                strong && "font-medium",
                trim && "text-trim",
                wrap === "balance" && "text-balance",
                wrap === "pretty" && "text-pretty",
                center && "text-center",
                className,
            )}
        >
            {children}
        </Tag>
    );
}
