export type ReviewDecision = "approved" | "denied" | "abort";

export interface Op {
    call_id: string;
    turn_id: string;
    type: "exec_approval";
    decision: ReviewDecision;
}
