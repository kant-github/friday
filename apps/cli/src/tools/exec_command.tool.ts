import { z } from "zod";
import type { Tool } from "../types/tools.type";
import { approx_tokens, truncate_middle } from "../utils/truncate";

export default class ExecCommandTool implements Tool {
    static readonly TIMEOUT_MS: number = 10_000;
    static readonly DEFAULT_MAX_OUTPUT_TOKENS: number = 10_000;

    readonly name: string = "exec_command";
    readonly description = "Runs a command and returns its output.";
    readonly input_schema = z.object({
        cmd: z.string().describe("Shell command to execute."),
        workdir: z
            .string()
            .nullish()
            .describe(
                "Working directory for the command. Defaults to the current folder.",
            ),
        max_output_tokens: z
            .number()
            .int()
            .positive()
            .nullish()
            .describe("Output token budget. Defaults to 10000 tokens."),
    });

    async run(raw_input: unknown) {
        const parsed_data = this.input_schema.safeParse(raw_input);
        if (!parsed_data.success) {
            return `Error: bad input: ${z.prettifyError(parsed_data.error)}`;
        }
        const { cmd, workdir, max_output_tokens } = parsed_data.data;
        const shell = process.env.SHELL ?? "/bin/bash";
        const started_at = performance.now();
        let proc;
        try {
            proc = Bun.spawn([shell, "-c", cmd], {
                cwd: workdir ?? process.cwd(),
                stdout: "pipe",
                stderr: "pipe",
                timeout: ExecCommandTool.TIMEOUT_MS,
            });
        } catch (err) {
            return `Error: could not start command: ${String(err)}`;
        }
        const [stdout, stderr, exit_code] = await Promise.all([
            new Response(proc.stdout).text(),
            new Response(proc.stderr).text(),
            proc.exited,
        ]);

        const wall_time = (performance.now() - started_at) / 1000;
        const output = stdout + stderr;
        const budget =
            max_output_tokens ?? ExecCommandTool.DEFAULT_MAX_OUTPUT_TOKENS;

        const header = [`Wall time: ${wall_time.toFixed(4)} seconds`];
        if (proc.signalCode) {
            header.push(
                `Process killed after ${ExecCommandTool.TIMEOUT_MS} ms (${proc.signalCode})`,
            );
        } else {
            header.push(`Process exited with code ${exit_code}`);
        }
        if (approx_tokens(output) > budget) {
            header.push(`Original token count: ${approx_tokens(output)}`);
        }
        header.push("Output:");

        return `${header.join("\n")}\n${truncate_middle(output, budget)}`;
    }
}

const exec = new ExecCommandTool();
console.log(
    await exec.run({ cmd: "tree", workdir: "./", max_output_tokens: 1700 }),
);
