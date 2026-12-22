import { useEffect, useState } from "react";
import { Box, useWindowSize } from "ink";
import type Agent from "../core/agent";
import ApprovalPrompt from "./ApprovalPrompt";
import Format from "./format";
import Header from "./Header";
import MouseWheel from "./mouse_wheel";
import PromptBox from "./PromptBox";
import ShortcutsPanel from "./ShortcutsPanel";
import StatusBar, { type StatusMode } from "./StatusBar";
import Transcript from "./Transcript";
import Welcome from "./Welcome";
import { useAgent } from "./useAgent";
import { color, space } from "./theme";

export interface AppProps {
    agent: Agent;
    prompt?: string;
    model: string;
    version: string;
}

export default function App({ agent, prompt, model, version }: AppProps) {
    const { cells, running, pending_approval, submit, answer } =
        useAgent(agent);
    const { columns, rows } = useWindowSize();
    const [help_open, setHelpOpen] = useState(false);
    const [lines_below, setLinesBelow] = useState(0);

    useEffect(() => MouseWheel.enable(), []);

    const show_header = rows >= 14;
    const show_status = rows >= 8;
    const show_help = help_open && !pending_approval && rows >= 16;
    const inner_width = Math.max(10, columns - space.page * 2);
    const user_turns = cells.filter((cell) => cell.type === "user").length;
    const mode: StatusMode = pending_approval
        ? "approval"
        : running
          ? "working"
          : "ready";

    return (
        <Box
            flexDirection="column"
            width={columns}
            height={rows}
            backgroundColor={color.bg}
        >
            {show_header && (
                <Header
                    width={columns}
                    version={version}
                    model={model}
                    cwd={Format.short_cwd(Math.max(8, inner_width))}
                />
            )}
            {cells.length === 0 ? (
                <Welcome />
            ) : (
                <Transcript
                    cells={cells}
                    follow_token={user_turns}
                    onScroll={setLinesBelow}
                />
            )}
            <Box
                flexDirection="column"
                flexShrink={0}
                paddingX={space.page}
                paddingTop={1}
                gap={1}
            >
                {show_help && <ShortcutsPanel width={inner_width} />}
                {pending_approval ? (
                    <ApprovalPrompt
                        width={inner_width}
                        command={pending_approval.command}
                        onAnswer={answer}
                    />
                ) : (
                    <PromptBox
                        width={inner_width}
                        busy={running}
                        initial_value={prompt}
                        onSubmit={(text) => {
                            setHelpOpen(false);
                            void submit(text);
                        }}
                        onHelp={() => setHelpOpen((old) => !old)}
                        onEscape={() => setHelpOpen(false)}
                    />
                )}
            </Box>
            {show_status && (
                <StatusBar
                    mode={mode}
                    lines_below={cells.length === 0 ? 0 : lines_below}
                    help_open={show_help}
                />
            )}
        </Box>
    );
}
