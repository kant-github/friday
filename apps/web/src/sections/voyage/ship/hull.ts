import type { Pencil } from "@/components/sketch/pencil";
import {
    ellipse,
    to_path,
    type Drawing,
    type Point,
} from "@/components/sketch/sketch_geometry";
import {
    channel_points,
    deck_point,
    masts,
    sheer,
    ship_point,
    steps,
} from "../voyage_space";

const gun_port_count = 11;
const plank_levels = [0.08, 0.16, 0.24, 0.32, 0.4, 0.62, 0.7, 0.9];
const wale_levels = [0.46, 0.5, 0.8, 0.84];
const poop = { from: -1.04, to: -0.58, rise: 0.075 };
const forecastle = { from: 0.6, to: 1, rise: 0.045 };

export class Hull {
    private readonly pencil: Pencil;

    constructor(pencil: Pencil) {
        this.pencil = pencil;
    }

    draw(): Drawing[] {
        return [
            this.body(),
            ...this.raised_decks(),
            this.planks(),
            this.wales(),
            ...this.gun_ports(),
            ...this.stern_gallery(),
            ...this.head(),
            this.rail(),
            ...this.boats(),
            this.anchor(),
            this.channels(),
        ];
    }

    private side_point(share: number, level: number): Point {
        const stern = -0.97 - 0.07 * level;
        const bow = 0.93 + 0.09 * Math.sin((level * Math.PI) / 2);
        const along = stern + (bow - stern) * share;
        return ship_point(along, level * sheer(along));
    }

    private strake(level: number, from = 0, to = 1): Point[] {
        return steps(24).map((share) =>
            this.side_point(from + (to - from) * share, level),
        );
    }

    private belt(low: number, high: number): Point[] {
        return [...this.strake(low), ...this.strake(high).reverse()];
    }

    private body(): Drawing {
        const stem = steps(8).map((level) => this.side_point(1, level));
        const stern = steps(6).map((level) => this.side_point(0, 1 - level));
        const outline = [
            ...this.strake(0),
            ...stem,
            ...this.strake(1).reverse(),
            ...stern,
        ];
        return this.pencil.shape(outline, {
            outline: "ink",
            passes: 3,
            amplitude: 0.7,
            hatches: [
                {
                    tone: "dark",
                    angle: 78,
                    spacing: 1.8,
                    gap: 0.03,
                    region: this.belt(0, 0.44),
                },
                {
                    tone: "dark",
                    angle: 10,
                    spacing: 2.2,
                    gap: 0.06,
                    region: this.belt(0, 0.44),
                },
                {
                    tone: "hatch",
                    angle: 6,
                    spacing: 3.4,
                    gap: 0.3,
                    region: this.belt(0.5, 0.8),
                },
                {
                    tone: "shade",
                    angle: 100,
                    spacing: 2.6,
                    gap: 0.08,
                    region: this.belt(0.84, 1),
                },
            ],
        });
    }

    private raised_deck(from: number, to: number, rise: number): Drawing[] {
        const along_steps = steps(10).map(
            (share) => from + (to - from) * share,
        );
        const top = along_steps.map((along) => deck_point(along, rise));
        const base = along_steps.map((along) => deck_point(along));
        const posts = along_steps.map((along) =>
            this.pencil.rule(
                deck_point(along, rise),
                deck_point(along, rise + 0.03),
                0.2,
            ),
        );
        const rail = this.pencil.line(
            along_steps.map((along) => deck_point(along, rise + 0.03)),
            { passes: 2, amplitude: 0.4 },
        );
        return [
            this.pencil.shape([...base, ...top.reverse()], {
                outline: "ink",
                passes: 2,
                amplitude: 0.5,
                hatches: [{ tone: "shade", angle: 96, spacing: 2.8, gap: 0.1 }],
            }),
            this.pencil.lines("line", rail, ...posts),
        ];
    }

    private raised_decks(): Drawing[] {
        return [
            ...this.raised_deck(poop.from, poop.to, poop.rise),
            ...this.raised_deck(
                forecastle.from,
                forecastle.to,
                forecastle.rise,
            ),
        ];
    }

    private planks(): Drawing {
        return this.pencil.lines(
            "soft",
            ...plank_levels.map((level) =>
                this.pencil.line(this.strake(level, 0.01, 0.99), {
                    passes: 1,
                    amplitude: 0.35,
                }),
            ),
        );
    }

    private wales(): Drawing {
        return this.pencil.lines(
            "line",
            ...wale_levels.map((level) =>
                this.pencil.line(this.strake(level), {
                    passes: 2,
                    amplitude: 0.35,
                    reach: 2,
                }),
            ),
        );
    }

    private gun_ports(): Drawing[] {
        return Array.from({ length: gun_port_count }, (_, index) => {
            const share = 0.15 + (index / (gun_port_count - 1)) * 0.66;
            const port: Point[] = [
                this.side_point(share - 0.011, 0.56),
                this.side_point(share + 0.011, 0.56),
                this.side_point(share + 0.011, 0.75),
                this.side_point(share - 0.011, 0.75),
            ];
            return this.pencil.shape(port, {
                outline: "ink",
                passes: 1,
                amplitude: 0.2,
                hatches: [
                    { tone: "dark", angle: 45, spacing: 1.5, gap: 0, trim: 0 },
                    { tone: "dark", angle: 135, spacing: 2, gap: 0, trim: 0 },
                ],
            });
        });
    }

    private stern_gallery(): Drawing[] {
        const gallery: Point[] = [
            ship_point(-0.84, 0.13),
            ship_point(-0.84, 0.26),
            ship_point(-1.035, 0.285),
            ship_point(-1.02, 0.15),
            ship_point(-0.93, 0.11),
        ];
        const windows = [-0.875, -0.925, -0.975].map((along) => {
            const pane: Point[] = [
                ship_point(along + 0.016, 0.17),
                ship_point(along - 0.016, 0.172),
                ship_point(along - 0.016, 0.238),
                ship_point(along + 0.016, 0.235),
            ];
            return this.pencil.shape(pane, {
                outline: "ink",
                passes: 1,
                amplitude: 0.2,
                hatches: [
                    { tone: "dark", angle: 60, spacing: 1.8, gap: 0, trim: 0 },
                ],
            });
        });
        const lamp_foot = deck_point(-1.03, poop.rise + 0.03);
        const lamp_centre: Point = [lamp_foot[0] + 3, lamp_foot[1] - 15];
        const lamp = ellipse(lamp_centre[0], lamp_centre[1], 3.4, 5, 10);
        return [
            this.pencil.shape(gallery, {
                smooth: true,
                outline: "ink",
                passes: 2,
                amplitude: 0.4,
                hatches: [{ tone: "hatch", angle: 20, spacing: 2.6 }],
            }),
            ...windows,
            this.pencil.lines(
                "ink",
                this.pencil.rule(
                    lamp_foot,
                    [lamp_centre[0], lamp_centre[1] + 5],
                    0.2,
                ),
                this.pencil.line(lamp, {
                    closed: true,
                    passes: 2,
                    amplitude: 0.3,
                }),
                this.pencil.rule(
                    [lamp_centre[0], lamp_centre[1] - 5],
                    [lamp_centre[0], lamp_centre[1] - 9],
                    0.1,
                ),
            ),
        ];
    }

    private head(): Drawing[] {
        const beak: Point[] = [
            ship_point(0.96, 0.15),
            ship_point(1.06, 0.2),
            ship_point(1.17, 0.275),
            ship_point(1.2, 0.3),
            ship_point(1.15, 0.305),
            ship_point(1.04, 0.275),
            ship_point(0.98, 0.265),
        ];
        const rails = [
            [
                ship_point(0.74, 0.245),
                ship_point(0.95, 0.225),
                ship_point(1.1, 0.25),
                ship_point(1.19, 0.3),
            ],
            [
                ship_point(0.78, 0.16),
                ship_point(0.96, 0.17),
                ship_point(1.08, 0.215),
                ship_point(1.17, 0.275),
            ],
        ].map((rail) =>
            this.pencil.line(rail, { smooth: true, passes: 2, amplitude: 0.4 }),
        );
        const braces = [0.88, 0.96, 1.04, 1.11].map((along) =>
            this.pencil.rule(
                ship_point(along, 0.165 + (along - 0.78) * 0.2),
                ship_point(along + 0.01, 0.232 + (along - 0.88) * 0.2),
                0.2,
            ),
        );
        const figure = ship_point(1.2, 0.305);
        const scrolls = [
            this.pencil.scribble([figure[0] - 2, figure[1] - 3], 4.5),
            this.pencil.scribble([figure[0] + 3, figure[1] + 4], 3.4),
            this.pencil.scribble([figure[0] + 8, figure[1] + 9], 2.6),
        ];
        return [
            this.pencil.shape(beak, {
                smooth: true,
                outline: "ink",
                passes: 2,
                amplitude: 0.4,
                hatches: [{ tone: "shade", angle: 30, spacing: 2.2 }],
            }),
            this.pencil.lines("line", ...rails, ...braces),
            this.pencil.lines("ink", ...scrolls),
        ];
    }

    private rail(): Drawing {
        const waist = steps(18).map(
            (share) => poop.to + (forecastle.from - poop.to) * share,
        );
        const posts = waist.map((along) =>
            this.pencil.rule(deck_point(along), deck_point(along, 0.03), 0.2),
        );
        const top = this.pencil.line(
            waist.map((along) => deck_point(along, 0.03)),
            { passes: 2, amplitude: 0.4 },
        );
        return this.pencil.lines("ink", top, ...posts);
    }

    private boat(along: number, length: number): Drawing {
        const keel = sheer(along) + 0.04;
        const shell: Point[] = [
            ship_point(along + length / 2, keel + 0.05),
            ship_point(along + length * 0.42, keel + 0.012),
            ship_point(along, keel),
            ship_point(along - length * 0.42, keel + 0.012),
            ship_point(along - length / 2, keel + 0.05),
        ];
        return this.pencil.shape(shell, {
            outline: "ink",
            passes: 2,
            amplitude: 0.3,
            hatches: [{ tone: "shade", angle: 10, spacing: 2 }],
        });
    }

    private boats(): Drawing[] {
        return [this.boat(0.24, 0.2), this.boat(0.2, 0.17)];
    }

    private anchor(): Drawing {
        const ring = ship_point(0.82, 0.215);
        const crown: Point = [ring[0] - 3, ring[1] + 22];
        const shank = this.pencil.rule(ring, crown, 0.2);
        const stock = this.pencil.rule(
            [ring[0] - 6, ring[1] + 3],
            [ring[0] + 5, ring[1] + 2],
            0.2,
        );
        const arms = this.pencil.line(
            [
                [crown[0] - 8, crown[1] - 6],
                [crown[0] - 4, crown[1] + 1],
                crown,
                [crown[0] + 5, crown[1] - 1],
                [crown[0] + 7, crown[1] - 8],
            ],
            { smooth: true, passes: 2, amplitude: 0.2 },
        );
        const eye = to_path(ellipse(ring[0], ring[1] - 2, 2, 2, 8), true);
        return this.pencil.lines("ink", shank, stock, arms, eye);
    }

    private channels(): Drawing {
        const parts = [masts.fore, masts.main, masts.mizzen].flatMap((mast) => {
            const points = channel_points(mast);
            const first = points[0]!;
            const last = points[points.length - 1]!;
            const shelf = this.pencil.line(
                [
                    [first[0] - 4, first[1]],
                    [last[0] + 4, last[1]],
                ],
                { passes: 2, amplitude: 0.2, reach: 1 },
            );
            const deadeyes = points.map(([x, y]) =>
                to_path(ellipse(x, y - 2.5, 1.6, 1.6, 8), true),
            );
            const chains = points.map(([x, y]) =>
                this.pencil.rule([x, y], [x - 1.5, y + 7], 0.1),
            );
            return [shelf, ...deadeyes, ...chains];
        });
        return this.pencil.lines("ink", ...parts);
    }
}
