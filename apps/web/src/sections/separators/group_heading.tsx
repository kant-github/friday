import { text_edge_padding } from "@/components/marks/mark_position";
import { SectionTitle } from "@/components/ui/section_heading";
import { cn } from "@/lib/utils";

type GroupHeadingProps = {
    title: string;
    faded: string;
    as?: "h1" | "h2";
};

export function GroupHeading({ title, faded, as = "h2" }: GroupHeadingProps) {
    return (
        <div
            className={cn(
                "page-container pt-28 sm:pt-36",
                as === "h2" && "pb-0",
                text_edge_padding,
            )}
        >
            <SectionTitle
                as={as}
                title={title}
                faded={faded}
                trigger={as === "h1" ? "mount" : "view"}
                className="max-w-[36rem]"
            />
        </div>
    );
}
