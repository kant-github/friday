import { useEffect, useRef, useState } from "react";
import { Box, useBoxMetrics, useInput, type DOMElement } from "ink";
import type { Cell } from "./cells";
import Format from "./format";
import MouseWheel from "./mouse_wheel";
import { color, glyph, space, tint } from "./theme";
import { Body, Hint, Label, Muted, Spinner, Title } from "./typography";

export interface TranscriptProps {
    cells: Cell[];
    follow_token: number;
    onScroll?: (lines_below: number) => void;
}

const wheel_step = 3;

type ToolCell = Extract<Cell, { type: "tool" }>;

function ToolLine({ cell }: { cell: ToolCell }) {
    const summary = Format.tool(cell.tool_name, cell.input);
    const done = cell.status === "done";
    return (
        <Box gap={1}>
            <Box flexShrink={0}>
                {done ? (
                    <Body tone={color.success}>{glyph.done}</Body>
                ) : (
                    <Spinner />
                )}
            </Box>
            <Box width={5} flexShrink={0}>
                <Title wrap="truncate-end">{summary.verb}</Title>
            </Box>
            <Box flexGrow={1} flexShrink={1}>
                <Muted wrap="truncate-end">{summary.detail}</Muted>
            </Box>
            <Box flexShrink={0}>
                <Hint>
                    {done ? Format.duration(cell.duration_ms) : "running"}
                </Hint>
            </Box>
        </Box>
    );
}

function CellView({ cell }: { cell: Cell }) {
    switch (cell.type) {
        case "user":
            return (
                <Box
                    flexDirection="column"
                    backgroundColor={tint.neutral}
                    paddingX={space.inset}
                    paddingY={1}
                >
                    <Label>you</Label>
                    <Body>{cell.text}</Body>
                </Box>
            );
        case "agent":
            return (
                <Box flexDirection="column">
                    <Label tone={color.agent}>friday</Label>
                    <Body>{cell.text}</Body>
                </Box>
            );
        case "tool":
            return <ToolLine cell={cell} />;
        case "error":
            return (
                <Box
                    gap={1}
                    backgroundColor={tint.danger}
                    paddingX={space.inset}
                    paddingY={1}
                >
                    <Body tone={color.danger}>{glyph.failed}</Body>
                    <Body tone={color.danger}>{cell.text}</Body>
                </Box>
            );
        case "notice":
            return (
                <Box gap={1}>
                    <Hint>{glyph.dot}</Hint>
                    <Hint>{cell.text}</Hint>
                </Box>
            );
    }
}

function gap_above(cells: Cell[], index: number): number {
    if (index === 0) {
        return 0;
    }
    const tight =
        cells[index]?.type === "tool" && cells[index - 1]?.type === "tool";
    return tight ? 0 : space.section;
}

export default function Transcript({
    cells,
    follow_token,
    onScroll,
}: TranscriptProps) {
    const view_ref = useRef<DOMElement>(null);
    const content_ref = useRef<DOMElement>(null);
    const view = useBoxMetrics(view_ref);
    const content = useBoxMetrics(content_ref);
    const [wanted, setWanted] = useState(0);

    const max = Math.max(0, content.height - view.height);
    const offset = Math.min(wanted, max);
    const page = Math.max(1, view.height - 2);

    useEffect(() => {
        setWanted(0);
    }, [follow_token]);

    useEffect(() => {
        onScroll?.(offset);
    }, [offset, onScroll]);

    const max_ref = useRef(0);
    max_ref.current = max;

    function scroll_by(lines: number): void {
        setWanted((old) => {
            const limit = max_ref.current;
            return Math.min(limit, Math.max(0, Math.min(old, limit) + lines));
        });
    }

    useEffect(
        () => MouseWheel.listen((lines) => scroll_by(lines * wheel_step)),
        [],
    );

    useInput((_input, key) => {
        if (key.pageUp) {
            scroll_by(page);
            return;
        }
        if (key.pageDown) {
            scroll_by(-page);
            return;
        }
        if (key.shift && key.upArrow) {
            scroll_by(wheel_step);
            return;
        }
        if (key.shift && key.downArrow) {
            scroll_by(-wheel_step);
        }
    });

    return (
        <Box
            ref={view_ref}
            flexGrow={1}
            flexDirection="column"
            justifyContent="flex-end"
            overflow="hidden"
        >
            <Box
                ref={content_ref}
                flexDirection="column"
                flexShrink={0}
                paddingX={space.page}
                paddingTop={1}
                marginBottom={-offset}
            >
                {cells.map((cell, index) => (
                    <Box
                        key={index}
                        flexDirection="column"
                        flexShrink={0}
                        marginTop={gap_above(cells, index)}
                    >
                        <CellView cell={cell} />
                    </Box>
                ))}
            </Box>
        </Box>
    );
}
