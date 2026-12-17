import { useState } from "react";
import type Agent from "../core/agent";
import type { EventMsg } from "../core/events";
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
            default:
                return cells;
        }
    }
}

export function useAgent(agent: Agent) {
    const [cells, setCells] = useState<Cell[]>([]);
    const [running, setRunning] = useState(false);

    async function submit(text: string): Promise<void> {
        if (running) {
            return;
        }
        setRunning(true);
        setCells((old) => [...old, { type: "user", text }]);
        try {
            for await (const event of agent.run_turn(text)) {
                setCells((old) => CellReducer.apply(old, event.msg));
            }
        } catch (error) {
            const message =
                error instanceof Error ? error.message : String(error);
            setCells((old) => [...old, { type: "error", text: message }]);
        } finally {
            setRunning(false);
        }
    }

    return { cells, running, submit };
}
