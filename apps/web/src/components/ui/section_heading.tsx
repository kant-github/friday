import type { ReactNode } from "react";
import { Reveal } from "@/components/motion/reveal";
import { RevealText } from "@/components/motion/reveal_text";
import { word_delay } from "@/lib/motion_variants";
import { cn } from "@/lib/utils";
import { ContentGrid, SectionFrame } from "./section_frame";
import { Text } from "./text";

type SectionHeadingProps = {
    title: string;
    subtitle?: string;
    actions?: ReactNode;
    as?: "h1" | "h2" | "h3";
    className?: string;
};

const column_class =
    "col-span-full px-(--inset) sm:col-span-10 sm:col-start-2 lg:col-span-8 lg:col-start-3";

export function SectionHeading({
    title,
    subtitle,
    actions,
    as = "h2",
    className,
}: SectionHeadingProps) {
    const subtitle_delay = word_delay(title);
    const actions_delay =
        subtitle_delay + (subtitle ? word_delay(subtitle) : 0);
    return (
        <ContentGrid className={className}>
            <div className={column_class}>
                <Text as={as} size="title" wrap="balance" center>
                    <RevealText text={title} />
                    {subtitle && (
                        <>
                            {" "}
                            <span className="block text-[#a59f97]">
                                <RevealText
                                    text={subtitle}
                                    delay={subtitle_delay}
                                />
                            </span>
                        </>
                    )}
                </Text>
            </div>
            {actions && (
                <Reveal
                    delay={actions_delay + 0.1}
                    className={cn(
                        column_class,
                        "mt-8 flex flex-wrap justify-center gap-2",
                    )}
                >
                    {actions}
                </Reveal>
            )}
        </ContentGrid>
    );
}

type HeadingBandProps = SectionHeadingProps & {
    id?: string;
};

export function HeadingBand({ id, ...heading_props }: HeadingBandProps) {
    return (
        <SectionFrame id={id}>
            <div className="pt-40 sm:pt-50">
                <SectionHeading {...heading_props} />
            </div>
        </SectionFrame>
    );
}
