import { Box, Text } from "ink";
import type { Cell } from "./cells";
import { color } from "./theme";

export interface TranscriptProps {
    cells: Cell[];
}

function CellView({ cell }: { cell: Cell }) {
    switch (cell.type) {
        case "user":
            return <Text color={color.muted}>› {cell.text}</Text>;
        case "agent":
            return <Text>{cell.text}</Text>;
        case "tool":
            return (
                <Text wrap="truncate-end">
                    <Text
                        color={
                            cell.status === "done" ? color.accent : color.muted
                        }
                    >
                        •{" "}
                    </Text>
                    <Text bold>{cell.tool_name}</Text>
                    <Text color={color.muted}>
                        {" "}
                        {JSON.stringify(cell.input)}
                    </Text>
                    <Text color={color.faint}>
                        {cell.status === "done"
                            ? `  done in ${cell.duration_ms}ms`
                            : "  running…"}
                    </Text>
                </Text>
            );
        case "error":
            return <Text color="red">✗ {cell.text}</Text>;
    }
}

export default function Transcript({ cells }: TranscriptProps) {
    return (
        <Box flexDirection="column" paddingX={2} gap={1}>
            {cells.map((cell, index) => (
                <CellView key={index} cell={cell} />
            ))}
        </Box>
    );
}
