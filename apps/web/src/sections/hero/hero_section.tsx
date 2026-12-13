import { ShimmerBackdrop } from "@/components/shader/shimmer_backdrop";
import { Reveal } from "@/components/motion/reveal";
import { RevealText } from "@/components/motion/reveal_text";
import { InstallCommand } from "@/components/ui/install_command";
import { Text } from "@/components/ui/text";
import { site } from "@/lib/site";
import { word_delay } from "@/lib/motion_variants";
import { nav_trigger_attribute } from "@/components/layout/header/nav_trigger";

const title = "The AI harness for frontend work";
const body = `${site.name} lives in your terminal. It reads your code, runs your commands, and builds UI in the stack you already use.`;

export function HeroSection() {
    const trigger_props = { [nav_trigger_attribute]: "" };
    const title_delay = 0.15;
    const after_title = title_delay + word_delay(title);
    return (
        <section
            id="content"
            className="relative isolate -mt-16 flex min-h-[min(calc(100svh-8rem),56rem)] flex-col overflow-hidden bg-night pt-32 md:pt-36 lg:pt-40"
        >
            <ShimmerBackdrop palette="green" />
            <div className="page-container page-grid flex-1 grid-rows-[auto_1fr] pb-(--outer-gutter) sm:pb-16">
                <Text
                    as="h1"
                    size="display"
                    tone="paper"
                    wrap="balance"
                    className="col-span-full -ml-(--gutter) pr-(--inset) md:col-span-10 lg:col-span-8"
                >
                    <RevealText
                        text={title}
                        trigger="mount"
                        delay={title_delay}
                    />
                </Text>
                <div className="col-span-full row-start-2 mt-12 grid grid-cols-subgrid self-end">
                    <div className="col-span-full -ml-(--gutter) flex flex-col items-start gap-8 self-end pr-(--inset) sm:col-span-10 md:col-span-9 lg:col-span-7 xl:col-span-6">
                        <Reveal trigger="mount" delay={after_title}>
                            <Text
                                size="lead"
                                tone="inherit"
                                wrap="balance"
                                className="text-white/80"
                            >
                                {body}
                            </Text>
                        </Reveal>
                        <Reveal
                            trigger="mount"
                            delay={after_title + 0.12}
                            className="flex max-w-full flex-wrap items-center gap-3"
                        >
                            <InstallCommand tone="dark" />
                        </Reveal>
                    </div>
                </div>
            </div>
            <div
                className="absolute inset-x-0 bottom-0 h-px"
                {...trigger_props}
            />
        </section>
    );
}
