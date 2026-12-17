type Quadrant = readonly [number, number];

const quadrants: Quadrant[] = [
    [1, 1],
    [-1, 1],
    [1, -1],
    [-1, -1],
];

const samples_per_cell = 10;
const tau = Math.PI * 2;

export class WarpGrid {
    private readonly center_x: number;
    private readonly center_y: number;
    private readonly reach_x: number;
    private readonly reach_y: number;

    constructor(
        private readonly width: number,
        private readonly height: number,
        private readonly cell: number,
        horizon: number,
    ) {
        this.center_x = width / 2;
        this.center_y = height * horizon;
        this.reach_x = Math.ceil(this.center_x / cell) + 1;
        this.reach_y =
            Math.ceil(Math.max(this.center_y, height - this.center_y) / cell) +
            1;
    }

    lines() {
        const lines: string[] = [];
        for (let offset = -this.reach_y; offset <= this.reach_x; offset += 1) {
            const points = this.stair(offset);
            if (points.length < 2) {
                continue;
            }
            for (const quadrant of quadrants) {
                lines.push(this.path(points, quadrant));
            }
        }
        return lines;
    }

    axes() {
        return [
            `M${this.center_x} 0V${this.height}`,
            `M0 ${this.round(this.center_y)}H${this.width}`,
        ];
    }

    private stair(offset: number) {
        const points: Quadrant[] = [];
        const start = Math.max(offset, 0);
        const turn = offset >= 0 ? -1 : 1;
        const total = (this.reach_x + this.reach_y) * samples_per_cell;
        for (let index = 0; index <= total; index += 1) {
            const step = start + index / samples_per_cell;
            const wave = (turn * Math.sin(tau * step)) / tau;
            const across = step + wave;
            const up = step - offset - wave;
            if (across > this.reach_x || up > this.reach_y) {
                break;
            }
            points.push([across * this.cell, up * this.cell]);
        }
        return points;
    }

    private path(points: Quadrant[], [flip_x, flip_y]: Quadrant) {
        return points
            .map(([across, up], index) => {
                const x = this.round(this.center_x + flip_x * across);
                const y = this.round(this.center_y + flip_y * up);
                return `${index === 0 ? "M" : "L"}${x} ${y}`;
            })
            .join("");
    }

    private round(value: number) {
        return Math.round(value * 100) / 100;
    }
}
