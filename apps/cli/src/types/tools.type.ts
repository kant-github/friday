import type { z } from "zod";

export interface Tool {
    readonly name: string;
    readonly description: string;
    readonly input_schema: z.ZodType;
    readonly requires_approval: boolean;
    run(raw_input: unknown): Promise<string>;
}
