import { useRef, useState } from "react";
import { Box, Text, useInput } from "ink";
import LineEditor, { type LineState } from "./line_editor";
import { color, glyph, space, tint } from "./theme";
import { Body, Label, Muted } from "./typography";

export interface PromptBoxProps {
    width: number;
    busy?: boolean;
    placeholder?: string;
    initial_value?: string;
    onSubmit?: (value: string) => void;
    onHelp?: () => void;
    onEscape?: () => void;
}

export default function PromptBox({
    width,
    busy = false,
    placeholder = "Ask Friday anything",
    initial_value = "",
    onSubmit,
    onHelp,
    onEscape,
}: PromptBoxProps) {
    const [line, setLine] = useState<LineState>(LineEditor.of(initial_value));
    const history = useRef<string[]>([]);
    const history_index = useRef<number | null>(null);
    const draft = useRef("");

    function recall(step: number): void {
        const items = history.current;
        if (items.length === 0) {
            return;
        }
        const current = history_index.current;
        if (current === null) {
            if (step > 0) {
                return;
            }
            draft.current = line.value;
            history_index.current = items.length - 1;
        } else {
            const next = current + step;
            if (next >= items.length) {
                history_index.current = null;
                setLine(LineEditor.of(draft.current));
                return;
            }
            history_index.current = Math.max(0, next);
        }
        setLine(LineEditor.of(items[history_index.current] ?? ""));
    }

    useInput((input, key) => {
        if (key.shift && (key.upArrow || key.downArrow)) {
            return;
        }
        if (key.pageUp || key.pageDown || key.tab) {
            return;
        }
        if (key.escape) {
            onEscape?.();
            return;
        }
        if (key.return) {
            const text = line.value.trim();
            if (!text || busy) {
                return;
            }
            history.current.push(text);
            history_index.current = null;
            draft.current = "";
            setLine(LineEditor.of(""));
            onSubmit?.(text);
            return;
        }
        if (key.upArrow) {
            recall(-1);
            return;
        }
        if (key.downArrow) {
            recall(1);
            return;
        }
        if (key.leftArrow) {
            setLine((old) => LineEditor.move(old, -1));
            return;
        }
        if (key.rightArrow) {
            setLine((old) => LineEditor.move(old, 1));
            return;
        }
        if (key.home || (key.ctrl && input === "a")) {
            setLine(LineEditor.home);
            return;
        }
        if (key.end || (key.ctrl && input === "e")) {
            setLine(LineEditor.end);
            return;
        }
        if (key.ctrl && input === "u") {
            setLine(LineEditor.clear_before);
            return;
        }
        if (
            (key.ctrl && input === "w") ||
            (key.meta && (key.backspace || key.delete))
        ) {
            setLine(LineEditor.delete_word);
            return;
        }
        if (key.backspace || key.delete) {
            setLine(LineEditor.backspace);
            return;
        }
        if (key.ctrl || key.meta) {
            return;
        }
        if (input === "?" && line.value === "") {
            onHelp?.();
            return;
        }
        const clean = input.replace(/[\r\n]+/g, " ");
        if (clean) {
            setLine((old) => LineEditor.insert(old, clean));
        }
    });

    const room = Math.max(1, width - space.inset * 2 - 2);
    const shown = LineEditor.window(line, room);
    const empty = line.value === "";
    const hint = busy ? "Friday is working. You can type your next message." : placeholder;

    return (
        <Box
            width={width}
            backgroundColor={busy ? tint.neutral : tint.brand}
            paddingX={space.inset}
            paddingY={1}
            gap={1}
        >
            <Label tone={busy ? color.faint : color.brand}>{glyph.prompt}</Label>
            {empty ? (
                <Text>
                    <Text color={color.text} inverse>
                        {hint.slice(0, 1)}
                    </Text>
                    <Muted>{hint.slice(1, room)}</Muted>
                </Text>
            ) : (
                <Text>
                    <Body>{shown.before}</Body>
                    <Text color={color.text} inverse>
                        {shown.at}
                    </Text>
                    <Body>{shown.after}</Body>
                </Text>
            )}
        </Box>
    );
}
