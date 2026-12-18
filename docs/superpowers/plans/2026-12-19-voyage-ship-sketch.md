# Voyage Ship Sketch Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a full-width pencil sketch of a three-masted ship at sea to the Friday landing page, below the FAQ and above the footer.

**Architecture:** Port the small sketch engine from TryMatcha (`/Users/rishikant/utility/trymatcha/apps/web/components/redesign/sketch/`) into Friday as classes. Write a new ship scene as pure drawing functions that return `Drawing[]`. One SVG component renders the drawings, and a mask wipe reveals it on scroll.

**Tech Stack:** Next.js 16, React 19, Tailwind 4, `motion`, `bun test`.

**Spec:** `docs/superpowers/specs/2026-12-19-voyage-ship-sketch-design.md`

## Global Constraints

- All code lives in `apps/web`. Run commands from `apps/web`.
- snake_case for files, variables, functions and props. PascalCase for components, classes and types.
- Class-based code where state and behavior belong together. No code comments.
- Drawing must always give the same result for the same seed. No `Math.random`, no `Date`.
- Scene size is 1600 × 620. Horizon y = 372. Waterline at the ship y = 452.
- Ship centre x = 430 (about 27% of width). Nothing of the ship left of x = 110 or right of x = 800.
- No text or buttons in the scene. No looping motion.
- Reduced motion: no wipe, scene shown at once.
- Read `apps/web/AGENTS.md` first: this Next.js version differs from older ones. Check `node_modules/next/dist/docs/` before using `next/dynamic`.
- Owner preferences: do not run typecheck, lint, build or a browser preview unless the owner asks. Do not commit unless the owner asks. `bun test` on the new test files and the scratch render in Task 7 are part of this plan.

## Review Focus

1. Server and client render different path strings (hydration warning). Expected: identical output, because the drawing is built once at module load from a fixed seed. Pinned in Task 1 and Task 6 tests.
2. Very wide screens (2560px and up). Expected: the scene still reaches both edges and lines stay thin, not fat. Pinned by `vector-effect` choice in Task 2 and the visual check in Task 7.
3. Phones (390px). Expected: the ship stays fully in view and large. Pinned by the visual check in Task 7.
4. Reduced motion. Expected: scene is visible with no animation. Pinned in Task 2.
5. A drawing function returns `NaN` in a path (for example a zero-length line). Expected: no broken paths. Pinned by the "no NaN" test in Task 6.

---

## File Map

| File | Job |
| --- | --- |
| `src/components/sketch/seeded_random.ts` | `SeededRandom` class |
| `src/components/sketch/sketch_geometry.ts` | types and pure point helpers |
| `src/components/sketch/pencil.ts` | `Pencil` class: line, hatch, grain, shape |
| `src/components/sketch/sketch_layer.tsx` | renders `Drawing[]` as SVG paths |
| `src/components/sketch/sketch_wipe.tsx` | scroll mask wipe |
| `src/sections/voyage/voyage_space.ts` | scene numbers and the `ship_point` helper |
| `src/sections/voyage/ship/hull.ts` | hull, planks, gun ports, stern, bow carving |
| `src/sections/voyage/ship/masts.ts` | three masts, tops, yards |
| `src/sections/voyage/ship/sails.ts` | square sails, jibs, spanker |
| `src/sections/voyage/ship/rigging.ts` | stays, shrouds with ratlines, braces, bowsprit |
| `src/sections/voyage/seascape/water.ts` | waves, bow wave, reflection |
| `src/sections/voyage/seascape/island.ts` | island, trees, rocks, far headland |
| `src/sections/voyage/seascape/sky.ts` | clouds, birds |
| `src/sections/voyage/voyage_drawing.ts` | back-to-front order |
| `src/sections/voyage/voyage_sketch.tsx` | the SVG |
| `src/sections/voyage/voyage_section.tsx` | the section wrapper |
| `src/app/page.tsx` | mount the section |

---

### Task 1: Sketch engine

**Files:**
- Create: `src/components/sketch/seeded_random.ts`, `src/components/sketch/sketch_geometry.ts`, `src/components/sketch/pencil.ts`
- Test: `src/components/sketch/pencil.test.ts`

**Interfaces:**
- Produces:

```ts
export class SeededRandom {
    constructor(seed: number);
    next(): number;
    between(min: number, max: number): number;
}

export type Point = [x: number, y: number];
export type Tone = "ink" | "line" | "soft" | "hatch" | "shade" | "dark" | "grain";
export type Stroke = { tone: Tone; d: string };
export type Drawing = { fill?: string; strokes: Stroke[] };
export function to_path(points: Point[], closed?: boolean): string;
export function catmull_rom(points: Point[], closed: boolean, samples?: number): Point[];
export function lerp(a: Point, b: Point, t: number): Point;
export function band(from: Point, to: Point, width: number, end_width?: number): Point[];
export function ellipse(cx: number, cy: number, rx: number, ry: number, count?: number): Point[];
export function point_in_polygon(point: Point, polygon: Point[]): boolean;

export type LineOptions = { passes?: number; amplitude?: number; closed?: boolean; smooth?: boolean; reach?: number };
export type HatchOptions = { angle?: number; spacing?: number; gap?: number; trim?: number; bend?: number };
export type HatchLayer = HatchOptions & { tone: Tone; region?: Point[] };
export type ShapeOptions = { smooth?: boolean; fill?: boolean; outline?: Tone | false; passes?: number; hatches?: HatchLayer[]; grain_tone?: Tone; grain_density?: number; grain_size?: number };

export class Pencil {
    readonly random: SeededRandom;
    constructor(seed: number);
    line(points: Point[], options?: LineOptions): string;
    rule(from: Point, to: Point, amplitude?: number): string;
    hatch(polygon: Point[], options?: HatchOptions): string;
    grain(polygon: Point[], options?: { density?: number; size?: number }): string;
    shape(points: Point[], options?: ShapeOptions): Drawing;
    lines(tone: Tone, ...paths: string[]): Drawing;
    scribble(centre: Point, radius: number): string;
}
```

- [ ] **Step 1: Write the failing tests** in `pencil.test.ts`

```ts
import { expect, test } from "bun:test";
import { Pencil } from "./pencil";
import { point_in_polygon, type Point } from "./sketch_geometry";

const square: Point[] = [[0, 0], [100, 0], [100, 100], [0, 100]];

test("same seed gives the same line", () => {
    const a = new Pencil(7).line([[0, 0], [200, 40]]);
    const b = new Pencil(7).line([[0, 0], [200, 40]]);
    expect(a).toBe(b);
    expect(new Pencil(8).line([[0, 0], [200, 40]])).not.toBe(a);
});

test("hatch lines start inside the shape", () => {
    const d = new Pencil(3).hatch(square, { angle: 30, spacing: 6 });
    const starts = [...d.matchAll(/M(-?[\d.]+) (-?[\d.]+)/g)].map(
        (match): Point => [Number(match[1]), Number(match[2])],
    );
    expect(starts.length).toBeGreaterThan(5);
    for (const [x, y] of starts) {
        expect(point_in_polygon([Math.min(99, Math.max(1, x)), Math.min(99, Math.max(1, y))], square)).toBe(true);
        expect(x).toBeGreaterThan(-3);
        expect(x).toBeLessThan(103);
    }
});

test("shape gives a fill and an outline stroke", () => {
    const drawing = new Pencil(1).shape(square, { outline: "ink", hatches: [{ tone: "shade", angle: 45, spacing: 5 }] });
    expect(drawing.fill?.endsWith("Z")).toBe(true);
    expect(drawing.strokes.map((stroke) => stroke.tone)).toEqual(["shade", "ink"]);
});

test("paths never hold NaN", () => {
    const pencil = new Pencil(5);
    expect(pencil.line([[10, 10], [10, 10]])).not.toContain("NaN");
    expect(pencil.rule([0, 0], [0, 0])).not.toContain("NaN");
});
```

- [ ] **Step 2: Run** `bun test src/components/sketch` — expected: FAIL, module not found.

- [ ] **Step 3: Port the engine.** Source files: TryMatcha `lib/seededRandom.ts`, `components/redesign/sketch/sketch.ts`, `components/redesign/sketch/shape.ts`. Keep the math exactly. Changes:
  - `seededRandom(seed)` becomes class `SeededRandom` with the state as a private field.
  - Every function that took `random` as an argument (`wobble`, `extendEnds`, `pencilLine`, `hatch`, `grain`, `scatterInside`, `shape`) becomes a method of `Pencil` and uses `this.random`. `pencilLine` is renamed `line`. `lines` moves onto `Pencil` too.
  - `rule(from, to, amplitude = 0.5)` is `line([from, to], { passes: 1, amplitude, reach: 2 })`.
  - `scribble` comes from TryMatcha `bridgeLandscape.ts` (7 loop points, closed, smooth, 2 passes, amplitude 0.5).
  - Pure helpers with no randomness stay as plain functions in `sketch_geometry.ts`.
  - Leave out `crack`, `offsetPolygon`, `edgeShade`: nothing here uses them.

- [ ] **Step 4: Run** `bun test src/components/sketch` — expected: 4 pass.

---

### Task 2: Sketch layer and wipe

**Files:**
- Create: `src/components/sketch/sketch_layer.tsx`, `src/components/sketch/sketch_wipe.tsx`

**Interfaces:**
- Consumes: `Drawing`, `Tone` from Task 1. `usePrefersReducedMotion` from `@/components/motion/use_prefers_reduced_motion`. `cn` from `@/lib/utils`.
- Produces:

```ts
export function SketchLayer(props: { drawings: Drawing[] }): ReactNode;
export function SketchWipe(props: {
    shown: boolean;
    seconds?: number;
    label: string;
    class_name?: string;
    style?: CSSProperties;
    children: ReactNode;
}): ReactNode;
```

- [ ] **Step 1: Write `SketchLayer`.** Port TryMatcha `SketchLayer.tsx`. Same tone table:

| tone | width | opacity |
| --- | --- | --- |
| ink | 1.7 | 0.86 |
| line | 1.15 | 0.68 |
| soft | 0.9 | 0.42 |
| hatch | 0.7 | 0.3 |
| shade | 0.8 | 0.5 |
| dark | 0.85 | 0.72 |
| grain | 0.65 | 0.28 |

  Fill paths use `fill-[var(--sketch-ground,var(--color-page))]`. Stroke paths get `vectorEffect="non-scaling-stroke"` so lines stay pencil-thin on very wide screens.

- [ ] **Step 2: Write `SketchWipe`.** Port TryMatcha `components/how/SketchWipe.tsx`. `"use client"`. Mask classes: `[mask-image:linear-gradient(90deg,black_45%,transparent_55%)] [mask-size:260%_100%]`. Animate `maskPosition` from `100% 0%` to `0% 0%` with ease `[0.45, 0, 0.2, 1]`, default `seconds = 2.4`. When reduced motion is on, duration is 0. Wrapper has `role="img"` and `aria-label={label}`. Use `motion` from `motion/react`, the same import style as `src/components/layout/footer_reveal.tsx`.

---

### Task 3: Scene space and hull

**Files:**
- Create: `src/sections/voyage/voyage_space.ts`, `src/sections/voyage/ship/hull.ts`
- Test: `src/sections/voyage/voyage_space.test.ts`

**Interfaces:**
- Produces:

```ts
export const scene_width = 1600;
export const scene_height = 620;
export const horizon = 372;
export const waterline = 452;
export const ship_centre_x = 430;
export const ship_scale = 1;
export function ship_point(along: number, up: number): Point;
export const masts: { fore: MastSpec; main: MastSpec; mizzen: MastSpec };
export type MastSpec = { along: number; top: number; yards: YardSpec[] };
export type YardSpec = { up: number; half_width: number };

export function draw_hull(pencil: Pencil): Drawing[];
```

`ship_point(along, up)` turns ship units into scene pixels. `along` runs from -1 (stern) to 1 (bow tip of the hull), `up` is height above the waterline in hull-lengths. One hull half-length is 190px, so `ship_point(0, 0)` is `[430, 452]`, `ship_point(1, 0)` is `[620, 452]`, and `ship_point(0, 1)` is `[430, 262]`. The ship is seen three-quarters from the port bow, sailing left to right is wrong for the reference: the bow points **left**, so mirror x: `x = ship_centre_x - along * 190`.

Mast table (ship units):

| mast | along | top (up) | yards (up / half_width), bottom to top |
| --- | --- | --- | --- |
| fore | 0.5 | 1.55 | 0.42 / 0.52, 0.80 / 0.42, 1.12 / 0.32, 1.38 / 0.22 |
| main | -0.05 | 1.80 | 0.45 / 0.58, 0.88 / 0.47, 1.25 / 0.36, 1.58 / 0.25 |
| mizzen | -0.6 | 1.35 | 0.75 / 0.36, 1.02 / 0.27, 1.22 / 0.19 |

- [ ] **Step 1: Write the failing test**

```ts
import { expect, test } from "bun:test";
import { masts, ship_point } from "./voyage_space";

test("ship_point maps ship units to scene pixels, bow to the left", () => {
    expect(ship_point(0, 0)).toEqual([430, 452]);
    expect(ship_point(1, 0)).toEqual([240, 452]);
    expect(ship_point(0, 1)).toEqual([430, 262]);
});

test("main mast is the tallest and stays on the canvas", () => {
    expect(masts.main.top).toBeGreaterThan(masts.fore.top);
    expect(masts.fore.top).toBeGreaterThan(masts.mizzen.top);
    expect(ship_point(masts.main.along, masts.main.top)[1]).toBeGreaterThan(40);
});
```

- [ ] **Step 2: Run** `bun test src/sections/voyage` — expected: FAIL, module not found.
- [ ] **Step 3: Write `voyage_space.ts`** with the values above.
- [ ] **Step 4: Run** `bun test src/sections/voyage` — expected: 2 pass.
- [ ] **Step 5: Write `draw_hull`.** Parts, back to front, each as `pencil.shape` or `pencil.lines`:
  1. Hull body: closed smooth polygon. Sheer line (top edge) dips in the middle: up 0.20 at the stern, 0.13 amidships, 0.19 at the bow. Bottom edge is the waterline with a small curve up at the bow. Outline `ink`, 3 passes. Hatch `shade` at 78°, spacing 3 on the lower third (the dark band), hatch `hatch` at 8°, spacing 5 on the rest.
  2. Wale band: the lighter stripe at up 0.07 to 0.12 that holds the gun ports. Two `line` rules along it, following the sheer.
  3. Gun ports: 11 small squares along the wale, evenly spaced from along -0.7 to 0.6. Each a `shape` with `dark` hatch at 45°, spacing 1.6.
  4. Planks: 7 `soft` smooth lines that follow the sheer between waterline and rail.
  5. Stern gallery: at along -1 to -0.82, a raised block up to 0.30 with 3 window squares and a lantern on top (`ink`).
  6. Bow: stem curve from the waterline up to 0.24, with a figurehead scroll (3 small `scribble` loops, `line`) and head rails (2 `line` curves) running back to along 0.75.
  7. Rail and deck furniture: bulwark top line (`ink`), 18 short stanchions, 2 boats on deck as flattened ellipses amidships.
  8. Channels and deadeyes: under each mast a short thick `ink` rule at the rail with 5 tiny circles. Shrouds from Task 5 land here.

---

### Task 4: Masts and sails

**Files:**
- Create: `src/sections/voyage/ship/masts.ts`, `src/sections/voyage/ship/sails.ts`

**Interfaces:**
- Consumes: `ship_point`, `masts`, `MastSpec`, `YardSpec` (Task 3); `Pencil`, `band` (Task 1).
- Produces:

```ts
export function draw_masts(pencil: Pencil): Drawing[];
export function draw_square_sails(pencil: Pencil, mast: MastSpec): Drawing[];
export function draw_fore_and_aft_sails(pencil: Pencil): Drawing[];
export function yard_ends(mast: MastSpec, yard: YardSpec): [Point, Point];
```

`yard_ends` is the one place that knows how yards are angled. Yards are braced round, so they are not flat: the left end (towards the bow) sits lower by `half_width * 0.16`, and the drawn half width is `half_width * 0.78` (foreshortening).

- [ ] **Step 1: Write `draw_masts`.** For each mast: a tapering `band` from the deck (up 0.14) to the top, 9px wide at the foot and 3px at the top, outline `ink`, `shade` hatch at 90°, spacing 1.8 on the right half. A fighting top (small platform, 26px wide) just above the lowest yard, and crosstrees above the second yard. Each yard is a `band` between `yard_ends`, 4px in the middle, outline `ink`. Mast bands: 5 short `soft` rules across each lower mast.
- [ ] **Step 2: Write `draw_square_sails`.** One sail hangs between each yard and the yard below it (the lowest sail, the course, ends at up 0.20 and is drawn half furled: only 60% of its drop). Each sail is a closed smooth polygon: top edge on the yard, sides bowing out by 6% of width, bottom edge curving up in the middle by 10% of height (the belly). Outline `line`, 2 passes. Fill on, so sails hide rigging behind them. Shade: `hatch` at 80°, spacing 4, only in a region covering the right 35% of the sail. Seams: 5 `soft` vertical smooth lines per sail that follow the belly. Reef points: one row of 12 short ticks at 30% height on topsails.
- [ ] **Step 3: Write `draw_fore_and_aft_sails`.** Three jibs: triangles from the bowsprit (Task 5 positions: tack points at along 1.15, 1.32, 1.5, up 0.30 to 0.38) to the fore mast at up 0.85, 1.15, 1.40. Each slightly bellied. Two staysails between fore and main masts. One spanker on the mizzen: four-sided sail from a gaff (from mizzen up 0.70 to along -1.02, up 0.92) down to a boom (to along -1.1, up 0.22). Same outline, seam and shade rules as Step 2.

---

### Task 5: Rigging

**Files:**
- Create: `src/sections/voyage/ship/rigging.ts`

**Interfaces:**
- Consumes: `ship_point`, `masts`, `yard_ends`.
- Produces:

```ts
export function draw_bowsprit(pencil: Pencil): Drawing[];
export function draw_standing_rigging(pencil: Pencil): Drawing[];
export function draw_running_rigging(pencil: Pencil): Drawing[];
export function draw_flags(pencil: Pencil): Drawing[];
```

- [ ] **Step 1: `draw_bowsprit`.** A tapering `band` from along 0.9, up 0.2 to along 1.55, up 0.40, outline `ink`. Dolphin striker straight down from along 1.2 to up 0.10. Two bobstays from the stem at the waterline up to the bowsprit. Netting under the bowsprit: 9 crossing `hatch` rules.
- [ ] **Step 2: `draw_standing_rigging`.** Shrouds: for each mast, 5 lines from the channel points (Task 3, part 8) to the fighting top, and 4 from the top to the crosstrees. Ratlines: horizontal `soft` rules every 7px between the outer shrouds. This ladder texture is the main source of detail, so do not thin it out. Stays: `line` rules from each mast top forward and down to the next mast's foot or to the bowsprit. Backstays: 3 per mast from the top back down to the rail.
- [ ] **Step 3: `draw_running_rigging`.** Braces: from each yard end back to the next mast (`soft`). Lifts: from each yard end up to the mast above the yard. Sheets and clew lines: from each sail's bottom corners to the yard below. Use smooth 3-point lines with a slight sag (4 to 10px), 1 pass, amplitude 0.3. About 70 lines in all.
- [ ] **Step 4: `draw_flags`.** A long pennant at the main top streaming right, and a small flag at the spanker gaff. `line` outline, 3 wavy `soft` folds.

---

### Task 6: Seascape and final drawing

**Files:**
- Create: `src/sections/voyage/seascape/water.ts`, `src/sections/voyage/seascape/island.ts`, `src/sections/voyage/seascape/sky.ts`, `src/sections/voyage/voyage_drawing.ts`
- Test: `src/sections/voyage/voyage_drawing.test.ts`

**Interfaces:**
- Consumes: everything from Tasks 1, 3, 4, 5.
- Produces:

```ts
export function draw_water(pencil: Pencil): Drawing[];
export function draw_ship_wake(pencil: Pencil): Drawing[];
export function draw_island(pencil: Pencil): Drawing[];
export function draw_far_headland(pencil: Pencil): Drawing[];
export function draw_sky(pencil: Pencil): Drawing[];
export const voyage_seed = 1805;
export function build_voyage_drawing(): Drawing[];
export const voyage_drawing: Drawing[];
```

- [ ] **Step 1: Write the failing test**

```ts
import { expect, test } from "bun:test";
import { build_voyage_drawing } from "./voyage_drawing";
import { scene_width } from "./voyage_space";

const all_paths = () =>
    build_voyage_drawing().flatMap((drawing) => [drawing.fill ?? "", ...drawing.strokes.map((stroke) => stroke.d)]).join("");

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
    const xs = [...all_paths().matchAll(/[ML](-?[\d.]+) /g)].map((match) => Number(match[1]));
    expect(Math.min(...xs)).toBeLessThan(0);
    expect(Math.max(...xs)).toBeGreaterThan(scene_width);
});
```

- [ ] **Step 2: Run** `bun test src/sections/voyage` — expected: new tests FAIL, module not found.
- [ ] **Step 3: `draw_water`.** Follow TryMatcha `drawWater` in `bridgeLandscape.ts`: rows of short horizontal rules from just under the horizon to the bottom, with row spacing and stroke length growing with closeness. Far rows are `hatch`, near rows `soft`. Start x at -40 and run past `scene_width + 20`. Add a firm `line` horizon rule with two small gaps. Add 9 wave crests in the foreground: 3-point smooth arcs, `line`, 40 to 90px wide, each with 3 `soft` rules under it.
- [ ] **Step 4: `draw_ship_wake`.** Reflection: under the hull, 26 broken horizontal `line` rules from y 458 to y 560, widest near the hull (hull width) and narrowing to 40% at the bottom, x jittered ±8. Darker `shade` rules in the first 30px. Bow wave: 4 curling `line` arcs at the stem. Wake: 6 long `soft` rules trailing from the stern to the right.
- [ ] **Step 5: `draw_island` and `draw_far_headland`.** Island centred at x 1250 on the horizon, 300px wide, 70px tall: closed smooth polygon with two humps, outline `line`, hatches `hatch` 24° spacing 3 and 150° spacing 6. On it: 9 palm trees (curved trunk rule plus 6 frond arcs), 14 `scribble` bushes, a strip of beach (empty band at the base with 8 dots), 6 rocks at the left foot (same recipe as the rocks in TryMatcha `drawBluff`), a short broken reflection below. Far headland: a low pale ridge from x 1420 past the right edge, 26px tall, `hatch` only, plus one tiny far ship at x 960 (hull tick and two sail triangles, `soft`).
- [ ] **Step 6: `draw_sky`.** 4 cumulus clouds as chains of `scribble`-like smooth arcs with flat bottoms: at x 880, 1130, 1450 low near the horizon and one high at x 1020, y 120. `soft` outline, `hatch` at 10° on the underside. 14 wisps like TryMatcha `drawSky`. 8 birds as shallow V shapes between x 620 and 1050, y 110 to 250. Keep the sky behind the ship (x under 800) clear above y 60 so the sails read well.
- [ ] **Step 7: `build_voyage_drawing`.** One `new Pencil(voyage_seed)`. Order: sky, far headland, island, water, ship wake, hull, bowsprit, masts, standing rigging, mizzen sails, main sails, fore sails, fore-and-aft sails, running rigging, flags. `voyage_drawing` is `build_voyage_drawing()` called once at module load.
- [ ] **Step 8: Run** `bun test src/sections/voyage` — expected: 5 pass.

---

### Task 7: Section, page mount and visual tuning

**Files:**
- Create: `src/sections/voyage/voyage_sketch.tsx`, `src/sections/voyage/voyage_section.tsx`
- Modify: `src/app/page.tsx` (add import, place `<VoyageSection />` after `<FaqSection />` inside `ContentSheet`)

**Interfaces:**
- Consumes: `SketchLayer`, `SketchWipe` (Task 2); `voyage_drawing`, `scene_width`, `scene_height` (Tasks 3, 6).
- Produces: `export function VoyageSketch(): ReactNode;` and `export function VoyageSection(): ReactNode;`

- [ ] **Step 1: `VoyageSketch`.** `<svg viewBox="0 0 1600 620" aria-hidden className="size-full">` with one `<g stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">` holding `<SketchLayer drawings={voyage_drawing} />`.
- [ ] **Step 2: `VoyageSection`.** `"use client"`. A `<section>` with no page container, `overflow-hidden`, `relative`. Inside, a frame `div` with a ref. `useInView(frame, { once: true, amount: 0.35 })` from `motion/react` drives `shown`. `SketchWipe` gets:
  - `label`: "A pencil drawing of a three-masted sailing ship under full sail on a calm sea. A small island with palm trees sits on the horizon to the right."
  - `class_name`: `w-[200%] -translate-x-[4%] text-stone-800 [--sketch-ground:var(--color-page)] md:w-full md:translate-x-0`
  - `style`: `{ aspectRatio: "1600 / 620" }`
  A fade at the top: an absolutely placed `div`, `inset-x-0 top-0 h-[14%] bg-linear-to-b from-page to-transparent`, `pointer-events-none`, `aria-hidden`.
  Reduce the FAQ bottom gap only if the scene looks detached. If so, change `pb-30 sm:pb-40` in `faq_section.tsx` to `pb-16 sm:pb-20`.
- [ ] **Step 3: Mount it** in `src/app/page.tsx`.
- [ ] **Step 4: Scratch render.** Write a throwaway script in the session scratchpad (not in the repo) that imports `build_voyage_drawing`, writes a plain `.svg` file with the tone table applied and a `#fdfcfc` background, and converts it to PNG (`qlmanage -t -s 2400 -o <dir> <file>.svg`). Open the PNG and compare with the reference photo.
- [ ] **Step 5: Tune by eye.** Repeat Step 4 until all of these are true:
  - The ship reads as a ship at a glance when the image is shrunk to 400px wide.
  - Sails look full and overlap like the photo. Rigging is dense, not sparse.
  - The hull is the darkest area. The island and far ship are clearly paler than the ship.
  - No stray line crosses a sail that should hide it.
  - The right half does not feel empty, and nothing there pulls the eye from the ship.
- [ ] **Step 6: Run** `bun test src/components/sketch src/sections/voyage` — expected: all pass.
- [ ] **Step 7: Ask the owner** before a browser check at 1440, 768 and 390 wide, and before any commit.
