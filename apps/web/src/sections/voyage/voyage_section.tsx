"use client";

import { useInView } from "motion/react";
import dynamic from "next/dynamic";
import { useCallback, useRef, useState } from "react";
import { SketchWipe } from "@/components/sketch/sketch_wipe";
import { scene_height, scene_width } from "./voyage_space";

const VoyageSketch = dynamic(
    () => import("./voyage_sketch").then((module) => module.VoyageSketch),
    { ssr: false },
);

const near_screen_margin = "800px 0px";
const frame_class_name =
    "page-container relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_7%,black_90%,transparent)]";
const scene_label =
    "A pencil drawing of a three-masted sailing ship under full sail on a calm sea. A small island with palm trees sits on the horizon to the right.";

export function VoyageSection() {
    const frame = useRef<HTMLDivElement>(null);
    const near_screen = useInView(frame, {
        once: true,
        margin: near_screen_margin,
    });
    const on_screen = useInView(frame, { once: true, amount: 0.25 });
    const in_view = useInView(frame);
    const [sketch_ready, set_sketch_ready] = useState(false);
    const mark_ready = useCallback(() => set_sketch_ready(true), []);
    return (
        <section className="relative">
            <div ref={frame} className={frame_class_name}>
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[10%] bg-linear-to-b from-page to-transparent"
                />
                <SketchWipe
                    shown={on_screen && sketch_ready}
                    label={scene_label}
                    class_name="w-[260%] -translate-x-[4%] text-stone-800 [--sketch-ground:var(--color-page)] md:w-full md:translate-x-0"
                    style={{ aspectRatio: `${scene_width} / ${scene_height}` }}
                >
                    {near_screen && (
                        <VoyageSketch
                            on_ready={mark_ready}
                            flags_playing={in_view && sketch_ready}
                        />
                    )}
                </SketchWipe>
            </div>
        </section>
    );
}
