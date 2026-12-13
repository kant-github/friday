import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/text";
import type { CodeToken } from "./code_visual";
import type { ShimmerThemeName } from "./shimmer/shimmer_themes";
import { ToolTag, type ToolTagData } from "./tool_tag";

export type UseCase = {
    id: string;
    title: string;
    body: string;
    tool: ToolTagData;
    metric: string;
    href: string;
    theme?: ShimmerThemeName;
    scene?: "browser";
    command?: CodeToken[];
};

type UseCaseCardProps = {
    use_case: UseCase;
    learn_more_label: string;
    coming_label: string;
    background?: ReactNode;
    visual?: ReactNode;
};

export function UseCaseCard({
    use_case,
    learn_more_label,
    coming_label,
    background,
    visual,
}: UseCaseCardProps) {
    return (
        <li className="flex min-w-0 flex-col overflow-hidden rounded-[0.75rem] bg-stone pb-[calc(var(--inset)+0.5rem)] ring-[0.5px] ring-black/[0.125] sm:rounded-card">
            <div className="@container relative isolate grid aspect-[1.1/1] w-full grid-cols-[minmax(0,1fr)] grid-rows-[minmax(0,1fr)] overflow-hidden p-(--inset)">
                {background}
                {visual}
            </div>
            <div className="flex flex-col gap-4 px-(--inset) pt-(--inset)">
                <Text as="h3" size="body" strong>
                    {use_case.title}
                </Text>
                <Text size="small" tone="muted" wrap="pretty">
                    {use_case.body}
                </Text>
            </div>
            <div className="mt-auto px-(--inset) pt-6">
                <div className="border-t-[0.5px] border-divider pt-(--inset)">
                    <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-x-4 gap-y-2.5">
                        <ToolTag
                            tool={use_case.tool}
                            coming_label={coming_label}
                            className="col-start-1 row-start-1"
                        />
                        <Text
                            size="small"
                            tone="muted"
                            wrap="pretty"
                            className="col-start-1 row-start-2"
                        >
                            {use_case.metric}
                        </Text>
                        <Button
                            size="sm"
                            href={use_case.href}
                            className="col-start-2 row-span-2 row-start-1 justify-self-end"
                        >
                            {learn_more_label}
                        </Button>
                    </div>
                </div>
            </div>
        </li>
    );
}
