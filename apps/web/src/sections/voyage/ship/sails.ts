import type { HatchLayer, Pencil } from "@/components/sketch/pencil";
import type { Drawing, Point } from "@/components/sketch/sketch_geometry";
import {
    bowsprit_point,
    masts,
    sheer,
    ship_point,
    yard_ends,
    type MastSpec,
} from "../voyage_space";
import { SailPatch } from "./sail_patch";

type SailLook = {
    shadowed: boolean;
    seams: number;
    reef: boolean;
};

const course_drop_share = 0.6;
const course_clearance = 0.12;

export const spanker = {
    throat: ship_point(masts.mizzen.along - 0.012, 0.86),
    peak: ship_point(-1.04, 1.1),
    tack: ship_point(masts.mizzen.along - 0.012, 0.44),
    clew: ship_point(-1.12, 0.42),
};

export const jib_tacks = [1.55, 1.37, 1.19];

export class Sails {
    private readonly pencil: Pencil;

    constructor(pencil: Pencil) {
        this.pencil = pencil;
    }

    draw_square(
        mast: MastSpec,
        shadowed: boolean,
        with_course: boolean,
    ): Drawing[] {
        const drawings: Drawing[] = [];
        mast.yards.forEach((yard, index) => {
            const [head_left, head_right] = yard_ends(mast, yard);
            const below = mast.yards[index - 1];
            if (!below) {
                if (with_course) {
                    drawings.push(
                        ...this.course(mast, head_left, head_right, shadowed),
                    );
                }
                return;
            }
            const [yard_left, yard_right] = yard_ends(mast, below);
            const patch = new SailPatch(
                {
                    head_left,
                    head_right,
                    foot_left: [yard_left[0] + 3, yard_left[1] - 4],
                    foot_right: [yard_right[0] - 3, yard_right[1] - 4],
                },
                0.1,
                0.05,
            );
            drawings.push(
                ...this.sail(patch, { shadowed, seams: 4, reef: index === 1 }),
            );
        });
        return drawings;
    }

    draw_jibs(): Drawing[] {
        const heads = [1.6, 1.32, 1.0];
        return jib_tacks.flatMap((tack_along, index) => {
            const head = ship_point(masts.fore.along + 0.02, heads[index]!);
            const tack = bowsprit_point(tack_along);
            const clew = ship_point(0.9 - index * 0.1, 0.4 - index * 0.012);
            const patch = new SailPatch(
                {
                    head_left: head,
                    head_right: head,
                    foot_left: tack,
                    foot_right: clew,
                },
                -0.04,
                0.05,
            );
            return this.sail(patch, { shadowed: false, seams: 5, reef: false });
        });
    }

    draw_staysails(): Drawing[] {
        return [1.42, 1.02].flatMap((head_up) => {
            const head = ship_point(masts.main.along + 0.02, head_up);
            const tack = ship_point(masts.fore.along - 0.03, head_up - 0.52);
            const clew = ship_point(masts.main.along + 0.06, head_up - 0.4);
            const patch = new SailPatch(
                {
                    head_left: head,
                    head_right: head,
                    foot_left: tack,
                    foot_right: clew,
                },
                -0.03,
                0.04,
            );
            return this.sail(patch, { shadowed: true, seams: 4, reef: false });
        });
    }

    draw_spanker(): Drawing[] {
        const patch = new SailPatch(
            {
                head_left: spanker.throat,
                head_right: spanker.peak,
                foot_left: spanker.tack,
                foot_right: spanker.clew,
            },
            0.04,
            0.03,
        );
        return this.sail(patch, { shadowed: true, seams: 6, reef: true });
    }

    private course(
        mast: MastSpec,
        head_left: Point,
        head_right: Point,
        shadowed: boolean,
    ): Drawing[] {
        const yard_up = mast.yards[0]!.up;
        const floor = sheer(mast.along) + course_clearance;
        const drop =
            ship_point(0, 0)[1] -
            ship_point(0, (yard_up - floor) * course_drop_share)[1];
        const patch = new SailPatch(
            {
                head_left,
                head_right,
                foot_left: [head_left[0] - 5, head_left[1] + drop],
                foot_right: [head_right[0] + 5, head_right[1] + drop],
            },
            0.5,
            0.02,
        );
        const folds = [0.2, 0.35, 0.5, 0.65, 0.8].map((across) =>
            this.pencil.line(patch.seam(across, 0.25, 1), {
                passes: 1,
                amplitude: 0.5,
                smooth: true,
            }),
        );
        return [
            ...this.sail(patch, { shadowed, seams: 0, reef: false }),
            this.pencil.lines("line", ...folds),
        ];
    }

    private sail(patch: SailPatch, look: SailLook): Drawing[] {
        const hatches: HatchLayer[] = [
            {
                tone: "hatch",
                angle: 80,
                spacing: 4,
                gap: 0.15,
                region: patch.region(0.74, 1, 0, 1),
            },
            {
                tone: "hatch",
                angle: 102,
                spacing: 5,
                gap: 0.2,
                region: patch.region(0.87, 1, 0, 1),
            },
            {
                tone: "hatch",
                angle: 6,
                spacing: 2.4,
                gap: 0.15,
                region: patch.region(0, 1, 0, 0.09),
            },
            {
                tone: "hatch",
                angle: 174,
                spacing: 2.8,
                gap: 0.3,
                region: patch.region(0.04, 0.96, 0.88, 1),
            },
        ];
        if (look.shadowed) {
            hatches.push({
                tone: "hatch",
                angle: 58,
                spacing: 4.6,
                gap: 0.15,
                region: patch.region(0, 0.3, 0, 1),
            });
        }
        const body = this.pencil.shape(patch.outline(), {
            outline: "line",
            passes: 2,
            amplitude: 0.6,
            hatches,
        });
        const seams = Array.from({ length: look.seams }, (_, index) =>
            this.pencil.line(
                patch.seam((index + 1) / (look.seams + 1), 0.02, 0.98),
                {
                    passes: 1,
                    amplitude: 0.35,
                },
            ),
        );
        const reef = look.reef ? this.reef_band(patch) : [];
        return [
            body,
            this.pencil.lines("hatch", ...seams),
            this.pencil.lines("soft", ...reef),
        ];
    }

    private reef_band(patch: SailPatch): string[] {
        const row = this.pencil.line(patch.row(0.28, 0.02, 0.98), {
            passes: 1,
            amplitude: 0.3,
        });
        const points = Array.from({ length: 14 }, (_, index) => {
            const across = 0.05 + (index / 13) * 0.9;
            return this.pencil.rule(
                patch.point(across, 0.28),
                patch.point(across, 0.36),
                0.15,
            );
        });
        return [row, ...points];
    }
}
