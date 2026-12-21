import { cn } from "@/lib/utils";
import { line_background, type LineFade } from "./line_fade";

type RuleProps = {
    fade?: LineFade;
    className?: string;
};

export function Rule({ fade = "none", className }: RuleProps) {
    return (
        <div
            aria-hidden="true"
            className={cn("h-px", className)}
            style={line_background("x", fade)}
        />
    );
}
