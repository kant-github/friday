"use client";

import { useRef, useState } from "react";
import { useMotionValueEvent, useScroll } from "motion/react";
import { ContentGrid, SectionFrame } from "@/components/ui/section_frame";
import { SectionTitle } from "@/components/ui/section_heading";
import { TimelineStep, type TimelineStepData } from "./timeline_step";

const steps: TimelineStepData[] = [
    {
        id: "harness",
        date: "December 13",
        body: "The harness starts as a small terminal app, built with Bun, TypeScript, and Ink. It opens a prompt box where you type a message for the model.",
    },
    {
        id: "model",
        date: "December 13",
        body: "Friday gets a model client, so it can talk to an AI model. It keeps the chat history between turns, and learns its first tool: reading files.",
    },
    {
        id: "commands",
        date: "December 14",
        body: "Friday can now run shell commands. It reads the output and uses it to pick the next step, like running the tests and fixing what fails.",
    },
];

function reached_index(progress: number, count: number) {
    if (count < 2) {
        return 0;
    }
    return Math.min(count - 1, Math.floor(progress * (count - 1) + 0.02));
}

export function TimelineSection() {
    const list_ref = useRef<HTMLOListElement>(null);
    const { scrollYProgress } = useScroll({
        target: list_ref,
        offset: ["start 65%", "end 65%"],
    });
    const [reached, set_reached] = useState(0);
    useMotionValueEvent(scrollYProgress, "change", (value) =>
        set_reached(reached_index(value, steps.length)),
    );
    return (
        <SectionFrame id="timeline">
            <div className="pt-24 sm:pt-32">
                <ContentGrid className="items-start gap-y-12 sm:gap-y-16">
                    <div className="col-span-full px-(--inset) lg:sticky lg:top-32 lg:col-span-5">
                        <SectionTitle
                            title="Timeline"
                            faded="small steps, each one shipped and tested"
                        />
                    </div>
                    <ol
                        ref={list_ref}
                        className="col-span-full px-(--inset) lg:col-span-6 lg:col-start-7"
                    >
                        {steps.map((step, index) => (
                            <TimelineStep
                                key={step.id}
                                step={step}
                                index={index}
                                count={steps.length}
                                progress={scrollYProgress}
                                is_reached={index <= reached}
                                is_current={index === reached}
                            />
                        ))}
                    </ol>
                </ContentGrid>
            </div>
        </SectionFrame>
    );
}
