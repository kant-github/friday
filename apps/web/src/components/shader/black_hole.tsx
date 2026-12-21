"use client";

import { useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { BlackHoleRenderer } from "./black_hole_renderer";
import {
    black_hole_fragment_source,
    black_hole_vertex_source,
} from "./black_hole_shader";

type BlackHoleProps = {
    className?: string;
};

export function BlackHole({ className }: BlackHoleProps) {
    const canvas_ref = useRef<HTMLCanvasElement>(null);
    const reduce_motion = useReducedMotion() ?? false;
    const [ready, set_ready] = useState(false);

    useEffect(() => {
        const canvas = canvas_ref.current;
        if (!canvas) {
            return;
        }
        const renderer = new BlackHoleRenderer(canvas, {
            vertex_source: black_hole_vertex_source,
            fragment_source: black_hole_fragment_source,
            min_pixel_scale: 1,
            max_pixel_scale: 1.5,
            animate: !reduce_motion,
            still_time: 7,
            on_first_frame: () => set_ready(true),
        });
        renderer.start();
        return () => renderer.dispose();
    }, [reduce_motion]);

    return (
        <div
            aria-hidden="true"
            className={cn(
                "pointer-events-none aspect-[24/23] transition-opacity duration-1000 ease-standard motion-reduce:transition-none",
                ready ? "opacity-100" : "opacity-0",
                className,
            )}
        >
            <canvas ref={canvas_ref} className="block size-full" />
        </div>
    );
}
