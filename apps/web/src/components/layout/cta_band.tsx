import { TbBrandGithub } from "react-icons/tb";
import { RevealPart } from "@/components/motion/reveal_part";
import { Button } from "@/components/ui/button";
import { InstallCommand } from "@/components/ui/install_command";
import { SectionFrame } from "@/components/ui/section_frame";
import { SectionTitle } from "@/components/ui/section_heading";
import { section_timing, title_span } from "@/lib/section_motion";
import { site } from "@/lib/site";

const title = `Install ${site.name} in one command`;
const faded = "and start your first session";
const github_label = "View on GitHub";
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
                className="px-(--inset)"
            />
            <div className="flex max-w-full items-center gap-2 px-(--inset)">
                <InstallCommand
                    tone="dark"
                    intro_delay={after_title}
                    intro_trigger="inherit"
                />
                <RevealPart
                    delay={after_title + section_timing.beat}
                    className="flex shrink-0"
                >
                    <span className="hidden sm:flex">
                        <Button variant="light" href={site.github_url}>
                            {github_label}
                        </Button>
                    </span>
                    <span className="flex sm:hidden">
                        <Button
                            variant="light"
                            icon_only
                            href={site.github_url}
                            label={github_label}
                        >
                            <TbBrandGithub
                                size={20}
                                strokeWidth={1.5}
                                aria-hidden
                            />
                        </Button>
                    </span>
                </RevealPart>
            </div>
        </SectionFrame>
    );
}
