import { MarkLabel } from "@/components/marks/mark_label";
import { Crosshair } from "@/components/separators/crosshair";
import { Text } from "@/components/ui/text";

type Part = {
    id: string;
    name: string;
    body: string;
};

const parts: Part[] = [
    {
        id: "rule",
        name: "Rule",
        body: "The line across. It runs from one side of the window to the other. It is the border between two sections.",
    },
    {
        id: "rail",
        name: "Rail",
        body: "The line down. It is short above the dot and longer below, so it points into the new section.",
    },
    {
        id: "dot",
        name: "Dot",
        body: "Sits exactly on the crossing. Both lines stop a little before it. One black dot per section.",
    },
    {
        id: "label",
        name: "Label",
        body: "The section name. It sits on the rule, on the inner side of the dot.",
    },
];

export function AnatomyShowcase() {
    return (
        <div className="overflow-x-clip border-y border-line bg-page">
            <Crosshair rail="right" label="Use cases" />
            <ol className="page-container page-grid gap-y-10 pt-4 pb-20 sm:pb-24">
                {parts.map((part, position) => (
                    <li
                        key={part.id}
                        className="col-span-full flex flex-col gap-4 px-(--inset) sm:col-span-6 lg:col-span-3"
                    >
                        <MarkLabel index={`0${position + 1}`}>
                            {part.name}
                        </MarkLabel>
                        <Text size="small" tone="muted" wrap="pretty">
                            {part.body}
                        </Text>
                    </li>
                ))}
            </ol>
        </div>
    );
}
