import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type MarkLabelProps = {
    index?: string;
    className?: string;
    children: ReactNode;
};

export function MarkLabel({ index, className, children }: MarkLabelProps) {
    return (
        <span
            className={cn(
                "type-micro font-mono whitespace-nowrap text-faded",
                className,
            )}
        >
            {index && <span className="text-ink">{index}</span>}
            {index && " · "}
            {children}
        </span>
    );
}
