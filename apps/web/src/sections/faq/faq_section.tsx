"use client";

import { useState } from "react";
import { FaqItem, type FaqEntry } from "./faq_item";
import { Accordion } from "@/components/ui/accordion";
import { SectionFrame, ContentGrid } from "@/components/ui/section_frame";
import { SectionTitle } from "@/components/ui/section_heading";
import { install_command, install_note } from "@/components/ui/install_command";
import { site } from "@/lib/site";
import { RevealGroup } from "@/components/motion/reveal_group";
import { section_timing } from "@/lib/section_motion";
import { Crosshair } from "@/components/separators/crosshair";

const faq_entries: FaqEntry[] = [
    {
        id: "what",
        question: `What is ${site.name}?`,
        answer: `${site.name} is an AI harness that runs in your terminal. A harness is everything around the model: the loop, the tools it can use, and the connectors to your other apps. It works like OpenAI's Codex CLI, but it is written in TypeScript on Bun.`,
    },
    {
        id: "frontend",
        question: "Why is it built for frontend work?",
        answer: `Frontend work needs more than code. It needs the design, your components, and a look at the result. ${site.name} is growing toward all three: a Figma connector, a feel for your stack, and a browser preview.`,
    },
    {
        id: "connectors",
        question: "Which connectors will it have?",
        answer: "Figma comes first, so you can turn a frame into components. After that, MCP servers, so you can plug in the other tools your team already uses.",
    },
    {
        id: "install",
        question: `How do I install ${site.name}?`,
        answer: `Run ${install_command} in your terminal. ${install_note}.`,
    },
    {
        id: "model",
        question: "Which model does it use?",
        answer: `${site.name} talks to OpenAI models through your ChatGPT account, the same way Codex CLI does. You choose the model with FRIDAY_MODEL in your .env file.`,
    },
    {
        id: "privacy",
        question: "Where does my code go?",
        answer: `Your code stays on your machine. Only your messages, and the parts of files that ${site.name} reads, are sent to the model to get an answer.`,
    },
    {
        id: "ready",
        question: "Is it ready for daily work?",
        answer: `Not yet. ${site.name} grows in small steps, and each step is tested before the next one starts. Follow the timeline to see what is live today.`,
    },
];

export function FaqSection() {
    const [open_ids, set_open_ids] = useState<string[]>([]);
    return (
        <SectionFrame
            id="faq"
            container_class_name="pb-10 sm:pb-14"
            lead={
                <Crosshair
                    rail="left"
                    tail="long"
                    label="FAQ"
                    className="[--cross-below:2.75rem] sm:[--cross-below:3.5rem]"
                />
            }
        >
            <ContentGrid>
                <div className="col-span-full mb-12 px-(--inset) pl-[calc(var(--inset)+1.75rem)] sm:mb-16 sm:pl-[calc(var(--inset)+2.5rem)] lg:col-span-5 lg:mb-0">
                    <SectionTitle
                        title="Frequently asked questions"
                        faded="short answers before you install"
                    />
                </div>
                <div className="col-span-full px-(--inset) lg:col-span-7">
                    <Accordion
                        type="multiple"
                        value={open_ids}
                        onValueChange={set_open_ids}
                        className="flow-root"
                    >
                        <RevealGroup stagger={section_timing.item_stagger}>
                            {faq_entries.map((entry, index) => (
                                <FaqItem
                                    key={entry.id}
                                    entry={entry}
                                    is_first={index === 0}
                                    is_open={open_ids.includes(entry.id)}
                                />
                            ))}
                        </RevealGroup>
                    </Accordion>
                </div>
            </ContentGrid>
        </SectionFrame>
    );
}
