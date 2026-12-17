"use client";

import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { useEffect } from "react";
import { usePrefersReducedMotion } from "./use_prefers_reduced_motion";

const glide = 0.16;

export function SmoothScroll() {
    const reduce_motion = usePrefersReducedMotion();

    useEffect(() => {
        if (reduce_motion) {
            return;
        }
        const lenis = new Lenis({
            lerp: glide,
            autoRaf: true,
            anchors: true,
        });
        return () => lenis.destroy();
    }, [reduce_motion]);

    return null;
}
