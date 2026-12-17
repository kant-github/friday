"use client";

import {
    motion,
    useMotionTemplate,
    useScroll,
    useTransform,
    type MotionValue,
} from "motion/react";
import type { ReactNode } from "react";
import { TbChevronRight } from "react-icons/tb";
import { RevealText } from "@/components/motion/reveal_text";
import { usePrefersReducedMotion } from "@/components/motion/use_prefers_reduced_motion";
import { Button } from "@/components/ui/button";
import { site } from "@/lib/site";

const strip_height = 48;
const corner_height = 22;
const open_delay = 0.2;
const text_delay = 0.75;
const action_delay = 1.25;
const open_transition = {
    duration: 1.1,
    ease: [0.16, 1, 0.3, 1],
    delay: open_delay,
} as const;

const announcement = {
    short_text: "Figma connector is coming",
    long_text: `The Figma connector is coming to ${site.name}. Turn frames into real components.`,
    action_label: "Follow along",
    action_aria_label: `Follow the ${site.name} timeline`,
    href: "#timeline",
} as const;

function CornerLeft() {
    return (
        <motion.svg
            viewBox="0 0 20 22"
            className="absolute -bottom-5 left-0 w-5 origin-top-left text-black"
            aria-hidden="true"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={open_transition}
        >
            <path
                d="M20 2C8.95431 2 0 10.9543 0 22V0H20V2Z"
                fill="currentColor"
            />
        </motion.svg>
    );
}

function CornerRight() {
    return (
        <motion.svg
            viewBox="0 0 20 22"
            className="absolute right-0 -bottom-5 w-5 origin-top-right text-black"
            aria-hidden="true"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={open_transition}
        >
            <path
                d="M0 2C11.0457 2 20 10.9543 20 22V0H0V2Z"
                fill="currentColor"
            />
        </motion.svg>
    );
}

type ScrollFadeProps = {
    scroll: MotionValue<number>;
    from: number;
    to: number;
    className?: string;
    children: ReactNode;
};

function ScrollFade({
    scroll,
    from,
    to,
    className,
    children,
}: ScrollFadeProps) {
    const reduce_motion = usePrefersReducedMotion();
    const opacity = useTransform(scroll, [from, to], [1, 0]);
    const scale = useTransform(scroll, [from, to], [1, 0.9]);
    const blur = useTransform(scroll, [from, to], [0, 6]);
    const filter = useMotionTemplate`blur(${blur}px)`;
    return (
        <motion.div
            className={className}
            style={reduce_motion ? undefined : { opacity, scale, filter }}
        >
            {children}
        </motion.div>
    );
}

export function AnnouncementBar() {
    const reduce_motion = usePrefersReducedMotion();
    const { scrollY } = useScroll();
    const scroll = useTransform(scrollY, [0, strip_height], [0, strip_height], {
        clamp: true,
    });
    const content_y = useTransform(scroll, (value) => value / 2);
    const line_scale = useTransform(scroll, [0, strip_height * 0.8], [1, 0]);

    return (
        <div className="relative z-50 h-12">
            <motion.div
                className="absolute inset-0"
                initial={{ y: -(strip_height + corner_height) }}
                animate={{ y: 0 }}
                transition={open_transition}
            >
                <div className="absolute inset-0 bg-black">
                    <CornerLeft />
                    <CornerRight />
                </div>
                <div className="absolute inset-0 overflow-hidden">
                    <motion.div
                        className="pointer-events-none absolute inset-y-0 left-0 w-[38%] bg-[linear-gradient(100deg,transparent,rgb(255_255_255/12%)_50%,transparent)]"
                        aria-hidden="true"
                        initial={{ x: "-110%", opacity: 0 }}
                        animate={{ x: "290%", opacity: [0, 1, 1, 0] }}
                        transition={{
                            duration: 1.6,
                            delay: text_delay,
                            ease: [0.4, 0, 0.2, 1],
                        }}
                    />
                    <motion.div
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-px"
                        aria-hidden="true"
                        style={{ scaleX: line_scale }}
                    >
                        <motion.div
                            className="size-full bg-[linear-gradient(90deg,transparent,rgb(255_255_255/20%)_50%,transparent)]"
                            initial={{ scaleX: 0, opacity: 0 }}
                            animate={{ scaleX: 1, opacity: 1 }}
                            transition={{ ...open_transition, duration: 1.4 }}
                        />
                    </motion.div>
                    <motion.div
                        className="absolute inset-x-0 bottom-0 flex h-12 items-center justify-center px-4"
                        style={reduce_motion ? undefined : { y: content_y }}
                    >
                        <ScrollFade scroll={scroll} from={4} to={30}>
                            <p className="type-small text-white">
                                <span className="md:hidden">
                                    <RevealText
                                        text={announcement.short_text}
                                        trigger="mount"
                                        delay={text_delay}
                                    />
                                </span>
                                <span className="hidden md:inline">
                                    <RevealText
                                        text={announcement.long_text}
                                        trigger="mount"
                                        delay={text_delay}
                                    />
                                </span>
                            </p>
                        </ScrollFade>
                        <ScrollFade
                            scroll={scroll}
                            from={0}
                            to={22}
                            className="ml-4 flex"
                        >
                            <motion.div
                                className="flex"
                                initial={{
                                    opacity: 0,
                                    scale: 0.8,
                                    x: -10,
                                    filter: "blur(6px)",
                                }}
                                animate={{
                                    opacity: 1,
                                    scale: 1,
                                    x: 0,
                                    filter: "blur(0px)",
                                }}
                                transition={{
                                    type: "spring",
                                    duration: 0.8,
                                    bounce: 0.28,
                                    delay: action_delay,
                                }}
                            >
                                <span className="hidden sm:flex">
                                    <Button
                                        variant="glass"
                                        size="xs"
                                        href={announcement.href}
                                        label={announcement.action_aria_label}
                                    >
                                        {announcement.action_label}
                                    </Button>
                                </span>
                                <span className="flex sm:hidden">
                                    <Button
                                        variant="glass"
                                        size="xs"
                                        icon_only
                                        href={announcement.href}
                                        label={announcement.action_aria_label}
                                        className="h-6"
                                    >
                                        <TbChevronRight
                                            size={14}
                                            strokeWidth={1.5}
                                            aria-hidden
                                        />
                                    </Button>
                                </span>
                            </motion.div>
                        </ScrollFade>
                    </motion.div>
                </div>
            </motion.div>
        </div>
    );
}
