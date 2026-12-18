import { expect, test } from "bun:test";
import { masts, ship_point } from "./voyage_space";

test("ship_point maps ship units to scene pixels, bow to the left", () => {
    expect(ship_point(0, 0)).toEqual([480, 478]);
    expect(ship_point(1, 0)[0]).toBeCloseTo(261.5, 5);
    expect(ship_point(0, 1)[1]).toBeCloseTo(259.5, 5);
});

test("main mast is the tallest and stays on the canvas", () => {
    expect(masts.main.top).toBeGreaterThan(masts.fore.top);
    expect(masts.fore.top).toBeGreaterThan(masts.mizzen.top);
    expect(ship_point(masts.main.along, masts.main.top)[1]).toBeGreaterThan(20);
});
