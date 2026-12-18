"use client";

import { useEffect, useRef } from "react";
import { usePrefersReducedMotion } from "@/components/motion/use_prefers_reduced_motion";
import { tone_style } from "@/components/sketch/sketch_layer";
import { FrameLoop } from "./frame_loop";
import { flag_waves } from "./ship/flag_wave";

const still_frames = flag_waves.map((flag) => flag.frame_at(0));

type VoyageFlagsProps = {
    playing: boolean;
};

export function VoyageFlags({ playing }: VoyageFlagsProps) {
    const cloth_paths = useRef<(SVGPathElement | null)[]>([]);
    const fold_paths = useRef<(SVGPathElement | null)[]>([]);
    const reduce_motion = usePrefersReducedMotion();

    useEffect(() => {
        if (!playing || reduce_motion) {
            return;
        }
        const loop = new FrameLoop((seconds) => {
            flag_waves.forEach((flag, index) => {
                const frame = flag.frame_at(seconds);
                cloth_paths.current[index]?.setAttribute("d", frame.cloth);
                fold_paths.current[index]?.setAttribute("d", frame.folds);
            });
        });
        loop.start();
        return () => loop.stop();
    }, [playing, reduce_motion]);

    return flag_waves.map((flag, index) => (
        <g key={index}>
            <path
                d={flag.staff()}
                fill="none"
                strokeWidth={tone_style.ink.width}
                strokeOpacity={tone_style.ink.opacity}
            />
            <path
                ref={(element) => {
                    cloth_paths.current[index] = element;
                }}
                d={still_frames[index]?.cloth}
                className="fill-[var(--sketch-ground,var(--color-page))]"
                strokeWidth={tone_style.line.width}
                strokeOpacity={tone_style.line.opacity + 0.1}
            />
            <path
                ref={(element) => {
                    fold_paths.current[index] = element;
                }}
                d={still_frames[index]?.folds}
                fill="none"
                strokeWidth={tone_style.soft.width}
                strokeOpacity={tone_style.soft.opacity}
            />
        </g>
    ));
}
