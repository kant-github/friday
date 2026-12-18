import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";

export type ArtPalette =
    | "sky"
    | "dusk"
    | "stone"
    | "ember"
    | "sea"
    | "mist"
    | "night"
    | "moss"
    | "pine"
    | "mint"
    | "fern"
    | "spruce"
    | "emerald";

const palettes: Record<ArtPalette, [string, string, string, string]> = {
    sky: ["#9fb6cc", "#e9eef2", "#2f5e8a", "#c6d4df"],
    dusk: ["#6d7fb8", "#f0c9a9", "#2b3566", "#d9a0a8"],
    stone: ["#d6d1cb", "#f3f1ee", "#a39b92", "#e4dfd9"],
    ember: ["#c9773f", "#f2c38a", "#5a3a2a", "#e3a06a"],
    sea: ["#5f9aa6", "#dbe9e6", "#1f4d5c", "#9cc5c4"],
    mist: ["#c3c9cf", "#f5f6f7", "#8f99a3", "#dde1e5"],
    night: ["#1d2733", "#4a5d73", "#0b0f14", "#2c3a4a"],
    moss: ["#8fa386", "#e4ead9", "#4b5d45", "#b8c7a7"],
    pine: ["#173d2d", "#2a6b4a", "#3d7a5c", "#1f4f3a"],
    mint: ["#a3c7b3", "#e3ece7", "#8fb9a3", "#c5d9cf"],
    fern: ["#2a6b4a", "#5a9478", "#7fae96", "#3f8262"],
    spruce: ["#081a13", "#173d2d", "#1f4f3a", "#0f2a1f"],
    emerald: ["#14503a", "#2f9b6e", "#6fc199", "#1f7a55"],
};

type MediaArtProps = {
    palette: ArtPalette;
    seed?: number;
    noise?: number;
    className?: string;
    children?: ReactNode;
};

class ArtLayout {
    private readonly seed: number;

    constructor(seed: number) {
        this.seed = seed;
    }

    position(offset: number) {
        return `${Math.round(Math.abs(Math.sin(this.seed * 12.9898 + offset * 78.233)) * 100)}%`;
    }

    gradient(colors: [string, string, string]) {
        const [c1, c2, c3] = colors;
        return [
            `radial-gradient(60% 50% at ${this.position(1)} ${this.position(2)}, ${c1}, transparent 70%)`,
            `radial-gradient(55% 60% at ${this.position(3)} ${this.position(4)}, ${c2}, transparent 70%)`,
            `radial-gradient(70% 45% at ${this.position(5)} ${this.position(6)}, ${c3}, transparent 75%)`,
        ].join(", ");
    }
}

export function MediaArt({
    palette,
    seed = 1,
    noise = 0.35,
    className,
    children,
}: MediaArtProps) {
    const [c1, c2, c3, base] = palettes[palette];
    const layout = new ArtLayout(seed);
    const glow_style: CSSProperties = {
        backgroundImage: layout.gradient([c1, c2, c3]),
    };
    return (
        <div
            className={cn(
                "relative isolate overflow-hidden [mask-image:radial-gradient(white,black)] [transform:translateZ(0)]",
                className,
            )}
            style={{ backgroundColor: base }}
        >
            <div
                className="absolute -inset-[20%] blur-[28px]"
                style={glow_style}
            />
            <div
                className="grain pointer-events-none absolute inset-0"
                style={{ opacity: noise }}
            />
            {children && (
                <div className="relative z-[1] h-full">{children}</div>
            )}
        </div>
    );
}
