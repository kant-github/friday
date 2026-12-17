export type EventMsg =
    | { type: "turn_started"; turn_id: string }
    | { type: "agent_message_content_delta"; turn_id: string; delta: string }
    | { type: "agent_message"; message: string }
    | {
          type: "tool_call_begin";
          call_id: string;
          tool_name: string;
          input: unknown;
      }
    | {
          type: "tool_call_end";
          call_id: string;
          tool_name: string;
          output: string;
          duration_ms: number;
      }
    | { type: "error"; message: string }
    | {
          type: "turn_complete";
          turn_id: string;
          last_agent_message: string | null;
      };

export interface Event {
    id: string;
    msg: EventMsg;
}
