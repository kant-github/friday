export type Point = [x: number, y: number];

export type Tone =
    "ink" | "line" | "soft" | "hatch" | "shade" | "dark" | "grain";

export type Stroke = { tone: Tone; d: string };

export type Drawing = { fill?: string; strokes: Stroke[] };

export type Bounds = {
    min_x: number;
    max_x: number;
    min_y: number;
    max_y: number;
};

export const round = (value: number) => Math.round(value * 10) / 10;

export function to_path(points: Point[], closed = false): string {
    if (points.length === 0) {
        return "";
    }
    const [first, ...rest] = points as [Point, ...Point[]];
    const body = rest.map(([x, y]) => `L${round(x)} ${round(y)}`).join("");
    return `M${round(first[0])} ${round(first[1])}${body}${closed ? "Z" : ""}`;
}

export function catmull_rom(
    points: Point[],
    closed: boolean,
    samples = 6,
): Point[] {
    const count = points.length;
    if (count < 3) {
        return points;
    }
    const at = (index: number): Point =>
        closed
            ? points[(index + count) % count]!
            : points[Math.min(Math.max(index, 0), count - 1)]!;
    const segments = closed ? count : count - 1;
    const curve: Point[] = [];
    for (let index = 0; index < segments; index++) {
        const [p0, p1, p2, p3] = [
            at(index - 1),
            at(index),
            at(index + 1),
            at(index + 2),
        ];
        for (let step = 0; step < samples; step++) {
            const t = step / samples;
            const t2 = t * t;
            const t3 = t2 * t;
            const blend = (a: number, b: number, c: number, d: number) =>
                0.5 *
                (2 * b +
                    (-a + c) * t +
                    (2 * a - 5 * b + 4 * c - d) * t2 +
                    (-a + 3 * b - 3 * c + d) * t3);
            curve.push([
                blend(p0[0], p1[0], p2[0], p3[0]),
                blend(p0[1], p1[1], p2[1], p3[1]),
            ]);
        }
    }
    if (!closed) {
        curve.push(points[count - 1]!);
    }
    return curve;
}

export function resample(points: Point[], spacing: number): Point[] {
    const result: Point[] = [points[0]!];
    for (let index = 1; index < points.length; index++) {
        const [ax, ay] = points[index - 1]!;
        const [bx, by] = points[index]!;
        const pieces = Math.max(
            1,
            Math.round(Math.hypot(bx - ax, by - ay) / spacing),
        );
        for (let piece = 1; piece <= pieces; piece++) {
            const t = piece / pieces;
            result.push([ax + (bx - ax) * t, ay + (by - ay) * t]);
        }
    }
    return result;
}

export function point_in_polygon([x, y]: Point, polygon: Point[]): boolean {
    let inside = false;
    for (
        let index = 0, previous = polygon.length - 1;
        index < polygon.length;
        previous = index++
    ) {
        const [xi, yi] = polygon[index]!;
        const [xj, yj] = polygon[previous]!;
        if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) {
            inside = !inside;
        }
    }
    return inside;
}

export function bounds_of(polygon: Point[]): Bounds {
    const xs = polygon.map(([x]) => x);
    const ys = polygon.map(([, y]) => y);
    return {
        min_x: Math.min(...xs),
        max_x: Math.max(...xs),
        min_y: Math.min(...ys),
        max_y: Math.max(...ys),
    };
}

export function lerp(a: Point, b: Point, t: number): Point {
    return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
}

export function band(
    from: Point,
    to: Point,
    width: number,
    end_width = width,
): Point[] {
    const length = Math.hypot(to[0] - from[0], to[1] - from[1]) || 1;
    const nx = -(to[1] - from[1]) / length;
    const ny = (to[0] - from[0]) / length;
    return [
        [from[0] + (nx * width) / 2, from[1] + (ny * width) / 2],
        [to[0] + (nx * end_width) / 2, to[1] + (ny * end_width) / 2],
        [to[0] - (nx * end_width) / 2, to[1] - (ny * end_width) / 2],
        [from[0] - (nx * width) / 2, from[1] - (ny * width) / 2],
    ];
}

export function ellipse(
    cx: number,
    cy: number,
    rx: number,
    ry: number,
    count = 28,
): Point[] {
    return Array.from({ length: count }, (_, index): Point => {
        const angle = (index / count) * Math.PI * 2;
        return [cx + Math.cos(angle) * rx, cy + Math.sin(angle) * ry];
    });
}
