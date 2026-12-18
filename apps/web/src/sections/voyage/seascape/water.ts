import type { Pencil } from "@/components/sketch/pencil";
import type { Drawing, Point } from "@/components/sketch/sketch_geometry";
import {
    horizon,
    scene_height,
    scene_width,
    ship_point,
    waterline,
} from "../voyage_space";

const first_row = horizon + 5;

export class Water {
    private readonly pencil: Pencil;

    constructor(pencil: Pencil) {
        this.pencil = pencil;
    }

    draw(): Drawing[] {
        const random = this.pencil.random;
        const far: string[] = [];
        const near: string[] = [];
        for (
            let y = first_row;
            y < scene_height + 4;
            y += 2.1 + (y - horizon) * 0.034
        ) {
            const closeness = (y - horizon) / (scene_height - horizon);
            const bucket = closeness < 0.4 ? far : near;
            for (let x = random.between(-40, -5); x < scene_width + 20;) {
                const length = random.between(12, 40) * (0.6 + closeness * 1.9);
                if (random.next() < 0.62 + closeness * 0.08) {
                    bucket.push(
                        this.pencil.rule(
                            [x, y + random.between(-1, 1)],
                            [x + length, y + random.between(-1, 1)],
                            0.6,
                        ),
                    );
                }
                x += length + random.between(6, 34) * (0.6 + closeness);
            }
        }
        const skyline = [
            this.pencil.rule([-20, horizon], [690, horizon + 0.5], 0.4),
            this.pencil.rule([720, horizon + 0.5], [1040, horizon], 0.4),
            this.pencil.rule(
                [1486, horizon],
                [scene_width + 20, horizon + 0.5],
                0.4,
            ),
        ];
        return [
            this.pencil.lines("hatch", ...far),
            this.pencil.lines("soft", ...near),
            this.pencil.lines("line", ...skyline),
            ...this.crests(),
        ];
    }

    draw_ship_wake(): Drawing[] {
        const random = this.pencil.random;
        const bow = ship_point(0.93, 0)[0];
        const stern = ship_point(-0.97, 0)[0];
        const centre = (bow + stern) / 2;
        const half = (stern - bow) / 2;
        const deep: string[] = [];
        const light: string[] = [];
        for (let index = 0; index < 34; index++) {
            const share = index / 33;
            const y = waterline + 4 + share * share * 70 + index * 0.9;
            const reach = half * (1.02 - share * 0.5);
            const bucket = share < 0.36 ? deep : light;
            for (
                let x = centre - reach + random.between(-8, 8);
                x < centre + reach;
            ) {
                const length = random.between(14, 60) * (1 - share * 0.3);
                const end = Math.min(x + length, centre + reach + 6);
                bucket.push(
                    this.pencil.rule(
                        [x, y + random.between(-0.8, 0.8)],
                        [end, y + random.between(-0.8, 0.8)],
                        0.5,
                    ),
                );
                x = end + random.between(3, 14 + share * 60);
            }
        }
        const contact: string[] = [];
        const settle: string[] = [];
        [1.2, 2.8, 4.4, 6.2, 8.4, 11, 14].forEach((drop, row) => {
            const bucket = row < 4 ? contact : settle;
            const inset = row * 5;
            for (
                let x = bow + 2 + inset + random.between(-6, 4);
                x < stern + 6 - inset * 0.6;
            ) {
                const length = random.between(9, 34);
                bucket.push(
                    this.pencil.rule(
                        [x, waterline + drop + random.between(-0.5, 0.5)],
                        [
                            x + length,
                            waterline + drop + random.between(-0.5, 0.5),
                        ],
                        0.35,
                    ),
                );
                x += length + random.between(1.5, 5 + row * 2.5);
            }
        });
        const lapping = Array.from({ length: 22 }, () => {
            const x = random.between(bow + 6, stern - 16);
            const y = waterline + random.between(2, 10);
            const span = random.between(8, 18);
            return this.pencil.line(
                [
                    [x, y + 1.5],
                    [x + span * 0.35, y - 1.2],
                    [x + span * 0.7, y - 0.6],
                    [x + span, y + 1.6],
                ],
                { smooth: true, passes: 1, amplitude: 0.3 },
            );
        });
        const sail_glints = Array.from({ length: 46 }, () => {
            const depth = random.next();
            const y = waterline + 34 + depth * 120;
            const spread = half * (0.85 - depth * 0.35);
            const x = centre + random.between(-spread, spread);
            const half_width = random.between(5, 16) * (1.1 - depth * 0.5);
            return this.pencil.line(
                [
                    [x - half_width, y + random.between(-1, 1)],
                    [x, y + random.between(-1.5, 1.5)],
                    [x + half_width, y + random.between(-1, 1)],
                ],
                { smooth: true, passes: 1, amplitude: 0.4 },
            );
        });
        const stem: Point = [bow - 4, waterline];
        const bow_wave = [0, 1, 2, 3].map((index) =>
            this.pencil.line(
                [
                    [stem[0] + 14 - index * 3, waterline - 1 + index],
                    [stem[0] - 6 - index * 5, waterline - 4 + index * 1.2],
                    [stem[0] - 18 - index * 8, waterline + 1 + index * 2],
                    [stem[0] - 30 - index * 11, waterline + 4 + index * 2.4],
                ],
                { smooth: true, passes: 1, amplitude: 0.5 },
            ),
        );
        const foam = Array.from({ length: 16 }, () => {
            const x = random.between(bow - 10, stern + 4);
            const y = waterline + random.between(0, 3);
            return this.pencil.line(
                [
                    [x, y],
                    [x + random.between(5, 12), y - random.between(1, 3)],
                    [x + random.between(14, 26), y],
                ],
                { smooth: true, passes: 1, amplitude: 0.3 },
            );
        });
        const wake = Array.from({ length: 7 }, (_, index) => {
            const y = waterline + 2 + index * 4.5;
            const start = stern + 6 + index * 10;
            return this.pencil.line(
                [
                    [start, y],
                    [start + 36 + index * 8, y + random.between(-1, 2)],
                    [start + 70 + index * 16, y + 2 + index * 0.6],
                ],
                { smooth: true, passes: 1, amplitude: 0.7 },
            );
        });
        return [
            this.pencil.lines("dark", ...deep, ...contact),
            this.pencil.lines("shade", ...settle, ...lapping),
            this.pencil.lines("shade", ...light),
            this.pencil.lines("line", ...bow_wave, ...foam),
            this.pencil.lines("soft", ...wake, ...sail_glints),
        ];
    }

    private crests(): Drawing[] {
        const random = this.pencil.random;
        const arcs: string[] = [];
        const ripples: string[] = [];
        const spots: Point[] = [
            [90, 560],
            [260, 598],
            [640, 566],
            [800, 520],
            [905, 592],
            [1040, 548],
            [1180, 600],
            [1300, 540],
            [1440, 578],
            [1540, 520],
            [700, 470],
            [1120, 476],
            [1400, 462],
        ];
        for (const [x, y] of spots) {
            const closeness = (y - horizon) / (scene_height - horizon);
            const width = random.between(26, 54) * (0.4 + closeness);
            const rise = 0.8 + closeness * 1.8;
            arcs.push(
                this.pencil.line(
                    [
                        [x - width / 2, y],
                        [x - width * 0.15, y - rise],
                        [x + width * 0.2, y - rise * 0.7],
                        [x + width / 2, y + 1],
                    ],
                    { smooth: true, passes: 1, amplitude: 0.5 },
                ),
            );
            for (let row = 1; row <= 2; row++) {
                const inset = width * 0.12 * row;
                ripples.push(
                    this.pencil.rule(
                        [x - width / 2 + inset, y + row * 3.2],
                        [x + width / 2 - inset * 0.5, y + row * 3.2 + 1],
                        0.5,
                    ),
                );
            }
        }
        return [
            this.pencil.lines("soft", ...arcs),
            this.pencil.lines("hatch", ...ripples),
        ];
    }
}
