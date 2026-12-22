export const color = {
    bg: "#1f2430",
    surface: "#262d3d",
    line: "#3a4359",
    text: "#cbccc6",
    muted: "#8a93a6",
    faint: "#5c6773",
    brand: "#73d0ff",
    agent: "#d4bfff",
    attention: "#ffa759",
    code: "#ffcc66",
    success: "#bae67e",
    danger: "#f28779",
} as const;

function fade(hex: string, amount: number): string {
    const base = color.bg;
    const mix = [1, 3, 5].map((at) => {
        const from = parseInt(base.slice(at, at + 2), 16);
        const to = parseInt(hex.slice(at, at + 2), 16);
        return Math.round(from + (to - from) * amount)
            .toString(16)
            .padStart(2, "0");
    });
    return "#" + mix.join("");
}

export const tint = {
    neutral: fade(color.muted, 0.12),
    brand: fade(color.brand, 0.13),
    attention: fade(color.attention, 0.14),
    danger: fade(color.danger, 0.14),
} as const;

export const space = {
    page: 2,
    section: 1,
    inset: 2,
} as const;

export const glyph = {
    mark: "◆",
    prompt: "›",
    done: "✓",
    failed: "✗",
    dot: "·",
    ready: "●",
    rule: "─",
    up: "↑",
    down: "↓",
    spinner: ["⠋", "⠙", "⠹", "⠸", "⠼", "⠴", "⠦", "⠧", "⠇", "⠏"],
} as const;
