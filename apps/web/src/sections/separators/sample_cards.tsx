import { MarkLabel } from "@/components/marks/mark_label";
import { Text } from "@/components/ui/text";
import { cn } from "@/lib/utils";
import type { SampleCard } from "./sample_content";

type SampleCardsProps = {
    cards: SampleCard[];
    className?: string;
};

export function SampleCards({ cards, className }: SampleCardsProps) {
    return (
        <ul className={cn("page-grid gap-y-(--gutter)", className)}>
            {cards.map((card, index) => (
                <li
                    key={card.id}
                    className={cn(
                        "card-surface col-span-full flex-col gap-4 rounded-card p-5 sm:col-span-4 sm:flex sm:p-6",
                        index === 0 ? "flex" : "hidden",
                    )}
                >
                    <MarkLabel>{card.eyebrow}</MarkLabel>
                    <Text as="h4" size="large" className="pt-6 sm:pt-10">
                        {card.title}
                    </Text>
                    <Text size="small" tone="muted" wrap="pretty">
                        {card.body}
                    </Text>
                </li>
            ))}
        </ul>
    );
}
