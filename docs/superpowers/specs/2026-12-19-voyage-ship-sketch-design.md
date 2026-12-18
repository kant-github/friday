# Voyage ship sketch — design

Date: 2026-12-19

## Intent

The Friday landing page gets one large, detailed pencil sketch of a three-masted
sailing ship at sea. It gives the page the same hand-drawn richness that the
TryMatcha site has (for example its bridge scene and its "It pins the work. You
lay the stone." section).

## Goals

- A full-width scene on the white page background, below the FAQ and above the footer.
- The ship is the focus. It sits on the left, not touching the screen edge.
- Water and waves run across the whole width. An island and sky details fill the right side.
- The ship is rich in detail: three masts, about twelve sails, standing and running
  rigging, shrouds with ratlines, bowsprit with jibs, gun ports, hull planks, bow carving,
  a reflection in the water.
- Same pencil look as TryMatcha: shaky double lines, hatching for shade.

## Non-goals

- No text or buttons inside the scene.
- No looping motion (no bobbing ship, no moving waves).
- No changes to the FAQ or the footer themselves.

## Anti-goals

- A scene that looks like a clean vector icon. It must read as a pencil drawing.
- A ship that looks thin or toy-like. Low detail is a failure even if it renders.
- Raster images or traced paths pasted in as one big blob.

## Constraints

- Lives in `apps/web` (Next.js 16, React 19, Tailwind 4, `motion`).
- snake_case for files, variables and props. PascalCase for components, classes and types.
- Class-based code where state and behavior belong together. No code comments.
- Drawing must always give the same result (seeded random), so server and client match.
- Respect reduced motion: no wipe, scene shown at once.

## Approaches

1. **Port the TryMatcha sketch engine and write a new ship scene in code (picked).**
   Same look as the reference, sharp at any width, small download, easy to tune.
   Cost: the ship needs a lot of hand-placed geometry.
2. Trace the reference photo into SVG paths. Fast, but the result is a photo trace,
   not a pencil drawing, and the file is heavy.
3. Use a raster illustration. Blurry on wide screens and does not match the style.

Picked 1 because the user asked for the TryMatcha style, and that style comes from the engine.

## Design

**Engine** — `apps/web/src/components/sketch/`

- `sketch_geometry.ts`: point helpers (`to_path`, `catmull_rom`, `lerp`, `band`, `ellipse`, `point_in_polygon`).
- `seeded_random.ts`: `SeededRandom` class with `next()` and `between(min, max)`.
- `pencil.ts`: `Pencil` class that owns a `SeededRandom` and gives `line`, `hatch`, `grain`, `shape`, `lines`.
- `sketch_layer.tsx`: renders `Drawing[]` as SVG paths with the tone table (ink, line, soft, hatch, shade, dark, grain).
- `sketch_wipe.tsx`: left-to-right mask wipe when the scene scrolls into view.

**Scene** — `apps/web/src/sections/voyage/`

- `voyage_space.ts`: scene size (1600 × 620), horizon, waterline, ship anchor point and scale.
- `ship/hull.ts`, `ship/masts.ts`, `ship/sails.ts`, `ship/rigging.ts`, `ship/bowsprit.ts`: one job each.
- `seascape/water.ts`, `seascape/island.ts`, `seascape/sky.ts`.
- `voyage_drawing.ts`: puts the parts in back-to-front order.
- `voyage_sketch.tsx`: the SVG. `voyage_section.tsx`: the section wrapper.

**Layout**

- `VoyageSection` goes inside `ContentSheet`, right after `FaqSection`, in `src/app/page.tsx`.
- The scene sits in the page container, the same max width as the other sections. Its left and right edges fade into the page. The SVG keeps its aspect ratio.
- Ship centre near 27% of the width. Island near 78%, small and behind the horizon line.
- Top edge fades into the page. Bottom edge of the water ends at the sheet edge.
- Under 768px the scene is 260% wide and shifted so the ship stays in view. The island is off screen there.

**Motion** — wipes in once (about 2.4s) when 25% is on screen and the sketch has loaded. Reduced motion: shown at once.

**Accessibility** — the wrapper has `role="img"` and a short label that describes the drawing.

## Left to the builder

Exact point coordinates, hatch angles, counts of ropes, waves and birds. Tune by eye
against the reference photo.
