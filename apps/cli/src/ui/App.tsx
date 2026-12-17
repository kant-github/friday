import { homedir } from "node:os";
import { Box, Text, useWindowSize } from "ink";
import type Agent from "../core/agent";
import PromptBox from "./PromptBox";
import Transcript from "./Transcript";
import { useAgent } from "./useAgent";
import { color } from "./theme";

export interface AppProps {
    agent: Agent;
    prompt?: string;
    model: string;
    version: string;
}

function shortCwd(max: number): string {
    const home = homedir();
    const cwd = process.cwd();
    const path = cwd.startsWith(home) ? "~" + cwd.slice(home.length) : cwd;
    return path.length > max ? "…" + path.slice(path.length - max + 1) : path;
}

export default function App({ agent, prompt, model, version }: AppProps) {
    const { cells, running, submit } = useAgent(agent);
    const { columns, rows } = useWindowSize();
    const showHeader = rows >= 10;
    const showStatus = rows >= 6;
    const cwd = shortCwd(Math.max(8, columns - model.length - 10));

    return (
        <Box flexDirection="column" width={columns} height={rows}>
            {showHeader && (
                <Box flexDirection="column" paddingLeft={2} paddingTop={1}>
                    <Text>
                        <Text color={color.accent} bold>
                            {">_ "}
                        </Text>
                        <Text bold>friday</Text>
                        <Text color={color.muted}> (v{version})</Text>
                    </Text>
                    <Text color={color.muted}>
                        {"   "}
                        {cwd}
                    </Text>
                </Box>
            )}
            <Box
                flexGrow={1}
                flexDirection="column"
                justifyContent="flex-end"
                overflow="hidden"
            >
                <Transcript cells={cells} />
            </Box>
            <Box paddingX={1}>
                <PromptBox
                    width={Math.max(8, columns - 2)}
                    initialValue={prompt}
                    onSubmit={submit}
                />
            </Box>
            {showStatus && (
                <Box flexDirection="column" paddingLeft={3}>
                    <Text>
                        {model}
                        <Text color={color.muted}> · {cwd}</Text>
                    </Text>
                    <Text color={color.faint}>
                        {running ? (
                            "working…"
                        ) : (
                            <>
                                <Text color={color.muted}>ctrl+c</Text> to quit
                            </>
                        )}
                    </Text>
                </Box>
            )}
        </Box>
    );
}
