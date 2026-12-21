import type { ElementType, ReactNode, Ref } from "react";
import { cn } from "@/lib/utils";

type SectionFrameProps = {
    as?: ElementType;
    ref?: Ref<HTMLElement>;
    id?: string;
    band_lines?: boolean;
    lead?: ReactNode;
    className?: string;
    container_class_name?: string;
    children: ReactNode;
};

export function SectionFrame({
    as: Tag = "section",
    ref,
    id,
    band_lines = false,
    lead,
    className,
    container_class_name,
    children,
}: SectionFrameProps) {
    return (
        <Tag
            ref={ref}
            id={id}
            className={cn(
                "relative scroll-mt-16",
                band_lines && "border-y border-line",
                className,
            )}
        >
            {lead}
            <div
                className={cn("page-container relative", container_class_name)}
            >
                {children}
            </div>
        </Tag>
    );
}

type ContentGridProps = {
    className?: string;
    children: ReactNode;
};

export function ContentGrid({ className, children }: ContentGridProps) {
    return <div className={cn("page-grid", className)}>{children}</div>;
}
