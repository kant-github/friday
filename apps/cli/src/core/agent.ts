import { streamText } from "ai";
import ModelClient from "../model/model";
import History from "../cfg/history/history";
import type ToolRegistry from "../tools/registry.tool";
import type { Event, EventMsg } from "./events";
import ApprovalGate from "./approval_gate";
import type { Op } from "./op";

type ToolCallOutcome = "done" | "aborted";

export default class Agent {
    static readonly MAX_ROUNDS = 20;

    private readonly client: ModelClient;
    private readonly history: History;
    private readonly tool_registry: ToolRegistry;
    private readonly approval_gate: ApprovalGate = new ApprovalGate();

    constructor(
        client: ModelClient,
        history: History,
        tool_registry: ToolRegistry,
    ) {
        this.client = client;
        this.history = history;
        this.tool_registry = tool_registry;
    }

    public async *run_turn(user_text: string): AsyncGenerator<Event> {
        const turn_id = crypto.randomUUID();
        const event = (msg: EventMsg): Event => ({ msg, id: turn_id });
        yield event({ type: "turn_started", turn_id });

        this.history.add_user_message(user_text);

        for (let i = 0; i < Agent.MAX_ROUNDS; i++) {
            const result = streamText({
                model: this.client.model,
                messages: this.history.all,
                tools: this.tool_registry.specs,
                providerOptions: this.client.provider_options,
                onError() {},
            });
            let message: string = "";
            for await (const part of result.fullStream) {
                if (part.type === "text-delta") {
                    message += part.text;
                    yield event({
                        type: "agent_message_content_delta",
                        turn_id,
                        delta: part.text,
                    });
                } else if (part.type === "error") {
                    const error =
                        part.error instanceof Error
                            ? part.error.message
                            : String(part.error);
                    yield event({
                        type: "error",
                        message: error,
                    });
                    yield event({
                        type: "turn_complete",
                        turn_id,
                        last_agent_message: null,
                    });
                    return;
                }
            }
            if (message) {
                yield event({
                    type: "agent_message",
                    message,
                });
            }
            this.history.add_many_messages(await result.responseMessages);
            const tool_calls = await result.toolCalls;
            if (tool_calls.length === 0) {
                yield event({
                    type: "turn_complete",
                    turn_id,
                    last_agent_message: message || null,
                });
                return;
            }
            let aborted: boolean = false;
            for (const tool of tool_calls) {
                if (aborted) {
                    this.add_tool_result(
                        tool.toolCallId,
                        tool.toolName,
                        "The user aborted this turn, Do not run it.",
                    );
                }
                const decision = yield* this.handle_tool_call(
                    turn_id,
                    tool.toolCallId,
                    tool.toolName,
                    tool.input,
                );
                if (decision === "aborted") {
                    aborted = true;
                }
            }
            if (aborted) {
                yield event({ turn_id, type: "turn_aborted" });
            }
        }
        yield event({
            type: "error",
            message: `Stopped after ${Agent.MAX_ROUNDS} rounds.`,
        });
        yield event({
            type: "turn_complete",
            turn_id,
            last_agent_message: null,
        });
    }

    private async *handle_tool_call(
        turn_id: string,
        call_id: string,
        tool_name: string,
        input: unknown,
    ): AsyncGenerator<Event, ToolCallOutcome> {
        if (this.tool_registry.does_requires_approval(tool_name)) {
            yield {
                id: turn_id,
                msg: {
                    type: "exec_approval_request",
                    turn_id,
                    call_id,
                    command: JSON.stringify(input),
                },
            };
            const decision = await this.approval_gate.wait(call_id);
            if (decision === "denied") {
                this.add_tool_result(
                    call_id,
                    tool_name,
                    "The user denied this command. Do not run it. Try another way, or ask the user.",
                );
                return "done";
            } else if (decision === "abort") {
                this.add_tool_result(
                    call_id,
                    tool_name,
                    "The user aborted this turn. Do not run it.",
                );
                return "aborted";
            }
        }

        yield {
            id: turn_id,
            msg: { type: "tool_call_begin", call_id, tool_name, input },
        };
        const started_at = performance.now();
        const output = await this.tool_registry.run(tool_name, input);
        yield {
            id: turn_id,
            msg: {
                type: "tool_call_end",
                call_id,
                tool_name,
                output,
                duration_ms: Math.round(performance.now() - started_at),
            },
        };
        this.add_tool_result(call_id, tool_name, output);
        return "done";
    }

    private add_tool_result(
        call_id: string,
        tool_name: string,
        output: string,
    ): void {
        void this.history.add_many_messages([
            {
                role: "tool",
                content: [
                    {
                        type: "tool-result",
                        toolCallId: call_id,
                        toolName: tool_name,
                        output: {
                            type: "text",
                            value: output,
                        },
                    },
                ],
            },
        ]);
    }

    // the terminal will call this and I do not have to worry about this
    public submit(op: Op): void {
        switch (op.type) {
            case "exec_approval":
                this.approval_gate.resolve(op.call_id, op.decision);
                break;
        }
    }
}
