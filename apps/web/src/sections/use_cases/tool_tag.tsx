import {
    AvailabilityChip,
    type Availability,
} from "@/components/ui/availability_chip";
import { cn } from "@/lib/utils";

export type ToolTagData = {
    name: string;
    availability: Availability;
};

type ToolTagProps = {
    tool: ToolTagData;
    coming_label: string;
    hide_chip?: boolean;
    className?: string;
};

export function ToolTag({
    tool,
    coming_label,
    hide_chip = false,
    className,
}: ToolTagProps) {
    return (
        <span
            className={cn(
                "flex h-8 min-w-0 items-center gap-2 font-mono type-small text-ink [font-variant-ligatures:none]",
                className,
            )}
        >
            <span className="min-w-0 truncate">{tool.name}</span>
            {!hide_chip && (
                <AvailabilityChip
                    availability={tool.availability}
                    label={coming_label}
                />
            )}
        </span>
    );
}
