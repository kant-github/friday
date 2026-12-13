# Enterprise page clone — plan

Goal: copy the layout, sizes, colors, spacing and motion of a reference enterprise
landing page, with our own brand ("Northwave"), our own text and our own art.

## Rules

- React + Bun HTML imports. Animations with Motion (`motion/react`).
- One CSS Module per component (`name.module.css`). No global class soup.
- File names, variables, props, CSS classes: snake_case. Components and types: PascalCase.
- No code comments.
- All text lives in `src/content/`, so components only render data.

## Design values (taken from the reference CSS)

- Fonts: Inter (body), Inter Tight 300 (headings, stands in for a paid font), Geist Mono (code).
- Container: `min(100%, 81.625rem) - 2 × outer gutter` (20px / 40px from 640px / 64px from 1280px).
- Inner grid: 12 columns, gap and side padding = gutter (8px, 12px from 640px). Text inset 16px / 20px.
- Colors: paper `#fdfcfc`, muted `#777169`, stone `#f5f3f1`, night `#0c0a09`, lines `rgb(0 0 0 / 5%)`.
- All values are in `src/styles/tokens.css`.

## Shared components (`src/components/ui`)

| Component      | Used for                                           |
| -------------- | -------------------------------------------------- |
| `Text`         | every heading and paragraph (type scale + trim)    |
| `Button`       | light / dark / glass / ghost pills, md / sm / xs   |
| `SliderArrows` | round prev / next buttons (horizontal or vertical) |
| `SectionFrame` | centered container with the thin side lines        |
| `ContentGrid`  | the 12 column grid inside a frame                  |
| `MediaArt`     | soft gradient art with grain, in place of photos   |
| `Logo`         | Northwave wordmark                                 |
| `icons`        | chevrons, arrows, plus, copy, check, play          |

## Page order

1. Announcement bar
2. Header (top nav + sticky bar that slides in on scroll)
3. Hero (animated shader background + stacked stat cards, auto-rotate every 4s)
4. Logo wall
5. Use-case carousel
6. Trusted by (case study list with image)
7. Research: agents + API (chat demo + code panel)
8. Forward deployed engineers
9. Testimonial + dashboard
10. Security and compliance
11. Industries (list + image)
12. Resources (fanned cards)
13. FAQ (accordion)
14. CTA band
15. Footer

## Checking

Screenshots of our page and the reference at 1440, 768 and 390 wide, compared section by section.
