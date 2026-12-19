import { section_viewport } from "@/lib/section_motion";

export type RevealTrigger = "view" | "mount" | "inherit";

export function play_props(
    trigger: RevealTrigger,
    amount: number = section_viewport.amount,
) {
    if (trigger === "inherit") {
        return {} as const;
    }
    if (trigger === "mount") {
        return { initial: "hidden", animate: "shown" } as const;
    }
    return {
        initial: "hidden",
        whileInView: "shown",
        viewport: { ...section_viewport, amount },
    } as const;
}
