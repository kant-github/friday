import type { CSSProperties } from "react";

export type LineFade = "none" | "start" | "end" | "both";
export type LineAxis = "x" | "y";

const fade_stops: Record<Exclude<LineFade, "none">, string> = {
    start: "transparent, var(--color-divider) 35%",
    end: "var(--color-divider) 65%, transparent",
    both: "transparent, var(--color-divider) 22%, var(--color-divider) 78%, transparent",
};

export function line_background(axis: LineAxis, fade: LineFade): CSSProperties {
    if (fade === "none") {
        return { backgroundColor: "var(--color-divider)" };
    }
    const direction = axis === "x" ? "right" : "bottom";
    return {
        backgroundImage: `linear-gradient(to ${direction}, ${fade_stops[fade]})`,
    };
}
