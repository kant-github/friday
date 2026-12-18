import type { Pencil } from "@/components/sketch/pencil";
import {
    band,
    ellipse,
    lerp,
    to_path,
    type Drawing,
    type Point,
} from "@/components/sketch/sketch_geometry";
import {
    deck_point,
    ship_point,
    yard_ends,
    type MastSpec,
    type YardSpec,
} from "../voyage_space";

const top_above_yard = 0.07;
const crosstrees_above_yard = 0.06;

export function fighting_top(mast: MastSpec): Point {
    return ship_point(mast.along, mast.yards[0]!.up + top_above_yard);
}

export function crosstrees(mast: MastSpec): Point {
    return ship_point(mast.along, mast.yards[1]!.up + crosstrees_above_yard);
}

export class Masts {
    private readonly pencil: Pencil;

    constructor(pencil: Pencil) {
        this.pencil = pencil;
    }

    draw_pole(mast: MastSpec): Drawing[] {
        const foot = deck_point(mast.along, 0.005);
        const head = ship_point(mast.along, mast.top);
        const pole = band(foot, head, 9, 3);
        const shaded = band(
            [foot[0] + 2.2, foot[1]],
            [head[0] + 0.8, head[1]],
            4.4,
            1.4,
        );
        const hoops = [0.12, 0.3, 0.48, 0.66, 0.84].map((share) => {
            const lower_end = fighting_top(mast);
            const [x, y] = lerp(foot, lower_end, share);
            return this.pencil.rule([x - 4.5, y], [x + 4.5, y], 0.1);
        });
        const truck = to_path(ellipse(head[0], head[1] - 2, 2, 1.6, 8), true);
        return [
            this.pencil.shape(pole, {
                outline: "ink",
                passes: 2,
                amplitude: 0.35,
                hatches: [
                    {
                        tone: "shade",
                        angle: 90,
                        spacing: 1.7,
                        gap: 0.05,
                        trim: 0,
                        region: shaded,
                    },
                ],
            }),
            this.pencil.lines("soft", ...hoops),
            this.pencil.lines("ink", truck),
            this.platform(fighting_top(mast), 14, 4.5),
            this.platform(crosstrees(mast), 8, 2.6),
        ];
    }

    draw_yards(mast: MastSpec): Drawing[] {
        return mast.yards.map((yard) => this.yard(mast, yard));
    }

    draw_spar(from: Point, to: Point, width: number): Drawing {
        return this.pencil.shape(band(from, to, width, width * 0.55), {
            outline: "ink",
            passes: 2,
            amplitude: 0.3,
            hatches: [
                { tone: "dark", angle: 80, spacing: 1.8, gap: 0, trim: 0 },
            ],
        });
    }

    private platform(
        centre: Point,
        half_width: number,
        depth: number,
    ): Drawing {
        const [x, y] = centre;
        const deck: Point[] = [
            [x - half_width, y - depth / 2],
            [x + half_width, y - depth / 2 - 1],
            [x + half_width - 2, y + depth / 2],
            [x - half_width + 2, y + depth / 2],
        ];
        return this.pencil.shape(deck, {
            outline: "ink",
            passes: 2,
            amplitude: 0.25,
            hatches: [
                { tone: "dark", angle: 0, spacing: 1.4, gap: 0, trim: 0 },
            ],
        });
    }

    private yard(mast: MastSpec, yard: YardSpec): Drawing {
        const [left, right] = yard_ends(mast, yard);
        const middle = lerp(left, right, 0.5);
        const thickness = 2 + yard.half_width * 4;
        const spar: Point[] = [
            [left[0] - 5, left[1]],
            [middle[0], middle[1] - thickness / 2],
            [right[0] + 5, right[1]],
            [middle[0], middle[1] + thickness / 2],
        ];
        return this.pencil.shape(spar, {
            outline: "ink",
            passes: 2,
            amplitude: 0.3,
            hatches: [
                { tone: "dark", angle: 84, spacing: 1.6, gap: 0, trim: 0 },
            ],
        });
    }
}
