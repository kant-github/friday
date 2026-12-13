import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

const type_scale = [
    "display",
    "title",
    "lead",
    "large",
    "body",
    "small",
    "micro",
];

const tw_merge = extendTailwindMerge<"text-trim" | "type-scale">({
    extend: {
        classGroups: {
            "text-trim": ["text-trim"],
            "type-scale": [{ type: type_scale }],
        },
    },
});

export function cn(...inputs: ClassValue[]) {
    return tw_merge(clsx(inputs));
}
