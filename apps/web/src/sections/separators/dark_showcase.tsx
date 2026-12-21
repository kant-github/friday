import { install_sample } from "./sample_content";
import { SampleSection } from "./sample_section";
import { Specimen } from "./specimen";

export function DarkShowcase() {
    return (
        <ol>
            <Specimen
                name="On a dark band"
                note="Same mark, light lines. The dot's cut-out takes the band's own colour."
                dark
            >
                <SampleSection
                    section={install_sample}
                    className="pb-20 sm:pb-24"
                />
            </Specimen>
        </ol>
    );
}
