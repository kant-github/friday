"use client";

import { useInView } from "motion/react";
import { useRef } from "react";
import { cn } from "@/lib/utils";
import { Composer } from "./composer";
import { HarnessStory } from "./harness_story";
import {
    AnswerBlock,
    ApprovedLine,
    Banner,
    PlanBlock,
    ShellLine,
    StatusLine,
    StepBlock,
    SummaryRule,
    UserMessage,
} from "./terminal_rows";
import { useStoryTime } from "./use_story_time";
import { WindowBar } from "./window_bar";

const story = new HarnessStory();

type HarnessTerminalProps = {
    className?: string;
};

export function HarnessTerminal({ className }: HarnessTerminalProps) {
    const ref = useRef<HTMLDivElement>(null);
    const in_view = useInView(ref, { amount: 0.35 });
    const time = useStoryTime(story.length, story.still_at, in_view);
    const in_app = time.reached(story.app_at);
    const spinner = time.spinner_frame();
    const status = story.run_status(time);

    return (
        <div
            ref={ref}
            className={cn(
                "overflow-hidden rounded-2xl bg-white font-mono type-micro text-neutral-800 shadow-[0_0_0_1px_rgb(0_0_0/8%),0_1px_2px_rgb(0_0_0/4%)] [font-variant-ligatures:none] sm:type-small",
                className,
            )}
        >
            <WindowBar />
            <div className="relative h-[34rem] overflow-hidden sm:h-[38rem]">
                <div className="absolute inset-x-0 bottom-0 min-h-full px-4 py-3 sm:px-5 sm:py-4">
                    <ShellLine
                        typed={time.typed(story.launch_text, story.launch)}
                        active={!in_app}
                    />
                    {in_app && <Banner />}
                    {time.reached(story.submit_at) && (
                        <UserMessage text={story.task_text} />
                    )}
                    {time.reached(story.planning.end) && (
                        <PlanBlock items={story.plan(time)} />
                    )}
                    {time.reached(story.approved_at) && <ApprovedLine />}
                    {story.steps.map(
                        (step) =>
                            time.reached(step.span.start) && (
                                <StepBlock
                                    key={step.id}
                                    step={step}
                                    done={time.reached(step.span.end)}
                                    spinner={spinner}
                                    output={story.visible_output(step, time)}
                                />
                            ),
                    )}
                    {time.reached(story.answer.start) && (
                        <AnswerBlock
                            text={time.typed(story.answer_text, story.answer)}
                            streaming={time.active(story.answer)}
                        />
                    )}
                    {time.reached(story.summary_at) && (
                        <SummaryRule
                            text={`Worked for ${story.elapsed(time)} · ${story.steps.length} tool calls · ${story.tokens_used} tokens`}
                        />
                    )}
                    {status && <StatusLine status={status} spinner={spinner} />}
                    {in_app && (
                        <Composer
                            state={story.composer_state(time)}
                            context_left={story.context_left(time)}
                        />
                    )}
                </div>
            </div>
        </div>
    );
}
