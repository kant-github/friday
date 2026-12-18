import { expect, test } from "bun:test";
import { flag_waves } from "./flag_wave";

const first_point = (path: string) => path.slice(0, path.indexOf("L"));

test("the flag moves over time but stays tied at the hoist", () => {
    for (const flag of flag_waves) {
        const early = flag.frame_at(0.2);
        const later = flag.frame_at(1.7);
        expect(later.cloth).not.toBe(early.cloth);
        expect(first_point(later.cloth)).toBe(first_point(early.cloth));
    }
});

test("flag frames never hold broken numbers", () => {
    for (const flag of flag_waves) {
        for (let seconds = 0; seconds < 30; seconds += 0.37) {
            const frame = flag.frame_at(seconds);
            expect(frame.cloth + frame.folds).not.toContain("NaN");
            expect(frame.cloth.endsWith("Z")).toBe(true);
        }
    }
});
