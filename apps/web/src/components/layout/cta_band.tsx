import { RevealPart } from "@/components/motion/reveal_part";
import { Button } from "@/components/ui/button";
import { InstallCommand } from "@/components/ui/install_command";
import { SectionFrame } from "@/components/ui/section_frame";
import { SectionTitle } from "@/components/ui/section_heading";
import { section_timing, title_span } from "@/lib/section_motion";
import { site } from "@/lib/site";

const title = `Install ${site.name} in one command`;
const faded = "and start your first session";
const after_title = title_span(title, faded) + section_timing.beat;

export function CtaBand() {
    return (
        <SectionFrame
            id="install"
            band_lines
            container_class_name="flex flex-col gap-y-8 px-(--gutter) py-18"
        >
            <SectionTitle
                title={title}
                faded={faded}
                trigger="inherit"
                className="px-(--inset) text-center lg:text-left"
            />
            <div className="mx-auto flex max-w-full flex-none flex-wrap justify-center gap-x-2 gap-y-3 px-(--inset) lg:mx-0 lg:justify-start">
                <InstallCommand
                    tone="dark"
                    intro_delay={after_title}
                    intro_trigger="inherit"
                />
                <RevealPart
                    delay={after_title + section_timing.beat}
                    className="flex"
                >
                    <Button variant="light" href={site.github_url}>
                        View on GitHub
                    </Button>
                </RevealPart>
            </div>
        </SectionFrame>
    );
}
