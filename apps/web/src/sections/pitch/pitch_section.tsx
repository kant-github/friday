"use client";

import { useScroll } from "motion/react";
import { useRef, type ReactNode } from "react";
import {
    ScrollFillText,
    fill_length,
} from "@/components/motion/scroll_fill_text";
import { MarkLabel } from "@/components/marks/mark_label";
import { Text } from "@/components/ui/text";

const pitch = {
    title: "Stop describing your UI in long prompts and hoping it comes out right.",
    subtitle:
        "Start shipping it from your terminal today, in the stack you already use.",
} as const;

const title_length = fill_length(pitch.title);
const subtitle_length = fill_length(pitch.subtitle);

const cross_class = "top-32 sm:top-44";
const rail_class = "right-0 lg:right-[14%]";

type PitchSectionProps = {
    children: ReactNode;
};

export function PitchSection({ children }: PitchSectionProps) {
    const title_ref = useRef<HTMLDivElement>(null);
    const { scrollYProgress: progress } = useScroll({
        target: title_ref,
        offset: ["start 0.85", "end 0.4"],
    });
    return (
        <section className="relative overflow-hidden pb-20 sm:pb-28">
            <div
                aria-hidden="true"
                className={`absolute inset-x-0 h-px bg-black/10 ${cross_class}`}
            />
            <div className="relative">
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0"
                >
                    <div className="page-container relative h-full">
                        <div
                            className={`absolute inset-y-0 w-px bg-black/10 ${rail_class}`}
                        />
                        <div
                            className={`absolute grid size-8 translate-x-1/2 -translate-y-1/2 place-items-center bg-page ${cross_class} ${rail_class}`}
                        >
                            <span className="size-2.5 rounded-full bg-mark" />
                            <MarkLabel className="absolute top-1/2 right-full -translate-y-1/2 bg-page px-3">
                                Resources
                            </MarkLabel>
                        </div>
                    </div>
                </div>
                <div className="page-container relative">
                    <div className="flex flex-col items-end px-(--inset) pt-52 pb-10 text-right sm:pt-72 sm:pb-14 lg:mr-[14%] lg:pr-12">
                        <div ref={title_ref} className="max-w-[48rem]">
                            <Text
                                as="h2"
                                size="title"
                                wrap="balance"
                                aria_label={`${pitch.title} ${pitch.subtitle}`}
                            >
                                <ScrollFillText
                                    text={pitch.title}
                                    progress={progress}
                                    total={title_length + subtitle_length}
                                />{" "}
                                <span className="block font-light text-faded">
                                    <ScrollFillText
                                        text={pitch.subtitle}
                                        progress={progress}
                                        offset={title_length}
                                        total={title_length + subtitle_length}
                                    />
                                </span>
                            </Text>
                        </div>
                    </div>
                </div>
            </div>
            <div className="relative">
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-[42%]"
                >
                    <div className="page-container relative h-full">
                        <div
                            className={`absolute inset-y-0 w-px bg-[linear-gradient(to_bottom,rgb(0_0_0/10%)_25%,transparent)] ${rail_class}`}
                        />
                    </div>
                </div>
                {children}
            </div>
        </section>
    );
}
