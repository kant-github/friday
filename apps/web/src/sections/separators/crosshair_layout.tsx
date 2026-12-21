import { page_samples } from "./sample_content";
import { SampleSection } from "./sample_section";

export function CrosshairLayout() {
    return (
        <div className="overflow-x-clip border-y border-line bg-page pb-24 sm:pb-36">
            {page_samples.map((section) => (
                <SampleSection key={section.id} section={section} />
            ))}
        </div>
    );
}
