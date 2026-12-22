import { useState } from "react";
import type Agent from "../core/agent";
import type { EventMsg } from "../core/events";
import type { ReviewDecision } from "../core/op";
import type { Cell } from "./cells";

export class CellReducer {
    static apply(cells: Cell[], msg: EventMsg): Cell[] {
        switch (msg.type) {
            case "agent_message_content_delta": {
                const last = cells.at(-1);
                if (last?.type === "agent") {
                    return [
                        ...cells.slice(0, -1),
                        { ...last, text: last.text + msg.delta },
                    ];
                }
                return [...cells, { type: "agent", text: msg.delta }];
            }
            case "tool_call_begin":
                return [
                    ...cells,
                    {
                        type: "tool",
                        call_id: msg.call_id,
                        tool_name: msg.tool_name,
                        input: msg.input,
                        status: "running",
                        duration_ms: null,
                    },
                ];
            case "tool_call_end":
                return cells.map((cell) =>
                    cell.type === "tool" && cell.call_id === msg.call_id
                        ? {
                              ...cell,
                              status: "done",
                              duration_ms: msg.duration_ms,
                          }
                        : cell,
                );
            case "error":
                return [...cells, { type: "error", text: msg.message }];
            case "turn_aborted":
                return [
                    ...cells,
                    {
                        type: "notice",
                        text: "Stopped. Waiting for your next message.",
                    },
                ];
            default:
                return cells;
        }
    }
}

export interface PendingApproval {
    turn_id: string;
    call_id: string;
    command: string;
}

export function useAgent(agent: Agent) {
    const [cells, setCells] = useState<Cell[]>([]);
    const [running, setRunning] = useState(false);
    const [pending_approval, setPendingApproval] =
        useState<PendingApproval | null>(null);

    async function submit(text: string): Promise<void> {
        if (running) {
            return;
        }
        setRunning(true);
        setCells((old) => [...old, { type: "user", text }]);
        try {
            for await (const event of agent.run_turn(text)) {
                if (event.msg.type === "exec_approval_request") {
                    setPendingApproval({
                        turn_id: event.msg.turn_id,
                        call_id: event.msg.call_id,
                        command: event.msg.command,
                    });
                }
                setCells((old) => CellReducer.apply(old, event.msg));
            }
        } catch (error) {
            const message =
                error instanceof Error ? error.message : String(error);
            setCells((old) => [...old, { type: "error", text: message }]);
        } finally {
            setPendingApproval(null);
            setRunning(false);
        }
    }

    function answer(decision: ReviewDecision): void {
        if (!pending_approval) {
            return;
        }
        if (decision === "denied") {
            setCells((old) => [
                ...old,
                {
                    type: "notice",
                    text: `You denied: ${pending_approval.command}`,
                },
            ]);
        }
        setPendingApproval(null);
        agent.submit({
            type: "exec_approval",
            call_id: pending_approval.call_id,
            turn_id: pending_approval.turn_id,
            decision,
        });
    }

    return { cells, running, pending_approval, submit, answer };
}
