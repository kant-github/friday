import { expect, test } from "bun:test";
import { build_voyage_drawing } from "./voyage_drawing";
import { scene_width } from "./voyage_space";

const all_paths = () =>
    build_voyage_drawing()
        .flatMap((drawing) => [
            drawing.fill ?? "",
            ...drawing.strokes.map((stroke) => stroke.d),
        ])
        .join("");

test("the drawing is the same every time", () => {
    expect(all_paths()).toBe(all_paths());
});

test("the drawing is rich and has no broken numbers", () => {
    const paths = all_paths();
    expect(paths).not.toContain("NaN");
    expect(paths).not.toContain("Infinity");
    expect(paths.split("M").length).toBeGreaterThan(4000);
    expect(paths.length).toBeLessThan(900_000);
});

test("water reaches both edges of the scene", () => {
    const xs = [...all_paths().matchAll(/[ML](-?[\d.]+) /g)].map((match) =>
        Number(match[1]),
    );
    expect(Math.min(...xs)).toBeLessThan(0);
    expect(Math.max(...xs)).toBeGreaterThan(scene_width);
});
