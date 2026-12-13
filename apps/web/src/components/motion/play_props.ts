export type RevealTrigger = "view" | "mount";

export function play_props(trigger: RevealTrigger, amount = 0.3) {
    if (trigger === "mount") {
        return { initial: "hidden", animate: "shown" } as const;
    }
    return {
        initial: "hidden",
        whileInView: "shown",
        viewport: { once: true, amount },
    } as const;
}
