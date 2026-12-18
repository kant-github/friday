import {
    catmull_rom,
    to_path,
    type Point,
} from "@/components/sketch/sketch_geometry";
import { masts, ship_point, steps } from "../voyage_space";
import { spanker } from "./sails";

export type FlagSpec = {
    hoist: Point;
    length: number;
    hoist_height: number;
    tip_height: number;
    amplitude: number;
    ripples: number;
    speed: number;
    phase: number;
};

export type FlagFrame = { cloth: string; folds: string };

const sample_count = 16;
const fold_marks = [0.3, 0.52, 0.74];
const full_turn = Math.PI * 2;

export class FlagWave {
    private readonly spec: FlagSpec;

    constructor(spec: FlagSpec) {
        this.spec = spec;
    }

    frame_at(seconds: number): FlagFrame {
        const gust = this.gust_at(seconds);
        const shares = steps(sample_count);
        const top = shares.map((share) =>
            this.edge_point(share, seconds, gust, 0),
        );
        const bottom = shares.map((share) =>
            this.edge_point(share, seconds, gust, 1),
        );
        const cloth = to_path(
            [
                ...catmull_rom(top, false, 3),
                ...catmull_rom(bottom, false, 3).reverse(),
            ],
            true,
        );
        const folds = fold_marks
            .map((mark) => {
                const index = Math.round(mark * sample_count);
                const from = top[index]!;
                const to = bottom[index]!;
                const lean = (to[1] - from[1]) * 0.12;
                return to_path([
                    [from[0] + lean, from[1] + 0.8],
                    [to[0] - lean, to[1] - 0.8],
                ]);
            })
            .join("");
        return { cloth, folds };
    }

    staff(): string {
        const { hoist, hoist_height } = this.spec;
        return to_path([
            [hoist[0], hoist[1] - 2],
            [hoist[0], hoist[1] + hoist_height + 2],
        ]);
    }

    private gust_at(seconds: number): number {
        const { phase } = this.spec;
        return (
            0.8 +
            0.16 * Math.sin(seconds * 0.7 + phase) +
            0.08 * Math.sin(seconds * 1.9 + phase * 2.3)
        );
    }

    private edge_point(
        share: number,
        seconds: number,
        gust: number,
        edge: 0 | 1,
    ): Point {
        const { hoist, length, hoist_height, tip_height } = this.spec;
        const { amplitude, ripples, speed, phase } = this.spec;
        const lag = edge * 0.45;
        const travel = full_turn * (ripples * share - speed * seconds);
        const wave =
            Math.sin(travel + phase - lag) +
            0.32 * Math.sin(travel * 1.9 + phase * 2 - lag * 1.6);
        const grip = Math.pow(share, 0.85);
        const lift = amplitude * grip * gust * wave;
        const droop = length * 0.16 * share * share * (1.25 - gust);
        const drop =
            (hoist_height + (tip_height - hoist_height) * share) * edge;
        const reach = length * share * (0.95 + 0.05 * gust);
        const tuck = Math.abs(lift) * 0.12;
        return [hoist[0] - reach + tuck, hoist[1] + droop + lift + drop];
    }
}

function masthead(along: number, top: number): Point {
    const [x, y] = ship_point(along, top);
    return [x, y - 3];
}

export const flag_waves: FlagWave[] = [
    new FlagWave({
        hoist: masthead(masts.main.along, masts.main.top),
        length: 86,
        hoist_height: 9,
        tip_height: 1,
        amplitude: 5.5,
        ripples: 1.5,
        speed: 0.95,
        phase: 0.4,
    }),
    new FlagWave({
        hoist: masthead(masts.fore.along, masts.fore.top),
        length: 44,
        hoist_height: 7,
        tip_height: 1,
        amplitude: 3.6,
        ripples: 1.3,
        speed: 1.1,
        phase: 2.1,
    }),
    new FlagWave({
        hoist: masthead(masts.mizzen.along, masts.mizzen.top),
        length: 40,
        hoist_height: 7,
        tip_height: 1,
        amplitude: 3.4,
        ripples: 1.3,
        speed: 1.05,
        phase: 3.7,
    }),
    new FlagWave({
        hoist: [spanker.peak[0] + 1, spanker.peak[1] - 22],
        length: 38,
        hoist_height: 20,
        tip_height: 19,
        amplitude: 3.2,
        ripples: 1.25,
        speed: 0.9,
        phase: 5.2,
    }),
];
