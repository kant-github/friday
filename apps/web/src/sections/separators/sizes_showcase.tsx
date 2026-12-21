import { Crosshair } from "@/components/separators/crosshair";
import { SampleCards } from "./sample_cards";
import {
    details_sample,
    harness_sample,
    timeline_sample,
    use_cases_sample,
} from "./sample_content";
import { SampleBody, SampleSection } from "./sample_section";
import { Specimen } from "./specimen";

export function SizesShowcase() {
    return (
        <ol>
            <Specimen
                name="Full"
                note="Rule, rail, dot and label. For every section that has a title."
            >
                <div className="page-container pt-12 sm:pt-16">
                    <SampleCards cards={timeline_sample.cards ?? []} />
                </div>
                <SampleSection
                    section={{ ...use_cases_sample, cards: undefined }}
                    className="pb-20 sm:pb-24"
                />
            </Specimen>
            <Specimen
                name="Compact"
                note="The same mark with less space around it. For a tight spot."
            >
                <div className="page-container pt-12 sm:pt-16">
                    <SampleCards cards={harness_sample.cards ?? []} />
                </div>
                <SampleSection
                    section={{ ...details_sample, size: "compact" }}
                    className="pb-12 sm:pb-16"
                />
            </Specimen>
            <Specimen
                name="Quiet"
                note="A soft line and a grey dot. For a small break inside one section."
            >
                <SampleBody
                    section={{ ...harness_sample, cards: undefined }}
                    className="pt-16 sm:pt-20"
                />
                <Crosshair size="quiet" />
                <div className="page-container pb-12 sm:pb-16">
                    <SampleCards cards={harness_sample.cards ?? []} />
                </div>
            </Specimen>
        </ol>
    );
}
