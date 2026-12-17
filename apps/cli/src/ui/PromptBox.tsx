import { useState } from "react";
import { Box, Text, useInput } from "ink";
import { color } from "./theme";

export interface PromptBoxProps {
    width: number;
    placeholder?: string;
    initialValue?: string;
    onSubmit?: (value: string) => void;
}

export default function PromptBox({
    width,
    placeholder = "Ask friday to do anything",
    initialValue = "",
    onSubmit,
}: PromptBoxProps) {
    const [value, setValue] = useState(initialValue);

    useInput((input, key) => {
        if (key.return) {
            if (value.trim()) {
                onSubmit?.(value);
                setValue("");
            }
            return;
        }
        if (key.backspace || key.delete) {
            setValue((v) => v.slice(0, -1));
            return;
        }
        if (key.ctrl || key.meta || key.escape || key.tab) return;
        if (key.upArrow || key.downArrow || key.leftArrow || key.rightArrow)
            return;
        const clean = input.replace(/[\r\n]+/g, " ");
        if (clean) setValue((v) => v + clean);
    });

    const room = Math.max(1, width - 4);
    const shown =
        value.length > room ? value.slice(value.length - room) : value;

    return (
        <Box width={width} backgroundColor={color.band} paddingY={1}>
            <Text color={color.bandText} bold>
                ›{" "}
            </Text>
            {value ? (
                <Text color={color.bandText}>
                    {shown}
                    <Text inverse> </Text>
                </Text>
            ) : (
                <Text color={color.bandFaint}>
                    <Text color={color.bandText} inverse>
                        {placeholder.slice(0, 1)}
                    </Text>
                    {placeholder.slice(1, room)}
                </Text>
            )}
        </Box>
    );
}
