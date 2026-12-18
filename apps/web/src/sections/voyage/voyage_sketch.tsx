"use client";

import { useEffect } from "react";
import { SketchLayer } from "@/components/sketch/sketch_layer";
import { voyage_drawing } from "./voyage_drawing";
import { VoyageFlags } from "./voyage_flags";
import { scene_height, scene_width } from "./voyage_space";

type VoyageSketchProps = {
    on_ready: () => void;
    flags_playing: boolean;
};

export function VoyageSketch({ on_ready, flags_playing }: VoyageSketchProps) {
    useEffect(() => {
        on_ready();
    }, [on_ready]);
    return (
        <svg
            viewBox={`0 0 ${scene_width} ${scene_height}`}
            aria-hidden="true"
            className="size-full"
        >
            <g
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
            >
                <SketchLayer drawings={voyage_drawing} />
                <VoyageFlags playing={flags_playing} />
            </g>
        </svg>
    );
}
