"use client";

import { useReducedMotion } from "motion/react";
import { useEffect, useMemo, useRef, useState } from "react";
import { ShaderRenderer } from "@/sections/hero/shader_renderer";
import { ShimmerShader, shimmer_vertex_source } from "./shimmer_shader";
import { shimmer_themes, type ShimmerThemeName } from "./shimmer_themes";
import { cn } from "@/lib/utils";

type ShimmerBackdropProps = {
    theme: ShimmerThemeName;
    className?: string;
};

export function ShimmerBackdrop({ theme, className }: ShimmerBackdropProps) {
    const canvas_ref = useRef<HTMLCanvasElement>(null);
    const reduce_motion = useReducedMotion() ?? false;
    const [ready, set_ready] = useState(false);
    const shader = useMemo(
        () => new ShimmerShader(shimmer_themes[theme]),
        [theme],
    );

    useEffect(() => {
        const canvas = canvas_ref.current;
        if (!canvas) {
            return;
        }
        const renderer = new ShaderRenderer(canvas, {
            vertex_source: shimmer_vertex_source,
            fragment_source: shader.motion(),
            source_fragment_source: shader.source(),
            pixel_scale: 0.5,
            source_scale: 2,
            max_source_size: 1024,
            animate: !reduce_motion,
            still_time: 0,
            on_first_frame: () => set_ready(true),
        });
        renderer.start();
        return () => renderer.dispose();
    }, [shader, reduce_motion]);

    return (
        <div className={cn("overflow-hidden", className)} aria-hidden="true">
            <div
                className="absolute -inset-[10%] blur-[40px]"
                style={{ backgroundImage: shader.fallback() }}
            />
            <div
                className={cn(
                    "absolute inset-0 overflow-hidden transition-opacity duration-1000 ease-standard motion-reduce:transition-none",
                    ready ? "opacity-100" : "opacity-0",
                )}
            >
                <canvas ref={canvas_ref} className="block size-full" />
            </div>
            <div className="absolute inset-0 bg-black opacity-[0.04]" />
            <div className="grain absolute inset-0 opacity-20 [image-rendering:pixelated]" />
        </div>
    );
}
