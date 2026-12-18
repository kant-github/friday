import type { ReviewDecision } from "./op";

export default class ApprovalGate {
    private readonly pending = new Map<
        string,
        (decision: ReviewDecision) => void
    >();

    public wait(call_id: string): Promise<ReviewDecision> {
        return new Promise((resolve) => {
            this.pending.set(call_id, resolve);
        });
    }

    public resolve(call_id: string, decision: ReviewDecision): void {
        const answer = this.pending.get(call_id);
        if (!answer) {
            return;
        }
        this.pending.delete(call_id);
        answer(decision);
    }
}
