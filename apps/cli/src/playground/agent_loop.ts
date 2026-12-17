import EnvConfig from "../cfg/env.config";
import ModelClient from "../model/model";
import History from "../cfg/history/history";
import Agent from "../core/agent";
import ToolRegistry from "../tools/registry.tool";
import ReadFileTool from "../tools/read_file.tool";
import ExecCommandTool from "../tools/exec_command.tool";
import type { Event } from "../core/events";

const env = new EnvConfig();
const registry = new ToolRegistry([new ReadFileTool(), new ExecCommandTool()]);
const agent = new Agent(new ModelClient(env.env), new History(), registry);

class EventPrinter {
    print(event: Event): void {
        const msg = event.msg;
        switch (msg.type) {
            case "agent_message_content_delta":
                process.stdout.write(msg.delta);
                break;
            case "tool_call_begin":
                console.log(
                    `\n[tool] ${msg.tool_name} ${JSON.stringify(msg.input)}`,
                );
                break;
            case "tool_call_end":
                console.log(`[done] ${msg.tool_name} in ${msg.duration_ms}ms`);
                break;
            case "error":
                console.error(`\n[error] ${msg.message}`);
                break;
            case "turn_complete":
                process.stdout.write("\n");
                break;
        }
    }
}

const printer = new EventPrinter();
const events = agent.run_turn(
    "hi"
);

for await (const event of events) {
    printer.print(event);
}
