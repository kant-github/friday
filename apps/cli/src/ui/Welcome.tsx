import { Box } from "ink";
import { color, glyph, space } from "./theme";
import { Body, Hint, Key, Muted, Title } from "./typography";

const tips: { keys: string; text: string }[] = [
    { keys: "enter", text: "send your message" },
    { keys: "↑ ↓", text: "bring back an old message" },
    { keys: "?", text: "see all shortcuts" },
];

export default function Welcome() {
    return (
        <Box
            flexGrow={1}
            flexDirection="column"
            paddingX={space.page}
            paddingTop={1}
            gap={1}
        >
            <Box flexDirection="column">
                <Title>What should we work on?</Title>
                <Muted>
                    Friday can read your files and run commands in this folder.
                </Muted>
            </Box>
            <Box flexDirection="column">
                {tips.map((tip) => (
                    <Box key={tip.keys} gap={1}>
                        <Hint tone={color.brand}>{glyph.dot}</Hint>
                        <Box width={6}>
                            <Key>{tip.keys}</Key>
                        </Box>
                        <Body tone={color.muted}>{tip.text}</Body>
                    </Box>
                ))}
            </Box>
        </Box>
    );
}
