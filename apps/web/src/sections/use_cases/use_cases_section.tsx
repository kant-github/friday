"use client";

import { SectionFrame } from "@/components/ui/section_frame";
import { SectionTitle } from "@/components/ui/section_heading";
import {
    copied_label,
    copy_label,
    install_command,
    install_note,
} from "@/components/ui/install_command";
import { Reveal } from "@/components/motion/reveal";
import { Text } from "@/components/ui/text";
import { section_timing, title_span } from "@/lib/section_motion";
import { site } from "@/lib/site";
import { CodeVisual, type CodeToken } from "./code_visual";
import { UseCaseCard, type UseCase } from "./use_case_card";
import { BrowserStoryVisual } from "./browser_story/browser_story_visual";
import { ConnectorTreeVisual } from "./connector_tree/connector_tree_visual";
import { GuideBookVisual } from "./guide_book/guide_book_visual";
import { ShimmerBackdrop as StreakBackdrop } from "@/components/shader/shimmer_backdrop";
import { ShimmerBackdrop } from "./shimmer/shimmer_backdrop";
import { TextCard, type TextFeature } from "./text_card";
import { Crosshair } from "@/components/separators/crosshair";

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

const figma_card: UseCase = {
    id: "figma",
    title: "Connect Figma and build from the real design",
    body: `${site.name} reads your frames, layers, and styles, then writes components that match them.`,
    tool: { name: "figma connector", availability: "coming" },
    metric: "Frames, layers, and styles",
    href: "#how-it-works",
    streaks: "mirrored",
    scene: "connector",
    scene_title: "Figma",
    scene_leaves: ["Frames", "Layers", "Styles"],
};

const install_card: UseCase = {
    id: "install",
    title: "Install in one command",
    body: `Paste one line in your terminal. ${site.name} sets itself up, and you can start a session right away.`,
    tool: { name: "curl", availability: "live" },
    metric: install_note,
    href: "#install",
    streaks: "forward",
    command: install_tokens,
};

const entries: FeatureEntry[] = [
    { kind: "media", use_case: install_card },
    { kind: "media", use_case: figma_card },
    { kind: "media", use_case: design_card },
];

const streak_classes = {
    forward: "",
    mirrored: "-scale-x-100 -scale-y-100",
};

function card_background(use_case: UseCase) {
    if (use_case.streaks) {
        return (
            <StreakBackdrop
                palette="dusk"
                grain={0.4}
                grain_contrast={1.8}
                className={streak_classes[use_case.streaks]}
            />
        );
    }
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
    if (
        use_case.scene === "connector" &&
        use_case.scene_title &&
        use_case.scene_leaves
    ) {
        return (
            <ConnectorTreeVisual
                source={use_case.scene_title}
                kind="connector"
                leaves={use_case.scene_leaves}
            />
        );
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

const title = `What ${site.name} does for you`;
const faded = "from one install line to real design";
const description =
    "Install it with one line and start a session right away. It already knows good frontend design, and soon it will read your Figma frames and turn them into real components.";
const after_title = title_span(title, faded) + section_timing.beat;

export function UseCasesSection() {
    return (
        <SectionFrame
            id="features"
            container_class_name="flow-root"
            lead={<Crosshair rail="left" label="Use cases" />}
        >
            <div className="-mx-px grid grid-cols-12 gap-x-(--gutter) px-(--gutter)">
                <div className="col-span-full px-(--inset) lg:col-span-10">
                    <SectionTitle title={title} faded={faded} />
                    <Reveal delay={after_title} className="mt-6 sm:mt-8">
                        <Text
                            size="small"
                            tone="inherit"
                            wrap="pretty"
                            className="max-w-2xl text-faded/80"
                        >
                            {description}
                        </Text>
                    </Reveal>
                </div>
            </div>
            <ul className="-mx-px mt-12 grid grid-cols-1 gap-(--gutter) px-(--gutter) sm:mt-16 sm:grid-cols-2 lg:grid-cols-3">
                {entries.map((entry, index) =>
                    entry.kind === "text" ? (
                        <TextCard
                            key={entry.feature.id}
                            feature={entry.feature}
                            coming_label={coming_label}
                            index={index}
                        />
                    ) : (
                        <UseCaseCard
                            key={entry.use_case.id}
                            use_case={entry.use_case}
                            learn_more_label={learn_more_label}
                            coming_label={coming_label}
                            background={card_background(entry.use_case)}
                            visual={card_visual(entry.use_case)}
                            index={index}
                        />
                    ),
                )}
            </ul>
        </SectionFrame>
    );
}
