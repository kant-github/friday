import {
    AvailabilityChip,
    type Availability,
} from "@/components/ui/availability_chip";
import { Text } from "@/components/ui/text";

export type TextFeature = {
    id: string;
    eyebrow: string;
    availability: Availability;
    title: string;
    body: string;
    tags: string[];
};

type TextCardProps = {
    feature: TextFeature;
    coming_label: string;
};

export function TextCard({ feature, coming_label }: TextCardProps) {
    return (
        <li className="flex min-w-0 flex-col justify-between gap-12 rounded-[0.75rem] bg-stone p-6 ring-[0.5px] ring-black/[0.125] sm:rounded-card sm:p-8">
            <div className="flex flex-col gap-5">
                <div className="flex h-5 items-center gap-2.5">
                    <span className="font-mono type-micro text-muted [font-variant-ligatures:none]">
                        {feature.eyebrow}
                    </span>
                    <AvailabilityChip
                        availability={feature.availability}
                        label={coming_label}
                    />
                </div>
                <Text
                    as="h3"
                    size="lead"
                    strong
                    wrap="balance"
                >
                    {feature.title}
                </Text>
                <Text
                    size="small"
                    tone="muted"
                    wrap="pretty"
                    className="max-w-[34ch]"
                >
                    {feature.body}
                </Text>
            </div>
            <ul className="flex flex-wrap gap-1.5">
                {feature.tags.map((tag) => (
                    <li
                        key={tag}
                        className="rounded-full bg-black/[0.04] px-2.5 py-1 type-micro text-ink/70"
                    >
                        {tag}
                    </li>
                ))}
            </ul>
        </li>
    );
}
