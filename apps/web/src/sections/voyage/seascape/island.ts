import type { Pencil } from "@/components/sketch/pencil";
import type { Drawing, Point } from "@/components/sketch/sketch_geometry";
import { horizon, scene_width } from "../voyage_space";

const shore = horizon + 4;

const back_ridge: Point[] = [
    [1150, shore],
    [1176, horizon - 30],
    [1220, horizon - 52],
    [1262, horizon - 70],
    [1300, horizon - 64],
    [1338, horizon - 44],
    [1380, horizon - 36],
    [1424, horizon - 18],
    [1462, horizon - 6],
    [1480, shore],
];

const headland: Point[] = [
    [1104, shore],
    [1108, horizon - 20],
    [1116, horizon - 38],
    [1132, horizon - 46],
    [1160, horizon - 52],
    [1188, horizon - 58],
    [1214, horizon - 50],
    [1240, horizon - 36],
    [1268, horizon - 31],
    [1296, horizon - 36],
    [1326, horizon - 30],
    [1358, horizon - 19],
    [1392, horizon - 10],
    [1428, horizon - 4],
    [1452, shore],
];

const cliff_face: Point[] = [
    [1104, shore],
    [1108, horizon - 20],
    [1116, horizon - 38],
    [1132, horizon - 46],
    [1160, horizon - 52],
    [1166, horizon - 30],
    [1158, horizon - 12],
    [1164, shore],
];

export class Island {
    private readonly pencil: Pencil;

    constructor(pencil: Pencil) {
        this.pencil = pencil;
    }

    draw(): Drawing[] {
        return [
            ...this.far_ridge(),
            ...this.headland_mass(),
            ...this.cliff(),
            ...this.forest(),
            ...this.lighthouse(),
            ...this.sea_stacks(),
            this.shoreline(),
        ];
    }

    draw_far_headland(): Drawing[] {
        const ridge: Point[] = [
            [1490, horizon + 1],
            [1516, horizon - 6],
            [1548, horizon - 13],
            [1580, horizon - 11],
            [scene_width + 30, horizon - 16],
            [scene_width + 30, horizon + 1],
        ];
        return [
            this.pencil.shape(ridge, {
                outline: false,
                hatches: [
                    {
                        tone: "hatch",
                        angle: 168,
                        spacing: 3.4,
                        gap: 0.25,
                        bend: 0.5,
                    },
                ],
            }),
            this.pencil.lines(
                "hatch",
                this.pencil.line(ridge.slice(0, -1), {
                    smooth: true,
                    passes: 1,
                    amplitude: 0.5,
                }),
            ),
            ...this.far_ship(968, 0.9),
        ];
    }

    private ground(profile: Point[], x: number): number {
        for (let index = 1; index < profile.length; index++) {
            const [ax, ay] = profile[index - 1]!;
            const [bx, by] = profile[index]!;
            if (x >= ax && x <= bx) {
                return ay + ((x - ax) / (bx - ax)) * (by - ay);
            }
        }
        return shore;
    }

    private far_ridge(): Drawing[] {
        return [
            this.pencil.shape(back_ridge, {
                outline: false,
                hatches: [
                    {
                        tone: "hatch",
                        angle: 172,
                        spacing: 3.8,
                        gap: 0.22,
                        bend: 0.5,
                    },
                ],
            }),
            this.pencil.lines(
                "soft",
                this.pencil.line(back_ridge.slice(1, -1), {
                    smooth: true,
                    passes: 1,
                    amplitude: 0.6,
                }),
            ),
        ];
    }

    private headland_mass(): Drawing[] {
        const random = this.pencil.random;
        const gullies = [1204, 1236, 1282, 1318, 1352, 1388].map((x) => {
            const top = this.ground(headland, x) + 3;
            const drift = random.between(6, 14);
            return this.pencil.line(
                [
                    [x, top],
                    [x + drift * 0.4, top + (shore - top) * 0.45],
                    [x + drift, shore - 2],
                ],
                { smooth: true, passes: 1, amplitude: 0.5 },
            );
        });
        return [
            this.pencil.shape(headland, {
                outline: false,
                hatches: [
                    {
                        tone: "hatch",
                        angle: 26,
                        spacing: 2.6,
                        gap: 0.14,
                        bend: 0.6,
                    },
                    {
                        tone: "hatch",
                        angle: 152,
                        spacing: 5.5,
                        gap: 0.35,
                        bend: 0.8,
                    },
                ],
            }),
            this.pencil.lines(
                "line",
                this.pencil.line(headland.slice(1), {
                    smooth: true,
                    passes: 2,
                    amplitude: 0.5,
                }),
            ),
            this.pencil.lines("soft", ...gullies),
        ];
    }

    private cliff(): Drawing[] {
        const random = this.pencil.random;
        const strata = Array.from({ length: 3 }, (_, index) => {
            const y = horizon - 34 + index * 12;
            return this.pencil.line(
                [
                    [1110 + index * 0.6, y + random.between(-1, 1)],
                    [1128, y + 3 + random.between(-2, 2)],
                    [1146, y + 1 + random.between(-2, 2)],
                ],
                { smooth: true, passes: 1, amplitude: 0.5 },
            );
        });
        const cracks = Array.from({ length: 9 }, () => {
            const x = random.between(1110, 1158);
            const top = this.ground(headland, x) + random.between(3, 14);
            return this.pencil.rule(
                [x, top],
                [x + random.between(-2, 2), top + random.between(8, 20)],
                0.4,
            );
        });
        const edge = this.pencil.line(
            [
                [1104, shore],
                [1107, horizon - 20],
                [1116, horizon - 38],
                [1132, horizon - 46],
            ],
            { passes: 2, amplitude: 0.6 },
        );
        return [
            this.pencil.shape(cliff_face, {
                outline: false,
                hatches: [
                    {
                        tone: "shade",
                        angle: 76,
                        spacing: 2.6,
                        gap: 0.25,
                        bend: 1.2,
                    },
                ],
            }),
            this.pencil.lines("line", edge),
            this.pencil.lines("soft", ...strata, ...cracks),
        ];
    }

    private forest(): Drawing[] {
        const random = this.pencil.random;
        const canopy = Array.from({ length: 90 }, () => {
            const x = random.between(1172, 1424);
            const crest = this.ground(headland, x);
            const depth = random.next();
            const y = crest + 1 + depth * depth * (shore - crest) * 0.75;
            const span = random.between(2.5, 5.5);
            return this.pencil.line(
                [
                    [x - span, y + 1.2],
                    [x - span * 0.45, y - span * 0.5],
                    [x, y - span * 0.15],
                    [x + span * 0.5, y - span * 0.55],
                    [x + span, y + 1.2],
                ],
                { smooth: true, passes: 1, amplitude: 0.25, reach: 0.5 },
            );
        });
        const crowns = Array.from({ length: 46 }, () => {
            const x = random.between(1176, 1400);
            const crest = this.ground(headland, x);
            const height = random.between(3, 8);
            return this.pencil.line(
                [
                    [x - 2.5, crest],
                    [x - 1, crest - height * 0.7],
                    [x, crest - height],
                    [x + 1.2, crest - height * 0.6],
                    [x + 2.5, crest],
                ],
                { passes: 1, amplitude: 0.2, reach: 0.5 },
            );
        });
        return [
            this.pencil.lines("soft", ...canopy),
            this.pencil.lines("line", ...crowns),
        ];
    }

    private lighthouse(): Drawing[] {
        const foot_y = horizon - 48;
        const x = 1142;
        const tower: Point[] = [
            [x - 3.2, foot_y],
            [x - 2.2, foot_y - 19],
            [x + 2.2, foot_y - 19],
            [x + 3.2, foot_y],
        ];
        const lantern: Point[] = [
            [x - 2.6, foot_y - 19],
            [x - 2.6, foot_y - 24],
            [x, foot_y - 27.5],
            [x + 2.6, foot_y - 24],
            [x + 2.6, foot_y - 19],
        ];
        const cottage: Point[] = [
            [x + 5, foot_y - 1],
            [x + 5, foot_y - 6],
            [x + 10, foot_y - 9.5],
            [x + 15, foot_y - 6.5],
            [x + 15, foot_y - 1.5],
        ];
        return [
            this.pencil.shape(tower, {
                outline: "line",
                passes: 2,
                amplitude: 0.2,
                hatches: [
                    {
                        tone: "shade",
                        angle: 88,
                        spacing: 1.5,
                        gap: 0,
                        trim: 0,
                        region: [
                            [x + 0.4, foot_y],
                            [x + 0.4, foot_y - 19],
                            [x + 2.2, foot_y - 19],
                            [x + 3.2, foot_y],
                        ],
                    },
                ],
            }),
            this.pencil.shape(lantern, {
                outline: "line",
                passes: 1,
                amplitude: 0.15,
            }),
            this.pencil.shape(cottage, {
                outline: "line",
                passes: 1,
                amplitude: 0.2,
                hatches: [{ tone: "hatch", angle: 30, spacing: 1.8, gap: 0.1 }],
            }),
            this.pencil.lines(
                "line",
                this.pencil.rule(
                    [x - 3.6, foot_y - 19],
                    [x + 3.6, foot_y - 19],
                    0.1,
                ),
                this.pencil.rule(
                    [x - 2.7, foot_y - 9],
                    [x + 2.7, foot_y - 9],
                    0.1,
                ),
            ),
        ];
    }

    private sea_stacks(): Drawing[] {
        const random = this.pencil.random;
        const stacks: [number, number, number][] = [
            [1070, 9, 20],
            [1088, 6, 11],
            [1052, 5, 6],
        ];
        const pillars = stacks.map(([x, half, height]) => {
            const rock: Point[] = [
                [x - half, shore + 1],
                [x - half * 0.8, shore - height * 0.6],
                [x - half * 0.25, shore - height],
                [x + half * 0.4, shore - height * 0.86],
                [x + half * 0.85, shore - height * 0.4],
                [x + half, shore + 1],
            ];
            return this.pencil.shape(rock, {
                outline: "line",
                passes: 2,
                amplitude: 0.4,
                hatches: [
                    {
                        tone: "shade",
                        angle: 82,
                        spacing: 2,
                        gap: 0.1,
                        region: [
                            rock[2]!,
                            rock[3]!,
                            rock[4]!,
                            rock[5]!,
                            [x, shore + 1],
                        ],
                    },
                ],
            });
        });
        const boulders = Array.from({ length: 12 }, () => {
            const x = random.between(1100, 1456);
            const size = random.between(3, 7);
            return this.pencil.line(
                [
                    [x, shore + 1],
                    [x + size * 0.4, shore - size * 0.6],
                    [x + size * 1.1, shore - size * 0.45],
                    [x + size * 1.5, shore + 1],
                ],
                { passes: 1, amplitude: 0.3, reach: 1 },
            );
        });
        return [...pillars, this.pencil.lines("line", ...boulders)];
    }

    private shoreline(): Drawing {
        const random = this.pencil.random;
        const surf = [
            this.pencil.rule([1040, shore + 2], [1180, shore + 2], 0.5),
            this.pencil.rule([1196, shore + 2], [1330, shore + 1.5], 0.5),
            this.pencil.rule([1344, shore + 1.5], [1474, shore + 1], 0.5),
        ];
        const mirror = Array.from({ length: 30 }, (_, index) => {
            const y = shore + 5 + index * 2.1;
            const fade = 1 - index / 36;
            const centre =
                index % 3 === 0
                    ? random.between(1100, 1170)
                    : random.between(1170, 1400);
            const half = random.between(10, 46) * fade;
            return this.pencil.rule(
                [centre - half, y],
                [centre + half, y],
                0.5,
            );
        });
        return this.pencil.lines("soft", ...surf, ...mirror);
    }

    private far_ship(x: number, size: number): Drawing[] {
        const base = horizon - 1;
        const hull = this.pencil.line(
            [
                [x - 13 * size, base - 2 * size],
                [x - 9 * size, base],
                [x + 10 * size, base],
                [x + 13 * size, base - 3 * size],
            ],
            { passes: 2, amplitude: 0.2, reach: 1 },
        );
        const sails = [-7, 0, 7].map((offset, index) => {
            const height = (index === 1 ? 24 : 19) * size;
            const sail: Point[] = [
                [x + offset * size - 4 * size, base - 4 * size],
                [x + offset * size - 3 * size, base - height],
                [x + offset * size + 3 * size, base - height],
                [x + offset * size + 4.5 * size, base - 4 * size],
            ];
            return this.pencil.shape(sail, {
                outline: "soft",
                passes: 1,
                amplitude: 0.2,
                hatches: [{ tone: "hatch", angle: 85, spacing: 2.2, gap: 0.1 }],
            });
        });
        return [...sails, this.pencil.lines("line", hull)];
    }
}
