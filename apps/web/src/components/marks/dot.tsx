import { cn } from "@/lib/utils";

export type DotTone = "ink" | "quiet";

type DotProps = {
    tone?: DotTone;
    knockout?: boolean;
    className?: string;
};

const tone_classes: Record<DotTone, string> = {
    ink: "bg-mark",
    quiet: "bg-ink/15",
};

export function Dot({ tone = "ink", knockout = false, className }: DotProps) {
    const dot = (
        <span
            aria-hidden="true"
            className={cn(
                "block size-(--mark-dot) shrink-0 rounded-full",
                tone_classes[tone],
                !knockout && className,
            )}
        />
    );
    if (!knockout) {
        return dot;
    }
    return (
        <span
            aria-hidden="true"
            className={cn(
                "grid size-(--mark-knockout) shrink-0 place-items-center bg-(--mark-surface)",
                className,
            )}
        >
            {dot}
        </span>
    );
}
