import { streamText, tool, type ModelMessage } from "ai";
import EnvConfig from "../cfg/env.config";
import ModelClient from "../model/model";
import ReadFileTool from "../tools/read_file.tool";
import ExecCommandTool from "../tools/exec_command.tool";

const env = new EnvConfig();
const client = new ModelClient(env.env);
const read_file = new ReadFileTool();
const exec_command = new ExecCommandTool();

const tools = {
    [read_file.name]: tool({
        description: read_file.description,
        inputSchema: read_file.input_schema,
    }),
    [exec_command.name]: tool({
        description: exec_command.description,
        inputSchema: exec_command.input_schema,
    }),
};

const messages: ModelMessage[] = [
    {
        role: "user",
        content:
            "Run ls in the current folder and tell me what files are there and how package.json looks like in line 5.",
    },
];

const first = streamText({
    model: client.model,
    messages,
    tools,
    providerOptions: client.provider_options,
    onError: (err) => {
        console.error("error while streaming the text : ", err);
    },
});

const tool_calls = await first.toolCalls;
console.log("model asked for tool calls : ", tool_calls);
messages.push(...(await first.responseMessages));

for await (const call of tool_calls) {
    const output =
        call.toolName === exec_command.name
            ? await exec_command.run(call.input)
            : await read_file.run(call.input);
    messages.push({
        role: "tool",
        content: [
            {
                type: "tool-result",
                toolCallId: call.toolCallId,
                toolName: call.toolName,
                output: { type: "text", value: output },
            },
        ],
    });
}

const second = streamText({
    model: client.model,
    messages,
    tools,
    providerOptions: client.provider_options,
    onError({ error }) {
        console.error(error);
    },
});

for await (const piece of second.textStream) {
    process.stdout.write(piece);
}
