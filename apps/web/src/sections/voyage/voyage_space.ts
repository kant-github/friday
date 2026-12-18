import type { Point } from "@/components/sketch/sketch_geometry";

export const scene_width = 1600;
export const scene_height = 620;
export const horizon = 372;
export const waterline = 478;
export const ship_centre_x = 480;
export const ship_scale = 1.15;

const hull_half_length = 190;
const bowsprit_heel = 0.92;
const bowsprit_tip = 1.6;
const bowsprit_heel_up = 0.3;
const bowsprit_tip_up = 0.53;

export type YardSpec = { up: number; half_width: number };

export type MastSpec = { along: number; top: number; yards: YardSpec[] };

export const masts: { fore: MastSpec; main: MastSpec; mizzen: MastSpec } = {
    fore: {
        along: 0.5,
        top: 1.8,
        yards: [
            { up: 0.62, half_width: 0.52 },
            { up: 1.0, half_width: 0.42 },
            { up: 1.34, half_width: 0.32 },
            { up: 1.62, half_width: 0.22 },
        ],
    },
    main: {
        along: -0.05,
        top: 2.05,
        yards: [
            { up: 0.66, half_width: 0.58 },
            { up: 1.1, half_width: 0.47 },
            { up: 1.5, half_width: 0.36 },
            { up: 1.84, half_width: 0.25 },
        ],
    },
    mizzen: {
        along: -0.6,
        top: 1.58,
        yards: [
            { up: 0.92, half_width: 0.36 },
            { up: 1.2, half_width: 0.27 },
            { up: 1.42, half_width: 0.19 },
        ],
    },
};

export function ship_point(along: number, up: number): Point {
    return [
        ship_centre_x - along * hull_half_length * ship_scale,
        waterline - up * hull_half_length * ship_scale,
    ];
}

export function sheer(along: number): number {
    const stern_rise = along < 0 ? 0.03 * along * along : 0;
    return 0.2 + 0.07 * along * along + stern_rise;
}

export function deck_point(along: number, above = 0): Point {
    return ship_point(along, sheer(along) + above);
}

export function bowsprit_point(along: number): Point {
    const share = (along - bowsprit_heel) / (bowsprit_tip - bowsprit_heel);
    return ship_point(
        along,
        bowsprit_heel_up + (bowsprit_tip_up - bowsprit_heel_up) * share,
    );
}

export const bowsprit_span = { heel: bowsprit_heel, tip: bowsprit_tip };

export function yard_ends(mast: MastSpec, yard: YardSpec): [Point, Point] {
    const reach = yard.half_width * 0.78;
    return [
        ship_point(mast.along + reach, yard.up - yard.half_width * 0.1),
        ship_point(mast.along - reach, yard.up + yard.half_width * 0.06),
    ];
}

export function channel_points(mast: MastSpec): Point[] {
    return Array.from({ length: 5 }, (_, index) => {
        const along = mast.along - 0.05 - index * 0.05;
        return ship_point(along, sheer(along) * 0.9);
    });
}

export function steps(count: number): number[] {
    return Array.from({ length: count + 1 }, (_, index) => index / count);
}
