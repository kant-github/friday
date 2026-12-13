import { Reveal } from "@/components/motion/reveal";
import { RevealGroup, RevealItem } from "@/components/motion/reveal_group";
import { RevealText } from "@/components/motion/reveal_text";
import { ArrowLink } from "@/components/ui/arrow_link";
import { Button } from "@/components/ui/button";
import { ContentGrid, SectionFrame } from "@/components/ui/section_frame";
import { Text } from "@/components/ui/text";
import { site } from "@/lib/site";
import { CapabilityItem, type Capability } from "./capability_item";

const coming_label = "Soon";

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
        <SectionFrame id="harness">
            <div className="pt-40 sm:pt-50">
                <ContentGrid className="items-start gap-y-9 lg:grid-rows-[auto_1fr] lg:gap-y-0">
                    <div className="col-span-full px-(--inset) lg:col-span-5 lg:col-start-1 lg:row-start-1">
                        <Text
                            as="h2"
                            size="title"
                            wrap="balance"
                            className="max-w-[28rem]"
                        >
                            <RevealText text="Everything the harness can reach" />
                        </Text>
                        <Reveal delay={0.25}>
                            <Text
                                size="body"
                                tone="muted"
                                wrap="pretty"
                                className="mt-7 max-w-md"
                            >
                                {`${site.name} is a harness: the loop, the tools, and the connectors around a model. It runs on your machine, keeps your keys in your .env file, and shows every tool call on screen.`}
                            </Text>
                        </Reveal>
                    </div>
                    <Reveal
                        delay={0.35}
                        className="order-last col-span-full px-(--inset) lg:order-none lg:col-span-5 lg:col-start-1 lg:row-start-2 lg:mt-8"
                    >
                        <Button href={site.github_url}>Read the source</Button>
                    </Reveal>
                    <RevealGroup
                        as="ul"
                        role="list"
                        stagger={0.05}
                        className="col-span-full grid grid-cols-subgrid items-start gap-y-2 lg:col-span-6 lg:col-start-6 lg:row-span-2 lg:row-start-1"
                    >
                        {capabilities.map((capability) => (
                            <RevealItem
                                as="li"
                                key={capability.id}
                                className={item_class}
                            >
                                <CapabilityItem
                                    capability={capability}
                                    coming_label={coming_label}
                                />
                            </RevealItem>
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
