import { Box } from "ink";
import { space, tint } from "./theme";
import { Key, Label, Muted } from "./typography";

interface Group {
    title: string;
    rows: { keys: string; text: string }[];
}

const groups: Group[] = [
    {
        title: "Message",
        rows: [
            { keys: "enter", text: "send" },
            { keys: "↑ ↓", text: "history" },
            { keys: "ctrl+u", text: "clear line" },
            { keys: "ctrl+w", text: "del word" },
        ],
    },
    {
        title: "Move",
        rows: [
            { keys: "← →", text: "cursor" },
            { keys: "ctrl+a", text: "line start" },
            { keys: "ctrl+e", text: "line end" },
            { keys: "wheel", text: "scroll chat" },
            { keys: "shift+↑ ↓", text: "scroll chat" },
        ],
    },
    {
        title: "App",
        rows: [
            { keys: "?", text: "this panel" },
            { keys: "esc", text: "close" },
            { keys: "pgup pgdn", text: "scroll page" },
            { keys: "ctrl+c", text: "quit" },
        ],
    },
];

export default function ShortcutsPanel({ width }: { width: number }) {
    return (
        <Box
            width={width}
            backgroundColor={tint.neutral}
            paddingX={space.inset}
            paddingY={1}
            gap={2}
        >
            {groups.map((group) => (
                <Box key={group.title} flexDirection="column" flexGrow={1}>
                    <Label>{group.title}</Label>
                    {group.rows.map((row) => (
                        <Box key={row.keys} gap={1}>
                            <Box width={9} flexShrink={0}>
                                <Key>{row.keys}</Key>
                            </Box>
                            <Muted wrap="truncate-end">{row.text}</Muted>
                        </Box>
                    ))}
                </Box>
            ))}
        </Box>
    );
}
