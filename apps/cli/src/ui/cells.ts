export type Cell =
    | { type: "user"; text: string }
    | { type: "agent"; text: string }
    | {
          type: "tool";
          call_id: string;
          tool_name: string;
          input: unknown;
          status: "running" | "done";
          duration_ms: number | null;
      }
    | { type: "error"; text: string }
    | { type: "notice"; text: string };
