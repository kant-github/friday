import { Reveal } from "@/components/motion/reveal";
import { RevealText } from "@/components/motion/reveal_text";
import { Button } from "@/components/ui/button";
import { ContentGrid, SectionFrame } from "@/components/ui/section_frame";
import { Text } from "@/components/ui/text";
import { site } from "@/lib/site";
import { word_delay } from "@/lib/motion_variants";
import { ShimmerBackdrop } from "@/components/shader/shimmer_backdrop";
import { HarnessTerminal } from "./terminal/harness_terminal";

const title = `How ${site.name} works`;
const subtitle = "one loop: think, use a tool, read the result";

export function HowItWorksSection() {
    const actions_delay = word_delay(title) + word_delay(subtitle) + 0.1;

    return (
        <SectionFrame id="how-it-works">
            <div className="pt-40 sm:pt-50">
                <ContentGrid>
                    <div className="col-span-full px-(--inset) sm:col-span-10 sm:col-start-2 lg:col-span-8 lg:col-start-3">
                        <Text
                            as="h2"
                            size="title"
                            tone="inherit"
                            wrap="balance"
                            center
                            className="text-ink"
                        >
                            <RevealText text={title} />{" "}
                            <span className="block text-[#a59f97]">
                                <RevealText
                                    text={subtitle}
                                    delay={word_delay(title)}
                                />
                            </span>
                        </Text>
                    </div>
                    <Reveal
                        delay={actions_delay}
                        className="col-span-full mt-8 flex flex-wrap justify-center gap-2 px-(--inset)"
                    >
                        <Button variant="dark" href={site.github_url}>
                            Read the source
                        </Button>
                        <Button variant="light" href="#timeline">
                            See the timeline
                        </Button>
                    </Reveal>
                </ContentGrid>
            </div>
            <ContentGrid className="pt-16 sm:pt-20">
                <Reveal kind="settle" amount={0.15} className="col-span-full">
                    <div className="relative isolate overflow-hidden rounded-[1.25rem] pt-10 pl-5 sm:rounded-3xl sm:pt-16 sm:pl-12 lg:pt-20 lg:pl-20">
                        <ShimmerBackdrop palette="blue" dim={0.08} />
                        <HarnessTerminal className="rounded-none rounded-tl-2xl shadow-[0_0_0_1px_rgb(255_255_255/35%),-24px_-24px_64px_-32px_rgb(0_0_0/35%)]" />
                    </div>
                </Reveal>
            </ContentGrid>
        </SectionFrame>
    );
}
