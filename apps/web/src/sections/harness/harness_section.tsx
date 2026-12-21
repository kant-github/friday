import { Reveal } from "@/components/motion/reveal";
import { RevealGroup, RevealItem } from "@/components/motion/reveal_group";
import { RevealSequence } from "@/components/motion/reveal_part";
import { BlackHole } from "@/components/shader/black_hole";
import { ArrowLink } from "@/components/ui/arrow_link";
import { Button } from "@/components/ui/button";
import { ContentGrid, SectionFrame } from "@/components/ui/section_frame";
import { SectionTitle } from "@/components/ui/section_heading";
import { section_timing, title_span } from "@/lib/section_motion";
import { site } from "@/lib/site";
import { CapabilityItem, type Capability } from "./capability_item";
import { Crosshair } from "@/components/separators/crosshair";

const coming_label = "Soon";
const title = "Everything the harness can reach";
const faded = "files, commands, and the tools around your model";
const after_title = title_span(title, faded) + section_timing.beat;

const capabilities: Capability[] = [
    { id: "read", label: "Read files", icon: "file", availability: "live" },
    {
        id: "exec",
        label: "Run commands",
        icon: "terminal",
        availability: "live",
    },
    {
        id: "history",
        label: "Chat history",
        icon: "history",
        availability: "live",
    },
    { id: "edit", label: "Edit files", icon: "pencil", availability: "coming" },
    {
        id: "figma",
        label: "Figma connector",
        icon: "frame",
        availability: "coming",
    },
    {
        id: "preview",
        label: "Browser preview",
        icon: "eye",
        availability: "coming",
    },
    { id: "mcp", label: "MCP servers", icon: "plug", availability: "coming" },
    {
        id: "stack",
        label: "React and Tailwind aware",
        icon: "layers",
        availability: "coming",
    },
    {
        id: "local",
        label: "Runs locally",
        icon: "shield",
        availability: "live",
    },
];

const item_class =
    "col-span-full px-(--inset) sm:col-span-6 md:col-span-4 lg:col-span-3";

export function HarnessSection() {
    return (
        <SectionFrame
            id="harness"
            className="overflow-x-clip"
            lead={<Crosshair rail="right" label="Harness" />}
        >
            {/*<BlackHole className="absolute top-[20.5rem] right-[calc((100%_-_100vw)/2)] hidden w-[clamp(30rem,37.5vw,45rem)] -translate-y-1/2 lg:block" />*/}
            <div className="relative">
                <ContentGrid className="items-start gap-y-9 lg:grid-rows-[auto_1fr] lg:gap-y-0">
                    <div className="col-span-full px-(--inset) lg:col-span-5 lg:col-start-1 lg:row-start-1">
                        <SectionTitle
                            title={title}
                            faded={faded}
                            className="max-w-[28rem]"
                        />
                    </div>
                    <Reveal
                        delay={after_title}
                        className="order-last col-span-full px-(--inset) lg:order-none lg:col-span-5 lg:col-start-1 lg:row-start-2 lg:mt-8"
                    >
                        <Button href={site.github_url}>Read the source</Button>
                    </Reveal>
                    <RevealGroup
                        as="ul"
                        role="list"
                        stagger={section_timing.item_stagger}
                        className="col-span-full grid grid-cols-subgrid items-start gap-y-2 lg:col-span-6 lg:col-start-6 lg:row-span-2 lg:row-start-1"
                    >
                        {capabilities.map((capability) => (
                            <RevealSequence
                                as="li"
                                key={capability.id}
                                className={item_class}
                            >
                                <CapabilityItem
                                    capability={capability}
                                    coming_label={coming_label}
                                />
                            </RevealSequence>
                        ))}
                        <RevealItem as="li" className={item_class}>
                            <span className="block py-1.5">
                                <ArrowLink
                                    label="See the code"
                                    href={site.github_url}
                                />
                            </span>
                        </RevealItem>
                    </RevealGroup>
                </ContentGrid>
            </div>
        </SectionFrame>
    );
}
