import { expect, test } from "bun:test";
import { Pencil } from "./pencil";
import { point_in_polygon, type Point } from "./sketch_geometry";

const square: Point[] = [
    [0, 0],
    [100, 0],
    [100, 100],
    [0, 100],
];

test("same seed gives the same line", () => {
    const a = new Pencil(7).line([
        [0, 0],
        [200, 40],
    ]);
    const b = new Pencil(7).line([
        [0, 0],
        [200, 40],
    ]);
    expect(a).toBe(b);
    expect(
        new Pencil(8).line([
            [0, 0],
            [200, 40],
        ]),
    ).not.toBe(a);
});

test("hatch lines start inside the shape", () => {
    const d = new Pencil(3).hatch(square, { angle: 30, spacing: 6 });
    const starts = [...d.matchAll(/M(-?[\d.]+) (-?[\d.]+)/g)].map(
        (match): Point => [Number(match[1]), Number(match[2])],
    );
    expect(starts.length).toBeGreaterThan(5);
    for (const [x, y] of starts) {
        expect(
            point_in_polygon(
                [Math.min(99, Math.max(1, x)), Math.min(99, Math.max(1, y))],
                square,
            ),
        ).toBe(true);
        expect(x).toBeGreaterThan(-3);
        expect(x).toBeLessThan(103);
    }
});

test("shape gives a fill and an outline stroke", () => {
    const drawing = new Pencil(1).shape(square, {
        outline: "ink",
        hatches: [{ tone: "shade", angle: 45, spacing: 5 }],
    });
    expect(drawing.fill?.endsWith("Z")).toBe(true);
    expect(drawing.strokes.map((stroke) => stroke.tone)).toEqual([
        "shade",
        "ink",
    ]);
});

test("paths never hold NaN", () => {
    const pencil = new Pencil(5);
    expect(
        pencil.line([
            [10, 10],
            [10, 10],
        ]),
    ).not.toContain("NaN");
    expect(pencil.rule([0, 0], [0, 0])).not.toContain("NaN");
});
