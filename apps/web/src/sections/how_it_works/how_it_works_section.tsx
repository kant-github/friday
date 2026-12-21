import { RevealGroup, RevealItem } from "@/components/motion/reveal_group";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { ContentGrid, SectionFrame } from "@/components/ui/section_frame";
import { SectionTitle } from "@/components/ui/section_heading";
import { section_timing, title_span } from "@/lib/section_motion";
import { site } from "@/lib/site";
import { ShimmerBackdrop } from "@/components/shader/shimmer_backdrop";
import { HarnessTerminal } from "./terminal/harness_terminal";
import { Crosshair } from "@/components/separators/crosshair";

const title = `How ${site.name} works`;
const faded = "one loop: think, use a tool, read the result";
const after_title = title_span(title, faded) + section_timing.beat;

export function HowItWorksSection() {
    return (
        <SectionFrame
            id="how-it-works"
            lead={<Crosshair rail="left" label="How it works" />}
        >
            <div>
                <ContentGrid>
                    <div className="col-span-full px-(--inset) sm:col-span-10 lg:col-span-8">
                        <SectionTitle title={title} faded={faded} />
                    </div>
                    <RevealGroup
                        delay={after_title}
                        stagger={section_timing.card_stagger}
                        className="col-span-full mt-8 flex flex-wrap justify-start gap-2 px-(--inset)"
                    >
                        <RevealItem distance={12} blur={false} className="flex">
                            <Button variant="dark" href={site.github_url}>
                                Read the source
                            </Button>
                        </RevealItem>
                        <RevealItem distance={12} blur={false} className="flex">
                            <Button variant="light" href="#timeline">
                                See the timeline
                            </Button>
                        </RevealItem>
                    </RevealGroup>
                </ContentGrid>
            </div>
            <ContentGrid className="pt-12 sm:pt-16">
                <Reveal distance={24} blur={false} className="col-span-full">
                    <div className="relative isolate overflow-hidden rounded-[1.25rem] pt-10 pl-5 sm:rounded-3xl sm:pt-16 sm:pl-12 lg:pt-20 lg:pl-20">
                        <ShimmerBackdrop palette="neutral" dim={0.08} />
                        <HarnessTerminal className="rounded-none rounded-tl-2xl shadow-[0_0_0_1px_rgb(255_255_255/35%),-24px_-24px_64px_-32px_rgb(0_0_0/35%)]" />
                    </div>
                </Reveal>
            </ContentGrid>
        </SectionFrame>
    );
}
