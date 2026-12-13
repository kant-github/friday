import { useEffect, useMemo, useState } from "react";
import { SessionPlayer, type SessionFrame } from "@/lib/session_player";
import { line_beats, type TerminalLine } from "./terminal_line";

export type IdleState = "full" | "empty";

const timing = { type_ms: 28, hold_ms: 3600, fade_ms: 450 } as const;

export function useSessionPlayer(
    lines: readonly TerminalLine[],
    playing: boolean,
    idle: IdleState,
) {
    const idle_frame = useMemo<SessionFrame>(
        () => ({
            line_count: idle === "full" ? lines.length : 0,
            typed: 0,
            shown: true,
        }),
        [idle, lines.length],
    );
    const [frame, set_frame] = useState<SessionFrame>(idle_frame);

    useEffect(() => {
        if (!playing) {
            return;
        }
        const player = new SessionPlayer({
            beats: line_beats(lines),
            ...timing,
            on_frame: set_frame,
        });
        player.start();
        return () => player.stop();
    }, [lines, playing]);

    return playing ? frame : idle_frame;
}
