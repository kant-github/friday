"use client";

import {
    motion,
    useMotionValueEvent,
    useScroll,
    useTransform,
    type Variants,
} from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { usePrefersReducedMotion } from "@/components/motion/use_prefers_reduced_motion";

const max_dim = 0.7;
const min_scale = 0.955;
const play_at = 0.45;
const play_variants: Variants = { hidden: {}, shown: {} };

type FooterRevealProps = {
    children: ReactNode;
};

export function FooterReveal({ children }: FooterRevealProps) {
    const ref = useRef<HTMLDivElement>(null);
    const reduce_motion = usePrefersReducedMotion();
    const sizes = useRef({ limit: 0, block: 1 });
    const { scrollY } = useScroll();
    const [revealed, set_revealed] = useState(false);

    useEffect(() => {
        const block = ref.current;
        if (!block) {
            return;
        }
        const measure = () => {
            sizes.current = {
                limit:
                    document.documentElement.scrollHeight - window.innerHeight,
                block: Math.max(1, block.offsetHeight),
            };
        };
        measure();
        const observer = new ResizeObserver(measure);
        observer.observe(document.body);
        window.addEventListener("resize", measure);
        return () => {
            observer.disconnect();
            window.removeEventListener("resize", measure);
        };
    }, []);

    const progress = useTransform(scrollY, (value) => {
        const { limit, block } = sizes.current;
        if (limit <= 0) {
            return 0;
        }
        const revealed = 1 - (limit - value) / block;
        return Math.min(1, Math.max(0, revealed));
    });
    useMotionValueEvent(progress, "change", (value) => {
        if (value >= play_at) {
            set_revealed(true);
        }
    });
    const opacity = useTransform(progress, [0, 1], [max_dim, 0]);
    const scale = useTransform(progress, [0, 1], [min_scale, 1]);

    return (
        <div
            ref={ref}
            className="dark-surface sticky bottom-0 z-0 overflow-hidden bg-[#0b0a09] text-ink"
        >
            <motion.div
                className="will-change-transform"
                variants={play_variants}
                initial="hidden"
                animate={revealed ? "shown" : "hidden"}
                style={
                    reduce_motion
                        ? undefined
                        : { scale, transformOrigin: "50% 60%" }
                }
            >
                {children}
            </motion.div>
            <motion.div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-black"
                style={{ opacity }}
            />
        </div>
    );
}
