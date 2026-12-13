"use client";

import { motion } from "motion/react";
import {
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";
import { RevealItem } from "@/components/motion/reveal_group";
import { Text } from "@/components/ui/text";

export type FaqEntry = {
    id: string;
    question: string;
    answer: string;
};

type FaqItemProps = {
    entry: FaqEntry;
    is_open: boolean;
};

const content_transition = { duration: 0.2, ease: [0, 0, 0.2, 1] } as const;

const row_class = [
    "relative isolate first:-mt-5",
    "not-first:before:block not-first:before:h-0.5 not-first:before:bg-size-[6px_100%]",
    "not-first:before:bg-[repeating-radial-gradient(circle,rgb(0_0_0/15%)_0_1px,transparent_1px_6px)]",
].join(" ");

const item_class = [
    "border-b-0",
    "[&_[data-slot=accordion-content]]:[animation-duration:0.8s]",
    "[&_[data-slot=accordion-content]]:[animation-timing-function:cubic-bezier(0.16,1,0.3,1)]",
].join(" ");

const trigger_class = [
    "group/trigger relative z-50 gap-4 rounded py-0 font-normal text-ink hover:no-underline",
    "focus-visible:ring-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563eb]",
    "[&>svg]:mt-4 [&>svg]:size-5 [&>svg]:translate-y-0 [&>svg]:stroke-[1.5] [&>svg]:text-[#a59f97]",
    "[&>svg]:transition-[transform,color] [&>svg]:duration-300 hover:[&>svg]:text-ink",
].join(" ");

export function FaqItem({ entry, is_open }: FaqItemProps) {
    return (
        <RevealItem distance={12} className={row_class}>
            <AccordionItem value={entry.id} className={item_class}>
                <AccordionTrigger className={trigger_class}>
                    <span className="block flex-auto py-5 type-large text-trim text-pretty">
                        {entry.question}
                    </span>
                </AccordionTrigger>
                <AccordionContent className="p-0">
                    <div className="[mask-image:linear-gradient(black_calc(100%-0.75rem),transparent)]">
                        <motion.div
                            className="whitespace-pre-wrap pt-2 pb-8"
                            initial={{ opacity: 0, y: -8 }}
                            animate={
                                is_open
                                    ? { opacity: 1, y: 0 }
                                    : { opacity: 0, y: -8 }
                            }
                            transition={content_transition}
                        >
                            <Text size="body" tone="muted">
                                {entry.answer}
                            </Text>
                        </motion.div>
                    </div>
                </AccordionContent>
            </AccordionItem>
        </RevealItem>
    );
}
