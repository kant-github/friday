import { homedir } from "node:os";

export interface ToolSummary {
    verb: string;
    detail: string;
}

export default class Format {
    static short_cwd(max: number): string {
        const home = homedir();
        const cwd = process.cwd();
        const path = cwd.startsWith(home) ? "~" + cwd.slice(home.length) : cwd;
        return path.length > max
            ? "…" + path.slice(path.length - max + 1)
            : path;
    }

    static duration(ms: number | null): string {
        if (ms === null) {
            return "";
        }
        if (ms < 1000) {
            return `${ms}ms`;
        }
        if (ms < 60_000) {
            return `${(ms / 1000).toFixed(1)}s`;
        }
        const minutes = Math.floor(ms / 60_000);
        const seconds = Math.floor((ms % 60_000) / 1000);
        return `${minutes}m ${seconds}s`;
    }

    static elapsed(ms: number): string {
        const total = Math.floor(ms / 1000);
        if (total < 60) {
            return `${total}s`;
        }
        return `${Math.floor(total / 60)}m ${total % 60}s`;
    }

    static one_line(text: string): string {
        return text.replace(/\s+/g, " ").trim();
    }

    static tool(tool_name: string, input: unknown): ToolSummary {
        const fields =
            typeof input === "object" && input !== null
                ? (input as Record<string, unknown>)
                : {};
        if (tool_name === "read_file") {
            const path = String(fields.path ?? "");
            const start = fields.start_line;
            const stop = fields.stop_line;
            const range =
                typeof start === "number" || typeof stop === "number"
                    ? `  lines ${start ?? 1}–${stop ?? "end"}`
                    : "";
            return { verb: "read", detail: path + range };
        }
        if (tool_name === "exec_command") {
            return {
                verb: "run",
                detail: Format.one_line(String(fields.cmd ?? "")),
            };
        }
        const detail = Object.entries(fields)
            .map(([key, value]) => `${key}=${Format.value(value)}`)
            .join("  ");
        return { verb: tool_name, detail };
    }

    static value(value: unknown): string {
        if (typeof value === "string") {
            return Format.one_line(value);
        }
        return JSON.stringify(value) ?? "";
    }
}
