import { useState } from "react";
import { Box, useInput } from "ink";
import type { ReviewDecision } from "../core/op";
import { color, glyph, space, tint } from "./theme";
import { Body, Code, Key, Label, Muted, Title } from "./typography";

export interface ApprovalPromptProps {
    width: number;
    command: string;
    onAnswer: (decision: ReviewDecision) => void;
}

const options: { decision: ReviewDecision; text: string; keys: string }[] = [
    { decision: "approved", text: "Yes, run it", keys: "y" },
    { decision: "denied", text: "No, try another way", keys: "n" },
    { decision: "abort", text: "Stop the turn", keys: "esc" },
];

export default function ApprovalPrompt({
    width,
    command,
    onAnswer,
}: ApprovalPromptProps) {
    const [selected, setSelected] = useState(0);

    useInput((input, key) => {
        if (key.escape) {
            onAnswer("abort");
            return;
        }
        if (key.return) {
            onAnswer(options[selected]?.decision ?? "denied");
            return;
        }
        if (key.upArrow) {
            setSelected((old) => (old + options.length - 1) % options.length);
            return;
        }
        if (key.downArrow || key.tab) {
            setSelected((old) => (old + 1) % options.length);
            return;
        }
        if (input === "y" || input === "Y") {
            onAnswer("approved");
            return;
        }
        if (input === "n" || input === "N") {
            onAnswer("denied");
        }
    });

    return (
        <Box
            width={width}
            flexDirection="column"
            backgroundColor={tint.attention}
            paddingX={space.inset}
            paddingY={1}
            gap={1}
        >
            <Box flexDirection="column">
                <Label tone={color.attention}>Friday wants to run a command</Label>
                <Box gap={1}>
                    <Muted>$</Muted>
                    <Code>{command}</Code>
                </Box>
            </Box>
            <Box flexDirection="column">
                {options.map((option, index) => {
                    const active = index === selected;
                    return (
                        <Box key={option.decision} gap={1}>
                            <Label tone={color.attention}>
                                {active ? glyph.prompt : " "}
                            </Label>
                            <Box width={22}>
                                {active ? (
                                    <Title>{option.text}</Title>
                                ) : (
                                    <Body tone={color.muted}>{option.text}</Body>
                                )}
                            </Box>
                            <Key tone={active ? color.text : color.muted}>
                                {option.keys}
                            </Key>
                        </Box>
                    );
                })}
            </Box>
        </Box>
    );
}
