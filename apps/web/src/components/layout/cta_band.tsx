import { Reveal } from "@/components/motion/reveal";
import { RevealText } from "@/components/motion/reveal_text";
import { Button } from "@/components/ui/button";
import { InstallCommand } from "@/components/ui/install_command";
import { SectionFrame } from "@/components/ui/section_frame";
import { Text } from "@/components/ui/text";
import { site } from "@/lib/site";

export function CtaBand() {
    return (
        <SectionFrame
            id="install"
            band_lines
            container_class_name="flex flex-col gap-x-6 gap-y-8 px-(--gutter) py-18 lg:flex-row lg:items-end"
        >
            <Text
                size="title"
                wrap="balance"
                className="my-auto flex-auto px-(--inset) text-center lg:text-left lg:text-pretty"
            >
                <RevealText text={`Install ${site.name} in one command`} />
            </Text>
            <Reveal
                delay={0.3}
                className="mx-auto flex max-w-full flex-none flex-wrap justify-center gap-x-2 gap-y-3 px-(--inset) lg:mx-0 lg:justify-start"
            >
                <InstallCommand tone="dark" />
                <Button variant="light" href={site.github_url}>
                    View on GitHub
                </Button>
            </Reveal>
        </SectionFrame>
    );
}
