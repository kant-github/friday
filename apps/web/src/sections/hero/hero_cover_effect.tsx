"use client";

import {
    motion,
    useMotionValueEvent,
    useScroll,
    useTransform,
} from "motion/react";
import { useState, type ReactNode } from "react";
import { usePrefersReducedMotion } from "@/components/motion/use_prefers_reduced_motion";

const start_offset = 48;
const cover_ratio = 0.85;
const max_dim = 0.62;
const min_scale = 0.955;
const intro_scale = 1.08;
const intro_transition = {
    opacity: { duration: 1.6, ease: [0.4, 0, 0.2, 1] },
    scale: { duration: 2.8, ease: [0.16, 1, 0.3, 1] },
} as const;

function useCoverProgress() {
    const { scrollY } = useScroll();
    return useTransform(scrollY, (value) => {
        if (typeof window === "undefined") {
            return 0;
        }
        const distance = window.innerHeight * cover_ratio;
        const progress = (value - start_offset) / distance;
        return Math.min(1, Math.max(0, progress));
    });
}

type HeroBackdropGateProps = {
    children: ReactNode;
};

export function HeroBackdropGate({ children }: HeroBackdropGateProps) {
    const progress = useCoverProgress();
    const [covered, set_covered] = useState(false);
    useMotionValueEvent(progress, "change", (value) => {
        set_covered(value >= 1);
    });
    return <div className={covered ? "hidden" : "contents"}>{children}</div>;
}

type HeroBackdropIntroProps = {
    delay?: number;
    children: ReactNode;
};

export function HeroBackdropIntro({
    delay = 0,
    children,
}: HeroBackdropIntroProps) {
    return (
        <motion.div
            className="absolute inset-0 -z-10"
            initial={{ opacity: 0, scale: intro_scale }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
                opacity: { ...intro_transition.opacity, delay },
                scale: { ...intro_transition.scale, delay },
            }}
        >
            {children}
        </motion.div>
    );
}

export function HeroDim() {
    const progress = useCoverProgress();
    const opacity = useTransform(progress, [0, 1], [0, max_dim]);
    return (
        <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10 bg-black"
            style={{ opacity }}
        />
    );
}

type HeroShrinkProps = {
    className?: string;
    children: ReactNode;
};

export function HeroShrink({ className, children }: HeroShrinkProps) {
    const reduce_motion = usePrefersReducedMotion();
    const progress = useCoverProgress();
    const scale = useTransform(progress, [0, 1], [1, min_scale]);
    return (
        <motion.div
            className={className}
            style={
                reduce_motion
                    ? undefined
                    : { scale, transformOrigin: "50% 40%" }
            }
        >
            {children}
        </motion.div>
    );
}
