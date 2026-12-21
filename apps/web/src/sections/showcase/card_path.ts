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

    y(scrolled: number): string {
        const raw = (scrolled - this.start) / span;
        const local = Math.min(exit_at, Math.max(0, raw));
        return `${(enter_from - travel * local) * 100}vh`;
    }
}
