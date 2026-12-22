import { Fragment } from "react";
import { Box, useAnimation } from "ink";
import Format from "./format";
import { color, glyph, space } from "./theme";
import { Body, Hint, Key, Muted, Spinner } from "./typography";

export type StatusMode = "ready" | "working" | "approval";

export interface StatusBarProps {
    mode: StatusMode;
    lines_below: number;
    help_open: boolean;
}

interface Shortcut {
    keys: string;
    text: string;
}

function shortcuts_for(props: StatusBarProps): Shortcut[] {
    if (props.mode === "approval") {
        return [
            { keys: "↑↓", text: "choose" },
            { keys: "enter", text: "confirm" },
        ];
    }
    if (props.lines_below > 0) {
        return [
            { keys: "wheel", text: "scroll" },
            { keys: "pgdn", text: "newer" },
        ];
    }
    if (props.help_open) {
        return [{ keys: "esc", text: "close shortcuts" }];
    }
    return [
        { keys: "enter", text: "send" },
        { keys: "?", text: "shortcuts" },
        { keys: "ctrl+c", text: "quit" },
    ];
}

function Working() {
    const { time } = useAnimation({ interval: 1000 });
    return (
        <Box gap={1}>
            <Spinner />
            <Body>working</Body>
            <Hint>{Format.elapsed(time)}</Hint>
        </Box>
    );
}

function Left({ mode, lines_below }: StatusBarProps) {
    if (lines_below > 0) {
        return (
            <Box gap={1}>
                <Body tone={color.attention}>{glyph.down}</Body>
                <Muted>{lines_below} lines below</Muted>
            </Box>
        );
    }
    if (mode === "working") {
        return <Working />;
    }
    if (mode === "approval") {
        return (
            <Box gap={1}>
                <Body tone={color.attention}>{glyph.ready}</Body>
                <Body>waiting for your answer</Body>
            </Box>
        );
    }
    return (
        <Box gap={1}>
            <Body tone={color.success}>{glyph.ready}</Body>
            <Muted>ready</Muted>
        </Box>
    );
}

export default function StatusBar(props: StatusBarProps) {
    const shortcuts = shortcuts_for(props);
    return (
        <Box
            paddingX={space.page + space.inset}
            paddingTop={1}
            paddingBottom={1}
            justifyContent="space-between"
        >
            <Left {...props} />
            <Box gap={1}>
                {shortcuts.map((shortcut, index) => (
                    <Fragment key={shortcut.keys}>
                        {index > 0 && <Hint>{glyph.dot}</Hint>}
                        <Box gap={1}>
                            <Key tone={color.muted}>{shortcut.keys}</Key>
                            <Hint>{shortcut.text}</Hint>
                        </Box>
                    </Fragment>
                ))}
            </Box>
        </Box>
    );
}
