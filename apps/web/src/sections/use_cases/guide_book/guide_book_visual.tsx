import { Logo } from "@/components/ui/logo";
import { WarpGrid } from "./warp_grid";

const grid_width = 260;
const grid_height = 158;
const grid = new WarpGrid(grid_width, grid_height, 15, 0.54);
const grid_lines = grid.lines();
const grid_axes = grid.axes();

type GuideBookVisualProps = {
    title: string;
};

export function GuideBookVisual({ title }: GuideBookVisualProps) {
    return (
        <div className="flex h-full items-center justify-center">
            <div className="@container flex aspect-[31/40] h-full flex-col overflow-hidden rounded-[4px] bg-[#1c1917] text-white shadow-[0_1px_2px_rgb(0_0_0/10%),0_12px_28px_-12px_rgb(0_0_0/35%)]">
                <div className="flex min-h-0 flex-1 flex-col px-[6.5cqw] pt-[5.5cqw]">
                    <div className="flex h-[4.5cqw] flex-none items-center">
                        <Logo className="gap-[1cqw] text-[4.2cqw] font-semibold text-white/90 [&_svg]:size-[4.2cqw]" />
                    </div>
                    <p className="mt-[8.5cqw] font-display text-[13.6cqw] leading-[1.1] font-normal tracking-[-0.025em] text-white">
                        {title.split(" ").map((word) => (
                            <span key={word} className="block">
                                {word}
                            </span>
                        ))}
                    </p>
                </div>
                <svg
                    className="block h-auto w-full flex-none border-t-[0.5px] border-white/25"
                    viewBox={`0 0 ${grid_width} ${grid_height}`}
                    aria-hidden="true"
                >
                    <g
                        fill="none"
                        stroke="rgb(255 255 255 / 0.24)"
                        strokeWidth="0.5"
                        strokeLinejoin="round"
                    >
                        {grid_lines.map((line) => (
                            <path
                                key={line}
                                d={line}
                                vectorEffect="non-scaling-stroke"
                            />
                        ))}
                        {grid_axes.map((line) => (
                            <path
                                key={line}
                                d={line}
                                vectorEffect="non-scaling-stroke"
                            />
                        ))}
                    </g>
                </svg>
            </div>
        </div>
    );
}
