export const section_viewport = {
    once: true,
    margin: "0px 0px -12% 0px",
    amount: 0.2,
} as const;

export const section_timing = {
    title_stagger: 0.045,
    beat: 0.15,
    item_stagger: 0.06,
    card_stagger: 0.09,
    inner_stagger: 0.06,
} as const;

export function title_span(title: string, faded: string) {
    const words = title.split(" ").length + faded.split(" ").length;
    return words * section_timing.title_stagger;
}
