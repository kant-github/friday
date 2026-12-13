"use client";

import { SectionFrame } from "@/components/ui/section_frame";
import { Text } from "@/components/ui/text";
import { Reveal } from "@/components/motion/reveal";
import { RevealText } from "@/components/motion/reveal_text";
import {
    copied_label,
    copy_label,
    install_command,
    install_note,
} from "@/components/ui/install_command";
import { site } from "@/lib/site";
import { CodeVisual, type CodeToken } from "./code_visual";
import { UseCaseCard, type UseCase } from "./use_case_card";
import { BrowserStoryVisual } from "./browser_story/browser_story_visual";
import { ShimmerBackdrop } from "./shimmer/shimmer_backdrop";
import { TextCard, type TextFeature } from "./text_card";

const install_tokens: CodeToken[] = install_command
    .split(" ")
    .map((text, index) => ({ text, accent: index > 0 && text !== "|" }));

const learn_more_label = "Learn more";
const coming_label = "Coming soon";

const cards: UseCase[] = [
    {
        id: "install",
        title: "Install in one command",
        body: `Paste one line in your terminal. ${site.name} sets itself up, and you can start a session right away.`,
        tool: { name: "curl", availability: "live" },
        metric: install_note,
        href: "#install",
        theme: "ripples",
        command: install_tokens,
    },
];

const text_features: TextFeature[] = [
    {
        id: "design",
        eyebrow: "Design partner",
        availability: "live",
        title: "Knows good frontend design out of the box",
        body: `Built-in skills guide every component ${site.name} writes, so your UI looks designed, not just working.`,
        tags: [
            "Layout",
            "Typography",
            "Color",
            "Motion",
            "Accessibility",
            "Responsive",
        ],
    },
    {
        id: "figma",
        eyebrow: "Figma connector",
        availability: "coming",
        title: "Connect Figma and build from the real design",
        body: `${site.name} reads your frames, layers, and styles, then writes components that match them.`,
        tags: ["Frames", "Variables", "Styles", "Components"],
    },
];

function card_background(use_case: UseCase) {
    if (use_case.theme) {
        return (
            <ShimmerBackdrop
                theme={use_case.theme}
                className="absolute inset-0 -z-10"
            />
        );
    }
    return undefined;
}

function card_visual(use_case: UseCase) {
    if (use_case.scene === "browser") {
        return <BrowserStoryVisual />;
    }
    if (!use_case.command) {
        return undefined;
    }
    return (
        <CodeVisual
            tokens={use_case.command}
            copy_label={copy_label}
            copied_label={copied_label}
        />
    );
}

export function UseCasesSection() {
    return (
        <SectionFrame
            id="features"
            container_class_name="flow-root pt-40 sm:pt-50"
        >
            <div className="-mx-px mb-6 grid grid-cols-12 gap-x-(--gutter) px-(--gutter) sm:mb-10">
                <Text
                    as="h2"
                    size="title"
                    className="col-span-full px-(--inset) sm:col-span-10 lg:col-span-8"
                >
                    <RevealText text={`What ${site.name} does for you`} />
                </Text>
            </div>
            <Reveal distance={24} amount={0.15} blur={false}>
                <ul className="-mx-px grid grid-cols-1 gap-(--gutter) px-(--gutter) sm:grid-cols-2 lg:grid-cols-3">
                    {text_features.map((feature) => (
                        <TextCard
                            key={feature.id}
                            feature={feature}
                            coming_label={coming_label}
                        />
                    ))}
                    {cards.map((use_case) => (
                        <UseCaseCard
                            key={use_case.id}
                            use_case={use_case}
                            learn_more_label={learn_more_label}
                            coming_label={coming_label}
                            background={card_background(use_case)}
                            visual={card_visual(use_case)}
                        />
                    ))}
                </ul>
            </Reveal>
        </SectionFrame>
    );
}
