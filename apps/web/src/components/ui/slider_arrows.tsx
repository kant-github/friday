import { Button } from "./button";
import {
    TbChevronDown,
    TbChevronLeft,
    TbChevronRight,
    TbChevronUp,
} from "react-icons/tb";
import { cn } from "@/lib/utils";

type SliderArrowsProps = {
    direction?: "horizontal" | "vertical";
    size?: "sm" | "md";
    can_go_back?: boolean;
    can_go_forward?: boolean;
    on_back: () => void;
    on_forward: () => void;
    className?: string;
};

export function SliderArrows({
    direction = "horizontal",
    size = "md",
    can_go_back = true,
    can_go_forward = true,
    on_back,
    on_forward,
    className,
}: SliderArrowsProps) {
    const icon_size = size === "md" ? 20 : 18;
    const BackIcon = direction === "horizontal" ? TbChevronLeft : TbChevronDown;
    const ForwardIcon =
        direction === "horizontal" ? TbChevronRight : TbChevronUp;
    return (
        <div
            className={cn(
                "flex items-center",
                size === "md" ? "gap-2" : "gap-2.5",
                className,
            )}
        >
            <Button
                size={size}
                icon_only
                label="Previous slide"
                disabled={!can_go_back}
                onClick={on_back}
            >
                <BackIcon size={icon_size} strokeWidth={1.5} aria-hidden />
            </Button>
            <Button
                size={size}
                icon_only
                label="Next slide"
                disabled={!can_go_forward}
                onClick={on_forward}
            >
                <ForwardIcon size={icon_size} strokeWidth={1.5} aria-hidden />
            </Button>
        </div>
    );
}
