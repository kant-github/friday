import { cn } from "@/lib/utils";
import type { ClipState } from "./browser_story";

const shot_size = { width: 360, height: 240 } as const;
const cursor_start = { x: 118, y: 128 } as const;

type ClipOverlayProps = {
    clip: ClipState;
};

function Crosshair() {
    return (
        <svg
            width="15"
            height="15"
            viewBox="0 0 15 15"
            className="-translate-x-1/2 -translate-y-1/2 drop-shadow-[0_0_1px_rgb(255_255_255)]"
            aria-hidden="true"
        >
            <path
                d="M7.5 0v5.5M7.5 9.5V15M0 7.5h5.5M9.5 7.5H15"
                stroke="#171717"
                strokeWidth="1.4"
            />
        </svg>
    );
}

export function ClipOverlay({ clip }: ClipOverlayProps) {
    if (!clip.visible) {
        return null;
    }
    const size = clip.drag;
    const cursor_x = size > 0 ? size * 100 : cursor_start.x * (1 - clip.reach);
    const cursor_y = size > 0 ? size * 100 : cursor_start.y * (1 - clip.reach);
    const dragging = size > 0;
    return (
        <div className="pointer-events-none absolute inset-0 z-10">
            {dragging && (
                <div
                    className={cn(
                        "absolute top-0 left-0 rounded-[2px] border-[1.5px] border-violet-600 shadow-[0_0_0_9999px_rgb(15_14_13/22%)]",
                        clip.snapped ? "border-solid" : "border-dashed",
                    )}
                    style={{
                        width: `${size * 100}%`,
                        height: `${size * 100}%`,
                    }}
                >
                    <span
                        className="absolute inset-0 bg-white"
                        style={{ opacity: clip.flash * 0.85 }}
                    />
                </div>
            )}
            {dragging && !clip.snapped && (
                <span
                    className="absolute rounded-[3px] bg-neutral-900 px-1 py-px font-mono whitespace-nowrap text-[8px] leading-[11px] text-white tabular-nums"
                    style={{
                        left: `calc(${size * 100}% + 6px)`,
                        top: `calc(${size * 100}% + 6px)`,
                    }}
                >
                    {Math.round(shot_size.width * size)} ×{" "}
                    {Math.round(shot_size.height * size)}
                </span>
            )}
            {!clip.snapped && (
                <span
                    className="absolute"
                    style={{ left: `${cursor_x}%`, top: `${cursor_y}%` }}
                >
                    <Crosshair />
                </span>
            )}
        </div>
    );
}
