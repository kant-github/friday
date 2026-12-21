import { Crosshair } from "@/components/separators/crosshair";
import { cn } from "@/lib/utils";
import { SampleCards } from "./sample_cards";
import type { SampleSection as SampleSectionData } from "./sample_content";
import { SampleHead } from "./sample_head";

type SampleSectionProps = {
    section: SampleSectionData;
    className?: string;
};

export function SampleBody({ section, className }: SampleSectionProps) {
    return (
        <div
            className={cn(
                "page-container space-y-12 sm:space-y-16",
                className,
            )}
        >
            {section.title && <SampleHead section={section} />}
            {section.cards && <SampleCards cards={section.cards} />}
            {section.panel && (
                <div className="page-grid">
                    <div className="col-span-full h-56 rounded-panel bg-night sm:h-72" />
                </div>
            )}
        </div>
    );
}

export function SampleSection({ section, className }: SampleSectionProps) {
    return (
        <section className={className}>
            <Crosshair
                rail={section.rail}
                size={section.size}
                tail={section.tail}
                label={section.label}
            />
            <SampleBody section={section} />
        </section>
    );
}
