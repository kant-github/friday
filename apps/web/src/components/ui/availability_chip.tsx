import { cn } from "@/lib/utils";

export type Availability = "live" | "coming";

type AvailabilityChipProps = {
    availability: Availability;
    label: string;
    className?: string;
};

export function AvailabilityChip({
    availability,
    label,
    className,
}: AvailabilityChipProps) {
    if (availability === "live") {
        return null;
    }
    return (
        <span
            className={cn(
                "inline-flex h-5 shrink-0 items-center rounded-full bg-black/[0.05] px-2 font-sans type-micro font-medium text-muted",
                className,
            )}
        >
            {label}
        </span>
    );
}
