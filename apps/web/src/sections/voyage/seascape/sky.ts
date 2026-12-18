import type { Pencil } from "@/components/sketch/pencil";
import type { Drawing, Point } from "@/components/sketch/sketch_geometry";
import { horizon } from "../voyage_space";

type CloudSpec = { x: number; base: number; width: number; height: number };

const clouds: CloudSpec[] = [
    { x: 900, base: horizon - 30, width: 250, height: 26 },
    { x: 1500, base: horizon - 62, width: 230, height: 24 },
    { x: 1080, base: 150, width: 300, height: 30 },
    { x: 1420, base: 104, width: 240, height: 22 },
    { x: 820, base: 214, width: 170, height: 16 },
    { x: 1290, base: 232, width: 200, height: 18 },
];

export class Sky {
    private readonly pencil: Pencil;

    constructor(pencil: Pencil) {
        this.pencil = pencil;
    }

    draw(): Drawing[] {
        return [
            ...clouds.flatMap((cloud) => this.cloud(cloud)),
            ...this.wisps(),
            this.birds(),
        ];
    }

    private cloud({ x, base, width, height }: CloudSpec): Drawing[] {
        const random = this.pencil.random;
        const crests: string[] = [];
        const shading: string[] = [];
        const lobes = Math.round(width / 46);
        for (let index = 0; index < lobes; index++) {
            const share = (index + 0.5) / lobes;
            const centre =
                x - width / 2 + width * share + random.between(-10, 10);
            const span = width * random.between(0.2, 0.36);
            const swell = Math.sin(share * Math.PI);
            const rise =
                height * (0.35 + swell * 0.65) * random.between(0.7, 1);
            const foot = base - height * swell * random.between(0, 0.35);
            const arc: Point[] = [
                [centre - span / 2, foot],
                [centre - span * 0.3, foot - rise * 0.62],
                [centre - span * 0.04, foot - rise],
                [centre + span * 0.26, foot - rise * 0.7],
                [centre + span / 2, foot - rise * 0.1],
            ];
            const kept = random.next() < 0.5 ? arc.slice(0, 4) : arc.slice(1);
            crests.push(
                this.pencil.line(kept, {
                    smooth: true,
                    passes: 1,
                    amplitude: 0.5,
                }),
            );
            const belly: Point[] = [
                [centre - span * 0.42, foot],
                [centre - span * 0.1, foot - rise * 0.42],
                [centre + span * 0.3, foot - rise * 0.36],
                [centre + span * 0.5, foot],
            ];
            shading.push(
                this.pencil.hatch(belly, {
                    angle: 4,
                    spacing: 2.6,
                    gap: 0.4,
                    bend: 0.7,
                }),
            );
        }
        const streaks = Array.from({ length: 7 }, (_, index) => {
            const y = base + 1 + index * 2.2 + random.between(-0.6, 0.6);
            const reach = width * random.between(0.2, 0.5) * (1 - index / 12);
            const centre = x + random.between(-width * 0.2, width * 0.2);
            return this.pencil.line(
                [
                    [centre - reach, y],
                    [centre, y + random.between(-1, 1)],
                    [centre + reach, y + random.between(-0.5, 0.5)],
                ],
                { smooth: true, passes: 1, amplitude: 0.5 },
            );
        });
        return [
            this.pencil.lines("soft", ...crests),
            this.pencil.lines("hatch", ...shading, ...streaks),
        ];
    }

    private wisps(): Drawing[] {
        const random = this.pencil.random;
        const strokes = Array.from({ length: 26 }, () => {
            const x = random.between(760, 1560);
            const y = random.between(40, 300);
            const length = random.between(80, 260);
            return this.pencil.line(
                [
                    [x, y],
                    [x + length * 0.5, y + random.between(-4, 4)],
                    [x + length, y + random.between(-3, 3)],
                ],
                { passes: 1, amplitude: 0.7, smooth: true },
            );
        });
        return [this.pencil.lines("hatch", ...strokes)];
    }

    private birds(): Drawing {
        const random = this.pencil.random;
        const flock = Array.from({ length: 9 }, () => {
            const x = random.between(800, 1100);
            const y = random.between(150, 290);
            const span = random.between(4, 9);
            return this.pencil.line(
                [
                    [x - span, y - span * 0.4],
                    [x - span * 0.4, y - span * 0.5],
                    [x, y],
                    [x + span * 0.5, y - span * 0.55],
                    [x + span, y - span * 0.3],
                ],
                { passes: 1, amplitude: 0.2, smooth: true },
            );
        });
        return this.pencil.lines("line", ...flock);
    }
}
