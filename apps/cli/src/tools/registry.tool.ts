import { tool } from "ai";
import type { ToolSet } from "ai";
import type { Tool } from "../types/tools.type";

export default class ToolRegistry {
    private readonly tools: Map<string, Tool> = new Map();

    constructor(tools: Tool[]) {
        for (const item of tools) {
            this.register(item);
        }
    }

    private register(item: Tool): void {
        if (this.tools.has(item.name)) {
            throw new Error(`Tool registered twice: ${item.name}`);
        }
        this.tools.set(item.name, item);
    }

    public get specs(): ToolSet {
        const specs: ToolSet = {};
        for (const item of this.tools.values()) {
            specs[item.name] = tool({
                description: item.description,
                inputSchema: item.input_schema,
            });
        }
        return specs;
    }

    public async run(tool_name: string, raw_input: unknown): Promise<string> {
        const item = this.tools.get(tool_name);
        if (!item) {
            return `unsupported call: ${tool_name}`;
        }
        try {
            return await item.run(raw_input);
        } catch (error) {
            const message =
                error instanceof Error ? error.message : String(error);
            return `Tool ${tool_name} failed: ${message}`;
        }
    }
    public does_requires_approval(tool_name: string): boolean {
        const tool = this.tools.get(tool_name);
        return tool?.requires_approval ?? false;
    }
}
