import {
    faq_sample,
    harness_sample,
    use_cases_sample,
    type SampleSection as SampleSectionData,
} from "./sample_content";
import { SampleSection } from "./sample_section";
import { Specimen } from "./specimen";

type PositionEntry = {
    id: string;
    name: string;
    note: string;
    section: SampleSectionData;
};

const entries: PositionEntry[] = [
    {
        id: "right",
        name: "Right",
        note: "14% from the right edge. The same place the pitch section uses.",
        section: { ...harness_sample, cards: undefined },
    },
    {
        id: "left",
        name: "Left",
        note: "On the left text edge, where every title starts.",
        section: { ...use_cases_sample, cards: undefined },
    },
    {
        id: "middle",
        name: "Middle",
        note: "On the text edge of the right column. On a phone it moves to the left.",
        section: faq_sample,
    },
];

export function PositionsShowcase() {
    return (
        <ol>
            {entries.map((entry, position) => (
                <Specimen
                    key={entry.id}
                    index={`0${position + 1}`}
                    name={entry.name}
                    note={entry.note}
                >
                    <SampleSection
                        section={entry.section}
                        className="pb-20 sm:pb-24"
                    />
                </Specimen>
            ))}
        </ol>
    );
}
