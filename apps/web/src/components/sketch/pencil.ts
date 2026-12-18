import { SeededRandom } from "./seeded_random";
import {
    bounds_of,
    catmull_rom,
    point_in_polygon,
    resample,
    round,
    to_path,
    type Drawing,
    type Point,
    type Stroke,
    type Tone,
} from "./sketch_geometry";

export type LineOptions = {
    passes?: number;
    amplitude?: number;
    closed?: boolean;
    smooth?: boolean;
    reach?: number;
};

export type HatchOptions = {
    angle?: number;
    spacing?: number;
    gap?: number;
    trim?: number;
    bend?: number;
};

export type HatchLayer = HatchOptions & { tone: Tone; region?: Point[] };

export type GrainOptions = { density?: number; size?: number };

export type ShapeOptions = {
    smooth?: boolean;
    fill?: boolean;
    outline?: Tone | false;
    passes?: number;
    amplitude?: number;
    hatches?: HatchLayer[];
    grain_tone?: Tone;
    grain_density?: number;
    grain_size?: number;
};

export class Pencil {
    readonly random: SeededRandom;

    constructor(seed: number) {
        this.random = new SeededRandom(seed);
    }

    line(points: Point[], options: LineOptions = {}): string {
        const {
            passes = 2,
            amplitude = 1.1,
            closed = false,
            smooth = false,
            reach = 4,
        } = options;
        if (points.length < 2) {
            return "";
        }
        const base = smooth
            ? catmull_rom(points, closed)
            : closed
              ? [...points, points[0]!]
              : points;
        return Array.from({ length: passes }, (_, pass) => {
            const shaped = pass === 0 ? base : this.extend_ends(base, reach);
            return to_path(
                this.wobble(shaped, amplitude * (pass === 0 ? 1 : 1.6)),
            );
        }).join("");
    }

    rule(from: Point, to: Point, amplitude = 0.5): string {
        return this.line([from, to], { passes: 1, amplitude, reach: 2 });
    }

    hatch(polygon: Point[], options: HatchOptions = {}): string {
        const {
            angle = 45,
            spacing = 5,
            gap = 0.1,
            trim = 2,
            bend = 0.8,
        } = options;
        const radians = (angle * Math.PI) / 180;
        const cos = Math.cos(radians);
        const sin = Math.sin(radians);
        const rotate = ([x, y]: Point): Point => [
            x * cos + y * sin,
            -x * sin + y * cos,
        ];
        const unrotate = ([x, y]: Point): Point => [
            x * cos - y * sin,
            x * sin + y * cos,
        ];
        const turned = polygon.map(rotate);
        const { min_y, max_y } = bounds_of(turned);
        const found: string[] = [];
        for (
            let y = min_y + spacing * this.random.next();
            y < max_y;
            y += spacing * this.random.between(0.75, 1.25)
        ) {
            const crossings: number[] = [];
            for (let index = 0; index < turned.length; index++) {
                const [ax, ay] = turned[index]!;
                const [bx, by] = turned[(index + 1) % turned.length]!;
                if (ay > y !== by > y) {
                    crossings.push(ax + ((y - ay) / (by - ay)) * (bx - ax));
                }
            }
            crossings.sort((a, b) => a - b);
            for (let index = 0; index + 1 < crossings.length; index += 2) {
                if (this.random.next() < gap) {
                    continue;
                }
                const start = crossings[index]! + this.random.between(0, trim);
                const end =
                    crossings[index + 1]! - this.random.between(0, trim);
                if (end - start < 3) {
                    continue;
                }
                const middle = (start + end) / 2;
                const sag = this.random.between(-bend, bend);
                const from = unrotate([
                    start,
                    y + this.random.between(-0.6, 0.6),
                ]);
                const via = unrotate([middle, y + sag]);
                const to = unrotate([end, y + this.random.between(-0.6, 0.6)]);
                found.push(
                    `M${round(from[0])} ${round(from[1])}Q${round(via[0])} ${round(via[1])} ${round(to[0])} ${round(to[1])}`,
                );
            }
        }
        return found.join("");
    }

    grain(polygon: Point[], options: GrainOptions = {}): string {
        const { density = 1, size = 5 } = options;
        const { min_x, max_x, min_y, max_y } = bounds_of(polygon);
        const count = Math.round(
            ((max_x - min_x) * (max_y - min_y) * density) / 220,
        );
        return this.scatter_inside(polygon, count)
            .map(([x, y]) => {
                const angle = this.random.next() * Math.PI * 2;
                const length = size * this.random.between(0.4, 1.2);
                const ex = x + Math.cos(angle) * length;
                const ey = y + Math.sin(angle) * length;
                const cx =
                    (x + ex) / 2 + this.random.between(-size, size) * 0.5;
                const cy =
                    (y + ey) / 2 + this.random.between(-size, size) * 0.5;
                return `M${round(x)} ${round(y)}Q${round(cx)} ${round(cy)} ${round(ex)} ${round(ey)}`;
            })
            .join("");
    }

    scatter_inside(polygon: Point[], count: number): Point[] {
        const { min_x, max_x, min_y, max_y } = bounds_of(polygon);
        const found: Point[] = [];
        for (
            let attempt = 0;
            found.length < count && attempt < count * 8;
            attempt++
        ) {
            const candidate: Point = [
                this.random.between(min_x, max_x),
                this.random.between(min_y, max_y),
            ];
            if (point_in_polygon(candidate, polygon)) {
                found.push(candidate);
            }
        }
        return found;
    }

    shape(points: Point[], options: ShapeOptions = {}): Drawing {
        const {
            smooth = false,
            fill = true,
            outline = "line",
            passes = 2,
            amplitude = 1.1,
            hatches = [],
            grain_tone,
            grain_density = 1,
            grain_size = 5,
        } = options;
        const contour = smooth ? catmull_rom(points, true) : points;
        const strokes: Stroke[] = hatches.map((layer) => ({
            tone: layer.tone,
            d: this.hatch(layer.region ?? contour, {
                angle: layer.angle,
                spacing: layer.spacing,
                gap: layer.gap ?? 0.08,
                bend: layer.bend ?? 0.8,
                trim: layer.trim ?? 2,
            }),
        }));
        if (grain_tone) {
            strokes.push({
                tone: grain_tone,
                d: this.grain(contour, {
                    density: grain_density,
                    size: grain_size,
                }),
            });
        }
        if (outline) {
            strokes.push({
                tone: outline,
                d: this.line(points, {
                    closed: true,
                    smooth,
                    passes,
                    amplitude,
                }),
            });
        }
        return { fill: fill ? to_path(contour, true) : undefined, strokes };
    }

    lines(tone: Tone, ...paths: string[]): Drawing {
        return { strokes: [{ tone, d: paths.join("") }] };
    }

    scribble(centre: Point, radius: number): string {
        const loops = Array.from({ length: 7 }, (_, index): Point => {
            const angle =
                (index / 7) * Math.PI * 2 + this.random.between(-0.4, 0.4);
            const reach = radius * this.random.between(0.6, 1.15);
            return [
                centre[0] + Math.cos(angle) * reach,
                centre[1] + Math.sin(angle) * reach * 0.75,
            ];
        });
        return this.line(loops, {
            closed: true,
            smooth: true,
            passes: 2,
            amplitude: 0.5,
        });
    }

    private wobble(points: Point[], amplitude: number, spacing = 10): Point[] {
        const dense = resample(points, spacing);
        const phase_a = this.random.next() * Math.PI * 2;
        const phase_b = this.random.next() * Math.PI * 2;
        const frequency = this.random.between(0.15, 0.35);
        return dense.map(([x, y], index, all): Point => {
            const [px, py] = all[Math.max(index - 1, 0)]!;
            const [nx, ny] = all[Math.min(index + 1, all.length - 1)]!;
            const length = Math.hypot(nx - px, ny - py) || 1;
            const normal_x = -(ny - py) / length;
            const normal_y = (nx - px) / length;
            const offset =
                amplitude *
                (0.6 * Math.sin(index * frequency + phase_a) +
                    0.4 * Math.sin(index * frequency * 2.3 + phase_b) +
                    0.35 * (this.random.next() - 0.5));
            return [x + normal_x * offset, y + normal_y * offset];
        });
    }

    private extend_ends(points: Point[], reach: number): Point[] {
        if (points.length < 2) {
            return points;
        }
        const stretch = (from: Point, toward: Point, amount: number): Point => {
            const length =
                Math.hypot(from[0] - toward[0], from[1] - toward[1]) || 1;
            return [
                from[0] + ((from[0] - toward[0]) / length) * amount,
                from[1] + ((from[1] - toward[1]) / length) * amount,
            ];
        };
        const last = points.length - 1;
        return [
            stretch(
                points[0]!,
                points[1]!,
                this.random.between(-reach * 0.4, reach),
            ),
            ...points.slice(1, last),
            stretch(
                points[last]!,
                points[last - 1]!,
                this.random.between(-reach * 0.4, reach),
            ),
        ];
    }
}
