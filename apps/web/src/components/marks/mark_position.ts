export type MarkPosition = "left" | "right" | "middle" | "center";

const text_edge = "var(--gutter) + var(--inset) + var(--mark-dot) / 2";

export const text_edge_padding = "px-[calc(var(--gutter)+var(--inset))]";

export function column_x(column: number) {
    return `calc(var(--gutter) / 2 + ${column - 1} * (100% - var(--gutter)) / 12)`;
}

export function column_text_x(column: number, on_edge = false) {
    const edge = `var(--gutter) + ${column - 1} * (100% - var(--gutter)) / 12 + var(--inset)`;
    return on_edge ? `calc(${edge})` : `calc(${edge} + var(--mark-dot) / 2)`;
}

const positions: Record<MarkPosition, string> = {
    left: `calc(${text_edge})`,
    right: "calc(100% - var(--rail-pitch))",
    middle: column_text_x(7),
    center: "50%",
};

export function mark_x(position: MarkPosition) {
    return positions[position];
}
