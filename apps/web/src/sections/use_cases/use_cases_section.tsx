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
import { GuideBookVisual } from "./guide_book/guide_book_visual";
import { ShimmerBackdrop } from "./shimmer/shimmer_backdrop";
import { TextCard, type TextFeature } from "./text_card";

const install_tokens: CodeToken[] = install_command
    .split(" ")
    .map((text, index) => ({ text, accent: index > 0 && text !== "|" }));

const learn_more_label = "Learn more";
const coming_label = "Coming soon";

type FeatureEntry =
    | { kind: "text"; feature: TextFeature }
    | { kind: "media"; use_case: UseCase };

const design_card: UseCase = {
    id: "design",
    title: "Knows good frontend design out of the box",
    body: `Built-in skills guide every component ${site.name} writes, so your UI looks designed, not just working.`,
    tool: { name: "design skills", availability: "live" },
    metric: "Layout, type, color, and motion",
    href: "#how-it-works",
    theme: "prism",
    scene: "guide",
    scene_title: "Frontend Design Guide",
};

const figma_feature: TextFeature = {
    id: "figma",
    eyebrow: "Figma connector",
    availability: "coming",
    title: "Connect Figma and build from the real design",
    body: `${site.name} reads your frames, layers, and styles, then writes components that match them.`,
    tags: ["Frames", "Variables", "Styles", "Components"],
};

const install_card: UseCase = {
    id: "install",
    title: "Install in one command",
    body: `Paste one line in your terminal. ${site.name} sets itself up, and you can start a session right away.`,
    tool: { name: "curl", availability: "live" },
    metric: install_note,
    href: "#install",
    theme: "ripples",
    command: install_tokens,
};

const entries: FeatureEntry[] = [
    { kind: "media", use_case: install_card },
    { kind: "media", use_case: design_card },
    { kind: "text", feature: figma_feature },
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
    if (use_case.scene === "guide" && use_case.scene_title) {
        return <GuideBookVisual title={use_case.scene_title} />;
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
                    {entries.map((entry) =>
                        entry.kind === "text" ? (
                            <TextCard
                                key={entry.feature.id}
                                feature={entry.feature}
                                coming_label={coming_label}
                            />
                        ) : (
                            <UseCaseCard
                                key={entry.use_case.id}
                                use_case={entry.use_case}
                                learn_more_label={learn_more_label}
                                coming_label={coming_label}
                                background={card_background(entry.use_case)}
                                visual={card_visual(entry.use_case)}
                            />
                        ),
                    )}
                </ul>
            </Reveal>
        </SectionFrame>
    );
}
