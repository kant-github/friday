export type TerminalLine =
    | { kind: "prompt"; text: string }
    | { kind: "tool"; name: string; target: string; result?: string }
    | { kind: "output"; text: string }
    | { kind: "answer"; text: string };

const beat_delay: Record<TerminalLine["kind"], number> = {
    prompt: 700,
    tool: 750,
    output: 420,
    answer: 900,
};

export function line_beats(lines: readonly TerminalLine[]) {
    return lines.map((line) => ({
        delay: beat_delay[line.kind],
        typed_length: line.kind === "prompt" ? line.text.length : 0,
    }));
}
