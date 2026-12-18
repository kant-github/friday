import type { Drawing, Tone } from "./sketch_geometry";

type ToneStyle = { width: number; opacity: number };

export const tone_style: Record<Tone, ToneStyle> = {
    ink: { width: 1.7, opacity: 0.86 },
    line: { width: 1.15, opacity: 0.68 },
    soft: { width: 0.9, opacity: 0.42 },
    hatch: { width: 0.7, opacity: 0.3 },
    shade: { width: 0.8, opacity: 0.5 },
    dark: { width: 0.85, opacity: 0.72 },
    grain: { width: 0.65, opacity: 0.28 },
};

type SketchLayerProps = {
    drawings: Drawing[];
};

export function SketchLayer({ drawings }: SketchLayerProps) {
    return drawings.map((drawing, drawing_index) => (
        <g key={drawing_index}>
            {drawing.fill && (
                <path
                    d={drawing.fill}
                    className="fill-[var(--sketch-ground,var(--color-page))] stroke-none"
                />
            )}
            {drawing.strokes.map((stroke, stroke_index) =>
                stroke.d ? (
                    <path
                        key={stroke_index}
                        d={stroke.d}
                        fill="none"
                        strokeWidth={tone_style[stroke.tone].width}
                        strokeOpacity={tone_style[stroke.tone].opacity}
                    />
                ) : null,
            )}
        </g>
    ));
}
