"use client";

import { useInView } from "motion/react";
import { useRef } from "react";
import { cn } from "@/lib/utils";
import { useStoryTime } from "@/sections/how_it_works/terminal/use_story_time";
import { browser_story as story } from "./browser_story";
import { ClipOverlay } from "./clip_overlay";
import { FlyingShot } from "./flying_shot";
import { MiniBrowser } from "./mini_browser";
import {
    DiffLines,
    Row,
    ShotChip,
    StepLine,
    ThinkingLine,
    TreeLine,
    UserLine,
    Cursor,
} from "./story_rows";

const project = "~/web";
const file_name = "pricing_card.tsx";
const shot_name = "pricing.png";

export function BrowserStoryVisual() {
    const root_ref = useRef<HTMLDivElement>(null);
    const target_ref = useRef<HTMLDivElement>(null);
    const first_thumb_ref = useRef<HTMLSpanElement>(null);
    const second_thumb_ref = useRef<HTMLSpanElement>(null);
    const in_view = useInView(root_ref, { amount: 0.35 });
    const time = useStoryTime(story.length, story.still_at, in_view);
    const spinner = time.spinner_frame();
    const first_clip = story.clip_state(time, story.first);
    const second_clip = story.clip_state(time, story.second);
    const first_row = story.shot_row(story.first);
    const second_row = story.shot_row(story.second);
    const opened = time.reached(story.open.end);
    const edited = time.reached(story.edit.end);

    return (
        <div
            ref={root_ref}
            aria-hidden="true"
            className={cn(
                "relative grid size-full min-h-0 grid-rows-[minmax(0,1.12fr)_minmax(0,1fr)] gap-2.5 transition-opacity duration-500",
                time.reached(story.fade_at) && "opacity-0",
            )}
        >
            <MiniBrowser
                on={story.browser_on(time)}
                url={time.typed(story.url_text, story.url_typing)}
                loading={story.loading(time)}
                page_shown={story.page_shown(time)}
                reloading={story.page_reloading(time)}
                fixed={story.page_fixed(time)}
                target_ref={target_ref}
                overlay={
                    <>
                        <ClipOverlay clip={first_clip} />
                        <ClipOverlay clip={second_clip} />
                    </>
                }
            />
            <div className="relative flex min-h-0 flex-col overflow-hidden rounded-[0.625rem] bg-terminal font-mono text-[10px] leading-[14px] text-neutral-700 shadow-[0_0_0_0.5px_rgb(0_0_0/10%),0_12px_28px_-10px_rgb(0_0_0/28%)] [font-variant-ligatures:none]">
                <div className="relative flex h-5 flex-none items-center border-b border-black/[0.06] px-2.5">
                    <div className="flex gap-1">
                        <span className="size-1.5 rounded-full bg-black/[0.12]" />
                        <span className="size-1.5 rounded-full bg-black/[0.12]" />
                        <span className="size-1.5 rounded-full bg-black/[0.12]" />
                    </div>
                    <span className="absolute inset-x-12 truncate text-center text-[9px] text-neutral-500">
                        friday — {project}
                    </span>
                </div>
                <div className="relative min-h-0 flex-1 overflow-hidden">
                    <div className="absolute inset-x-0 bottom-0 flex min-h-full flex-col justify-end gap-1.5 px-2.5 py-2">
                        <Row show={time.reached(story.ask.start)}>
                            <UserLine
                                text={time.typed(story.ask_text, story.ask)}
                                typing={!time.reached(story.sent_at)}
                            />
                        </Row>
                        <Row show={time.reached(story.open.start)}>
                            <StepLine
                                done={opened}
                                spinner={spinner}
                                verb={opened ? "Opened" : "Opening"}
                                target={story.url_text}
                            />
                            {opened && <TreeLine>200 OK</TreeLine>}
                        </Row>
                        <Row show={time.reached(first_row.start)}>
                            <StepLine
                                done={time.reached(first_row.end)}
                                spinner={spinner}
                                verb={
                                    time.reached(first_row.end)
                                        ? "Took screenshot"
                                        : "Taking screenshot"
                                }
                                target="of the pricing card"
                            />
                            {time.reached(story.first.handoff.start) && (
                                <ShotChip
                                    thumb_ref={first_thumb_ref}
                                    landed={time.reached(first_row.end)}
                                    fixed={false}
                                    label={`${shot_name} · 360×240`}
                                />
                            )}
                        </Row>
                        <Row show={time.reached(story.look.start)}>
                            <ThinkingLine
                                done={time.reached(story.look.end)}
                                label="Looking at the screenshot"
                                done_label="The Start button is 24px wider than the card"
                            />
                        </Row>
                        <Row show={time.reached(story.edit.start)}>
                            <StepLine
                                done={edited}
                                spinner={spinner}
                                verb={edited ? "Edited" : "Editing"}
                                target={file_name}
                                extra={
                                    edited && (
                                        <span className="text-neutral-500">
                                            {" ("}
                                            <span className="text-emerald-700">
                                                +1
                                            </span>{" "}
                                            <span className="text-red-600">
                                                -1
                                            </span>
                                            {")"}
                                        </span>
                                    )
                                }
                            />
                            {edited && (
                                <DiffLines
                                    removed='className="w-[344px]"'
                                    added='className="w-full"'
                                />
                            )}
                        </Row>
                        <Row show={time.reached(second_row.start)}>
                            <StepLine
                                done={time.reached(second_row.end)}
                                spinner={spinner}
                                verb={
                                    time.reached(second_row.end)
                                        ? "Took another screenshot"
                                        : "Checking the page again"
                                }
                                target=""
                            />
                            {time.reached(story.second.handoff.start) && (
                                <ShotChip
                                    thumb_ref={second_thumb_ref}
                                    landed={time.reached(second_row.end)}
                                    fixed
                                    label={`${shot_name} · button fits`}
                                />
                            )}
                        </Row>
                        <Row show={time.reached(story.answer.start)}>
                            <div className="flex text-neutral-900">
                                <span className="w-[2ch] shrink-0 text-neutral-400">
                                    •
                                </span>
                                <span className="min-w-0">
                                    {time.typed(
                                        story.answer_text,
                                        story.answer,
                                    )}
                                    {time.active(story.answer) && <Cursor />}
                                </span>
                            </div>
                        </Row>
                    </div>
                    <div className="pointer-events-none absolute inset-x-0 top-0 h-6 bg-linear-to-b from-terminal to-transparent" />
                </div>
            </div>
            <FlyingShot
                root_ref={root_ref}
                from_ref={target_ref}
                to_ref={first_thumb_ref}
                progress={story.flight(time, story.first)}
                fixed={false}
            />
            <FlyingShot
                root_ref={root_ref}
                from_ref={target_ref}
                to_ref={second_thumb_ref}
                progress={story.flight(time, story.second)}
                fixed
            />
        </div>
    );
}
