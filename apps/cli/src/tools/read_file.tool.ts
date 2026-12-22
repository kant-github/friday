import { z } from "zod";
import type { Tool } from "../types/tools.type";

export default class ReadFileTool implements Tool {
    static readonly MAX_CHARACTER: number = 20_000;
    readonly name: string = "read_file";
    readonly description: string = "Read a text file and return its contents.";
    readonly requires_approval: boolean = false;
    readonly input_schema = z.object({
        path: z
            .string()
            .describe("Path to the file, relative to the current folder"),
        start_line: z
            .number()
            .int()
            .nullish()
            .describe(
                "First line to return, inclusive and 1-based. Negative values count backward from the final line.",
            ),
        stop_line: z
            .number()
            .int()
            .nullish()
            .describe(
                "Last line to return, inclusive and 1-based. Negative values count backward from the final line.",
            ),
    });

    async run(raw_input: unknown) {
        const parsed = this.input_schema.safeParse(raw_input);
        if (!parsed.success) {
            return `Error: bad input: ${z.prettifyError(parsed.error)}`;
        }

        const { path, start_line, stop_line } = parsed.data;
        const file = Bun.file(parsed.data.path);
        const file_exists = await file.exists();
        if (!file_exists) {
            return `Error: file not found: ${path}`;
        }
        const file_text = await file.text();
        const lines = file_text.split("\n");
        const total_lines = lines.length;
        const start = Math.max(
            1,
            this.resolve_line(start_line, total_lines, 1),
        );
        const stop = Math.min(
            total_lines,
            this.resolve_line(stop_line, total_lines, total_lines),
        );

        if (start > stop) {
            return `Error: empty range: start_line ${start} is after stop_line ${stop}. The file has ${total_lines} lines.`;
        }
        const text = lines.slice(start - 1, stop).join("\n");
        if (text.length > ReadFileTool.MAX_CHARACTER) {
            return (
                text.slice(0, ReadFileTool.MAX_CHARACTER) +
                "\n[file cut: too long]"
            );
        }
        return text;
    }

    private resolve_line(
        value: number | null | undefined,
        total: number,
        fallback: number,
    ): number {
        if (value == null) return fallback;
        return value < 0 ? total + value + 1 : value;
    }
}
