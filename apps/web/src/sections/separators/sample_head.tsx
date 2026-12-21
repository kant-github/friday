import { Rule } from "@/components/marks/rule";
import { Text } from "@/components/ui/text";
import type { SampleSection } from "./sample_content";

type SampleHeadProps = {
    section: SampleSection;
};

function SampleTitle({ section }: SampleHeadProps) {
    return (
        <Text as="h3" size="title" wrap="balance">
            {section.title}{" "}
            <span className="block text-faded">{section.faded}</span>
        </Text>
    );
}

function SampleQuestions({ questions }: { questions: string[] }) {
    return (
        <ul>
            {questions.map((question) => (
                <li key={question}>
                    <div className="flex items-center justify-between gap-6 py-5">
                        <Text size="large">{question}</Text>
                        <span aria-hidden="true" className="text-faded">
                            +
                        </span>
                    </div>
                    <Rule />
                </li>
            ))}
        </ul>
    );
}

export function SampleHead({ section }: SampleHeadProps) {
    if (section.align === "right") {
        return (
            <div className="flex flex-col items-end px-[calc(var(--gutter)+var(--inset))] text-right lg:mr-(--rail-pitch) lg:pr-12">
                <div className="max-w-[48rem]">
                    <SampleTitle section={section} />
                </div>
            </div>
        );
    }
    return (
        <div className="page-grid items-start gap-y-8">
            <div className="col-span-full px-(--inset) lg:col-span-5">
                <div className="max-w-[28rem]">
                    <SampleTitle section={section} />
                </div>
                {section.button && (
                    <span className="mt-8 inline-flex h-10 items-center rounded-full bg-ink px-5 text-(--mark-surface) type-small">
                        {section.button}
                    </span>
                )}
            </div>
            <div className="col-span-full px-(--inset) lg:col-span-6 lg:col-start-7">
                {section.body && (
                    <Text
                        size="body"
                        tone="muted"
                        wrap="pretty"
                        className="max-w-xl"
                    >
                        {section.body}
                    </Text>
                )}
                {section.questions && (
                    <SampleQuestions questions={section.questions} />
                )}
            </div>
        </div>
    );
}
