import type { Pencil } from "@/components/sketch/pencil";
import {
    band,
    lerp,
    type Drawing,
    type Point,
} from "@/components/sketch/sketch_geometry";
import {
    bowsprit_point,
    bowsprit_span,
    channel_points,
    deck_point,
    masts,
    ship_point,
    steps,
    yard_ends,
    type MastSpec,
} from "../voyage_space";
import { crosstrees, fighting_top } from "./masts";
import { jib_tacks, spanker } from "./sails";

const ratline_gap = 6.5;
const mast_order: MastSpec[] = [masts.fore, masts.main, masts.mizzen];

export class Rigging {
    private readonly pencil: Pencil;

    constructor(pencil: Pencil) {
        this.pencil = pencil;
    }

    draw_bowsprit(): Drawing[] {
        const heel = bowsprit_point(bowsprit_span.heel - 0.06);
        const tip = bowsprit_point(bowsprit_span.tip);
        const striker_head = bowsprit_point(1.24);
        const striker_foot = ship_point(1.25, 0.2);
        const stem = ship_point(1.0, 0.06);
        const stays = [
            this.pencil.rule(stem, bowsprit_point(1.22), 0.2),
            this.pencil.rule(stem, bowsprit_point(1.4), 0.2),
            this.pencil.rule(striker_head, striker_foot, 0.15),
            this.pencil.rule(striker_foot, tip, 0.2),
            this.pencil.rule(striker_foot, stem, 0.2),
        ];
        const netting = steps(9).flatMap((share) => {
            const along = 1.0 + share * 0.26;
            const top = bowsprit_point(along);
            return [
                this.pencil.rule(
                    top,
                    ship_point(along + 0.05, 0.3 + share * 0.06),
                    0.2,
                ),
                this.pencil.rule(
                    top,
                    ship_point(along - 0.04, 0.29 + share * 0.06),
                    0.2,
                ),
            ];
        });
        const cap = bowsprit_point(1.3);
        return [
            this.pencil.lines("hatch", ...netting),
            this.pencil.shape(band(heel, tip, 7, 2.6), {
                outline: "ink",
                passes: 2,
                amplitude: 0.35,
                hatches: [
                    { tone: "dark", angle: 70, spacing: 1.8, gap: 0, trim: 0 },
                ],
            }),
            this.pencil.lines(
                "ink",
                ...stays,
                this.pencil.rule(
                    [cap[0] - 1, cap[1] - 5],
                    [cap[0] + 1, cap[1] + 5],
                    0.1,
                ),
            ),
        ];
    }

    draw_stays(): Drawing[] {
        const fore = masts.fore;
        const main = masts.main;
        const mizzen = masts.mizzen;
        const at = (mast: MastSpec, up: number) => ship_point(mast.along, up);
        const stays: [Point, Point][] = [
            [at(fore, fore.top), bowsprit_point(bowsprit_span.tip)],
            [at(fore, 1.6), bowsprit_point(jib_tacks[0]!)],
            [at(fore, 1.32), bowsprit_point(jib_tacks[1]!)],
            [at(fore, 1.0), bowsprit_point(jib_tacks[2]!)],
            [at(fore, 0.68), bowsprit_point(0.98)],
            [at(main, main.top), at(fore, 1.62)],
            [at(main, 1.84), at(fore, 1.34)],
            [at(main, 1.5), at(fore, 1.0)],
            [at(main, 1.1), at(fore, 0.66)],
            [at(main, 0.72), deck_point(fore.along - 0.03, 0.03)],
            [at(mizzen, mizzen.top), at(main, 1.5)],
            [at(mizzen, 1.42), at(main, 1.1)],
            [at(mizzen, 1.2), at(main, 0.7)],
            [at(mizzen, 0.98), deck_point(main.along - 0.03, 0.03)],
        ];
        const backstays = mast_order.flatMap((mast) =>
            [mast.top, mast.yards[2]!.up, mast.yards[1]!.up].map(
                (up, index) => {
                    const foot = deck_point(
                        mast.along - 0.3 - index * 0.045,
                        0.02,
                    );
                    return this.pencil.rule(at(mast, up), foot, 0.25);
                },
            ),
        );
        const lifts = mast_order.flatMap((mast) =>
            mast.yards.flatMap((yard, index) => {
                const [left, right] = yard_ends(mast, yard);
                const above = mast.yards[index + 1]?.up ?? mast.top;
                const hang = at(mast, yard.up + (above - yard.up) * 0.6);
                return [
                    this.pencil.rule(left, hang, 0.2),
                    this.pencil.rule(right, hang, 0.2),
                ];
            }),
        );
        return [
            this.pencil.lines(
                "line",
                ...stays.map(([from, to]) => this.pencil.rule(from, to, 0.3)),
            ),
            this.pencil.lines("soft", ...backstays, ...lifts),
        ];
    }

    draw_shrouds(): Drawing[] {
        const ropes: string[] = [];
        const rungs: string[] = [];
        for (const mast of mast_order) {
            const top = fighting_top(mast);
            const cross = crosstrees(mast);
            const lower = channel_points(mast).map(
                (foot, index): [Point, Point] => [
                    foot,
                    [top[0] + 3 + index * 1.6, top[1] + 2],
                ],
            );
            const upper = [-12, -6, 6, 12].map((offset): [Point, Point] => [
                [top[0] + offset, top[1] - 2],
                [cross[0] + offset * 0.2, cross[1] + 1],
            ]);
            const peak = ship_point(mast.along, mast.yards[2]!.up + 0.04);
            const royal = [-6, 6].map((offset): [Point, Point] => [
                [cross[0] + offset, cross[1] - 1],
                [peak[0] + offset * 0.15, peak[1]],
            ]);
            for (const ladder of [lower, upper, royal]) {
                ropes.push(
                    ...ladder.map(([from, to]) =>
                        this.pencil.rule(from, to, 0.2),
                    ),
                );
                rungs.push(...this.ratlines(ladder));
            }
        }
        return [
            this.pencil.lines("line", ...ropes),
            this.pencil.lines("soft", ...rungs),
        ];
    }

    draw_running(): Drawing[] {
        const braces: string[] = [];
        const falls: string[] = [];
        const aft_of: [MastSpec, MastSpec | null][] = [
            [masts.fore, masts.main],
            [masts.main, masts.mizzen],
            [masts.mizzen, null],
        ];
        for (const [mast, behind] of aft_of) {
            mast.yards.forEach((yard, index) => {
                const [left, right] = yard_ends(mast, yard);
                const anchor = behind
                    ? ship_point(behind.along, yard.up - 0.14)
                    : lerp(spanker.throat, spanker.peak, 0.4 + index * 0.25);
                braces.push(this.sagging(right, anchor, 7));
                if (index === 0) {
                    braces.push(
                        this.sagging(
                            left,
                            deck_point(mast.along + 0.34, 0.03),
                            5,
                        ),
                        this.sagging(
                            right,
                            deck_point(mast.along - 0.42, 0.03),
                            5,
                        ),
                    );
                }
            });
            [0.06, 0.1, 0.14, 0.18, 0.22].forEach((offset, index) => {
                const from = ship_point(
                    mast.along,
                    mast.yards[Math.min(index, mast.yards.length - 1)]!.up +
                        0.05,
                );
                falls.push(
                    this.sagging(
                        from,
                        deck_point(mast.along + offset, 0.03),
                        3,
                    ),
                );
            });
        }
        const sheets = jib_tacks.map((_, index) =>
            this.sagging(
                ship_point(0.9 - index * 0.1, 0.4 - index * 0.012),
                deck_point(0.66 - index * 0.05, 0.04),
                4,
            ),
        );
        const spanker_lines = [
            this.sagging(spanker.peak, deck_point(-1.02, 0.1), 5),
            this.sagging(spanker.clew, deck_point(-0.98, 0.1), 3),
            this.pencil.rule(
                spanker.peak,
                ship_point(masts.mizzen.along, 1.3),
                0.2,
            ),
            this.pencil.rule(
                lerp(spanker.throat, spanker.peak, 0.5),
                ship_point(masts.mizzen.along, 1.22),
                0.2,
            ),
        ];
        return [
            this.pencil.lines("soft", ...braces, ...falls, ...sheets),
            this.pencil.lines("line", ...spanker_lines),
        ];
    }

    private sagging(from: Point, to: Point, sag: number): string {
        const middle = lerp(from, to, 0.5);
        return this.pencil.line([from, [middle[0], middle[1] + sag], to], {
            smooth: true,
            passes: 1,
            amplitude: 0.3,
        });
    }

    private ratlines(ladder: [Point, Point][]): string[] {
        const first = ladder[0]!;
        const last = ladder[ladder.length - 1]!;
        const height = Math.abs(first[0][1] - first[1][1]);
        const count = Math.floor(height / ratline_gap);
        return Array.from({ length: Math.max(0, count - 1) }, (_, index) => {
            const share = (index + 1) / count;
            return this.pencil.rule(
                lerp(first[0], first[1], share),
                lerp(last[0], last[1], share),
                0.2,
            );
        });
    }
}
