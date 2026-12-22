import { ShimmerBackdrop } from "@/components/shader/shimmer_backdrop";
import { RevealText } from "@/components/motion/reveal_text";
import { RevealWords } from "@/components/motion/reveal_words";
import { InstallCommand } from "@/components/ui/install_command";
import { Text } from "@/components/ui/text";
import { site } from "@/lib/site";
import { entry_stagger, entry_timeline } from "@/lib/entry_timeline";
import {
    HeroBackdropGate,
    HeroBackdropIntro,
    HeroDim,
    HeroShrink,
} from "./hero_cover_effect";

const title = "The AI harness for frontend work";
const body = `${site.name} lives in your terminal. It reads your code, runs your commands, and builds UI in the stack you already use.`;

export function HeroSection() {
    return (
        <section
            id="content"
            className="relative isolate z-10 -mt-28 flex [@media(min-height:44rem)]:sticky [@media(min-height:44rem)]:-top-12 min-h-[min(calc(100svh-5rem),59rem)] flex-col overflow-hidden bg-night pt-44 md:pt-48 lg:pt-52"
        >
            <HeroBackdropGate>
                <HeroBackdropIntro delay={entry_timeline.backdrop}>
                    <ShimmerBackdrop palette="dusk" grain={0.5} grain_contrast={2.5} />
                </HeroBackdropIntro>
            </HeroBackdropGate>
            <HeroShrink className="flex flex-1 flex-col will-change-transform">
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
                            delay={entry_timeline.title}
                            stagger={entry_stagger.title}
                        />
                    </Text>
                    <div className="col-span-full row-start-2 mt-12 grid grid-cols-subgrid self-end">
                        <div className="col-span-full -ml-(--gutter) flex flex-col items-start gap-8 self-end pr-(--inset) sm:col-span-10 md:col-span-9 lg:col-span-7 xl:col-span-6">
                            <Text
                                size="lead"
                                tone="inherit"
                                wrap="balance"
                                className="text-white/80"
                            >
                                <RevealWords
                                    text={body}
                                    trigger="mount"
                                    delay={entry_timeline.body}
                                    stagger={entry_stagger.body}
                                />
                            </Text>
                            <div className="flex max-w-full flex-wrap items-center gap-3">
                                <InstallCommand
                                    tone="dark"
                                    intro_delay={entry_timeline.install}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </HeroShrink>
            <HeroDim />
        </section>
    );
}
