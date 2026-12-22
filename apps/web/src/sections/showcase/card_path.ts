import type { CSSProperties } from "react";

const first_start = -0.254;
const start_step = 0.576;
const span = 0.96;
const enter_from = 1.1;
const travel = 1.4;
const exit_at = 2;

export class CardPath {
    private readonly start: number;

    constructor(index: number) {
        this.start = first_start + start_step * index;
    }

    style(): CSSProperties {
        return {
            "--card-start": this.start,
            "--card-span": span,
            "--card-enter": enter_from,
            "--card-travel": travel,
            "--card-exit": exit_at,
        } as CSSProperties;
    }
}
