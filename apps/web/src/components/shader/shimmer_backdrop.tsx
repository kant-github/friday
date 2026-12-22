"use client";

import { useReducedMotion } from "motion/react";
import { useEffect, useMemo, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { ShaderRenderer } from "./shader_renderer";
import {
    shimmer_fragment_source,
    shimmer_vertex_source,
} from "./shimmer_shader";
import {
    shimmer_source_fragment_source,
    type ShimmerPalette,
} from "./shimmer_source_shader";

const fallback_classes: Record<ShimmerPalette, string> = {
    green: "bg-[radial-gradient(40%_70%_at_22%_45%,#1f4f3a,transparent_70%),radial-gradient(45%_60%_at_70%_40%,#e6ece9,transparent_70%),linear-gradient(115deg,#2a6b4a_0%,#6fa088_45%,#d9e1dd_70%,#b7cfc3_100%)]",
    blue: "bg-[radial-gradient(40%_70%_at_22%_45%,#1f4f7a,transparent_70%),radial-gradient(45%_60%_at_70%_40%,#e6e9ec,transparent_70%),radial-gradient(35%_50%_at_95%_20%,#3c6a92,transparent_70%),linear-gradient(115deg,#2a5b86_0%,#6f8ea8_45%,#d9dde1_70%,#b7c4cf_100%)]",
    dusk: "bg-[radial-gradient(40%_70%_at_22%_45%,#1c1b30,transparent_70%),radial-gradient(45%_60%_at_70%_40%,#98afb7,transparent_70%),radial-gradient(35%_50%_at_95%_20%,#4a5f80,transparent_70%),linear-gradient(115deg,#262b49_0%,#4a5f80_45%,#7a92ac_70%,#98afb7_100%)]",
    pearl: "bg-[linear-gradient(115deg,#7a92ac_0%,#98afb7_40%,#c3d0d6_70%,#e6ecef_100%)]",
    mist: "bg-[linear-gradient(115deg,#3d4f72_0%,#5c7694_40%,#7a92ac_70%,#98afb7_100%)]",
    slate: "bg-[linear-gradient(115deg,#262b49_0%,#3d4f72_40%,#5c7694_70%,#7a92ac_100%)]",
    indigo: "bg-[linear-gradient(115deg,#1c1b30_0%,#262b49_40%,#3d4f72_70%,#5c7694_100%)]",
    midnight: "bg-[linear-gradient(115deg,#120e1a_0%,#1c1b30_40%,#262b49_70%,#3d4f72_100%)]",
    neutral:
        "bg-[radial-gradient(40%_70%_at_22%_45%,#575758,transparent_70%),radial-gradient(45%_60%_at_70%_40%,#eeeeef,transparent_70%),radial-gradient(35%_50%_at_95%_20%,#878788,transparent_70%),linear-gradient(115deg,#6b6b6c_0%,#9a9a9b_45%,#dcdcdd_70%,#c2c2c3_100%)]",
};

type ShimmerBackdropProps = {
    palette: ShimmerPalette;
    dim?: number;
    grain?: number;
    grain_contrast?: number;
    className?: string;
};

export function ShimmerBackdrop({
    palette,
    dim = 0.12,
    grain = 0.2,
    grain_contrast = 1,
    className,
}: ShimmerBackdropProps) {
    const canvas_ref = useRef<HTMLCanvasElement>(null);
    const reduce_motion = useReducedMotion() ?? false;
    const [ready, set_ready] = useState(false);
    const source = useMemo(
        () => shimmer_source_fragment_source(palette),
        [palette],
    );

    useEffect(() => {
        const canvas = canvas_ref.current;
        if (!canvas) {
            return;
        }
        const renderer = new ShaderRenderer(canvas, {
            vertex_source: shimmer_vertex_source,
            fragment_source: shimmer_fragment_source,
            source_fragment_source: source,
            pixel_scale: 0.5,
            source_scale: 3,
            max_source_size: 2048,
            animate: !reduce_motion,
            still_time: 0,
            on_first_frame: () => set_ready(true),
        });
        renderer.start();
        return () => renderer.dispose();
    }, [reduce_motion, source]);

    return (
        <div
            className={cn("absolute inset-0 -z-10 overflow-hidden", className)}
            aria-hidden="true"
        >
            <div
                className={cn(
                    "absolute -inset-[10%] blur-[40px]",
                    fallback_classes[palette],
                )}
            />
            <div
                className={cn(
                    "absolute inset-0 overflow-hidden transition-opacity duration-1000 ease-standard motion-reduce:transition-none",
                    ready ? "opacity-100" : "opacity-0",
                )}
            >
                <canvas ref={canvas_ref} className="block size-full" />
            </div>
            <div
                className="absolute inset-0 bg-black"
                style={{ opacity: dim }}
            />
            <div
                className="grain absolute inset-0 [image-rendering:pixelated]"
                style={{
                    opacity: grain,
                    filter: `contrast(${grain_contrast})`,
                }}
            />
        </div>
    );
}
