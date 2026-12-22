import { Box } from "ink";
import { glyph, space } from "./theme";
import { Hint, Label, Muted, Rule, Title } from "./typography";

export interface HeaderProps {
    width: number;
    version: string;
    model: string;
    cwd: string;
}

export default function Header({ width, version, model, cwd }: HeaderProps) {
    return (
        <Box flexDirection="column" paddingX={space.page} paddingTop={1}>
            <Box justifyContent="space-between">
                <Box gap={1}>
                    <Label>{glyph.mark}</Label>
                    <Title>friday</Title>
                    <Hint>{version}</Hint>
                </Box>
                <Muted>{model}</Muted>
            </Box>
            <Hint wrap="truncate-middle">{cwd}</Hint>
            <Rule width={width - space.page * 2} />
        </Box>
    );
}
