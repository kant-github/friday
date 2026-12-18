import { lerp, type Point } from "@/components/sketch/sketch_geometry";
import { steps } from "../voyage_space";

export type SailCorners = {
    head_left: Point;
    head_right: Point;
    foot_left: Point;
    foot_right: Point;
};

export class SailPatch {
    private readonly corners: SailCorners;
    private readonly belly: number;
    private readonly bow: number;
    private readonly drop: number;
    private readonly width: number;

    constructor(corners: SailCorners, belly = 0.1, bow = 0.06) {
        this.corners = corners;
        this.belly = belly;
        this.bow = bow;
        this.drop =
            (corners.foot_left[1] -
                corners.head_left[1] +
                corners.foot_right[1] -
                corners.head_right[1]) /
            2;
        this.width = Math.abs(corners.foot_right[0] - corners.foot_left[0]);
    }

    point(across: number, down: number): Point {
        const { head_left, head_right, foot_left, foot_right } = this.corners;
        const top = lerp(head_left, head_right, across);
        const base = lerp(foot_left, foot_right, across);
        const lift = this.belly * Math.sin(Math.PI * across) * this.drop;
        const [x, y] = lerp(top, [base[0], base[1] - lift], down);
        const swell =
            this.bow * this.width * Math.sin(Math.PI * down) * (2 * across - 1);
        return [x + swell, y];
    }

    outline(): Point[] {
        return this.region(0, 1, 0, 1);
    }

    seam(across: number, from = 0, to = 1): Point[] {
        return steps(8).map((share) =>
            this.point(across, from + (to - from) * share),
        );
    }

    row(down: number, from = 0, to = 1): Point[] {
        return steps(12).map((share) =>
            this.point(from + (to - from) * share, down),
        );
    }

    region(left: number, right: number, top: number, bottom: number): Point[] {
        const across = (share: number) => left + (right - left) * share;
        const down = (share: number) => top + (bottom - top) * share;
        return [
            ...steps(4).map((share) => this.point(across(share), top)),
            ...steps(8)
                .slice(1)
                .map((share) => this.point(right, down(share))),
            ...steps(12)
                .slice(1)
                .map((share) => this.point(across(1 - share), bottom)),
            ...steps(8)
                .slice(1, -1)
                .map((share) => this.point(left, down(1 - share))),
        ];
    }
}
