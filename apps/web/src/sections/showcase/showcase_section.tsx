"use client";

import { useEffect, useMemo, useRef } from "react";
import { motion } from "motion/react";
import { Dot } from "@/components/marks/dot";
import { line_background } from "@/components/marks/line_fade";
import { MarkLabel } from "@/components/marks/mark_label";
import { play_props } from "@/components/motion/play_props";
import { MaskedWords } from "@/components/motion/reveal_text";
import { Text } from "@/components/ui/text";
import { stagger_variants } from "@/lib/motion_variants";
import { section_timing } from "@/lib/section_motion";
import { site } from "@/lib/site";
import { ShowcaseCard, type ShowcaseItem } from "./showcase_card";
import { ShowcaseProbe } from "./showcase_probe";
import { TrackScroll } from "./track_scroll";

const track_screens = 2.8;
const label = "Inside the harness";
const title = "Behind every turn";
const faded = "a loop, two tools, your yes";

const items: ShowcaseItem[] = [
    {
        id: "loop",
        eyebrow: "01 · Loop",
        title: "A loop you can read",
        body: `${site.name} asks the model, runs the tools, and repeats. Up to 20 rounds in one turn.`,
        href: site.github_url,
        action: "Read the code",
        theme: "aurora",
        slot: "right",
    },
    {
        id: "tools",
        eyebrow: "02 · Tools",
        title: "Tools that touch your repo",
        body: "read_file and exec_command run in your own shell, with a 10 second limit per command.",
        href: site.github_url,
        action: "Read the code",
        theme: "swirl",
        slot: "left",
    },
    {
        id: "approval",
        eyebrow: "03 · Approval",
        title: "You stay in charge",
        body: `Risky tools pause the turn. ${site.name} waits until you say yes, then it goes on.`,
        href: site.github_url,
        action: "Read the code",
        theme: "bubbles",
        slot: "center",
    },
];

const cross_class =
    "[--cross-below:4.5rem] [--cross-up:4rem] [--cross-y:8rem] sm:[--cross-below:6rem] sm:[--cross-y:11rem]";

export function ShowcaseSection() {
    const track_ref = useRef<HTMLDivElement>(null);
    useEffect(() => {
        const track = track_ref.current;
        if (!track) {
            return;
        }
        const track_scroll = new TrackScroll(track, track_screens);
        track_scroll.start();
        return () => track_scroll.dispose();
    }, []);
    const title_variants = useMemo(
        () => stagger_variants(section_timing.title_stagger, 0),
        [],
    );
    return (
        <section id="showcase" className="relative -mb-[30vh] w-full min-w-0">
            <ShowcaseProbe track_ref={track_ref} screens={track_screens} />
            <div
                ref={track_ref}
                role="region"
                aria-label={label}
                className="relative h-[280vh] w-full [view-timeline-name:--showcase]"
            >
                <div className="sticky top-0 grid min-h-screen grid-cols-1 grid-rows-1 place-items-center overflow-hidden">
                    <div
                        className={`pointer-events-none absolute inset-0 ${cross_class}`}
                    >
                        <div
                            aria-hidden="true"
                            className="absolute top-(--cross-y) right-0 left-0 h-px"
                            style={line_background("x", "none")}
                        />
                        <div
                            aria-hidden="true"
                            className="absolute top-[calc(var(--cross-y)-var(--cross-up))] left-1/2 h-(--cross-up) w-px"
                            style={line_background("y", "start")}
                        />
                        <div
                            aria-hidden="true"
                            className="absolute top-(--cross-y) left-1/2 h-(--cross-below) w-px"
                            style={line_background("y", "end")}
                        />
                        <div className="absolute top-(--cross-y) left-1/2 -translate-x-1/2 -translate-y-1/2">
                            <Dot knockout />
                            <div className="absolute top-1/2 left-full flex -translate-y-1/2 bg-(--mark-surface) px-3">
                                <MarkLabel>{label}</MarkLabel>
                            </div>
                        </div>
                    </div>
                    <div className="z-1 w-full max-w-[52rem] px-(--inset) text-center">
                        <Text as="h2" size="display" wrap="balance" center>
                            <motion.span
                                className="block"
                                variants={title_variants}
                                {...play_props("view")}
                            >
                                <MaskedWords text={title} />{" "}
                                <span className="block text-faded">
                                    <MaskedWords text={faded} />
                                </span>
                            </motion.span>
                        </Text>
                    </div>
                    <div className="pointer-events-none absolute inset-0 z-2">
                        <div className="page-container relative h-full">
                            {items.map((item, index) => (
                                <ShowcaseCard
                                    key={item.id}
                                    item={item}
                                    index={index}
                                />
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
