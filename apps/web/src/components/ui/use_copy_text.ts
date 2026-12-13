import { useCallback, useEffect, useRef, useState } from "react";

export function useCopyText(text: string, reset_ms = 2000) {
    const [copied, set_copied] = useState(false);
    const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

    useEffect(
        () => () => {
            if (timer.current) {
                clearTimeout(timer.current);
            }
        },
        [],
    );

    const copy = useCallback(() => {
        void navigator.clipboard?.writeText(text).catch(() => undefined);
        set_copied(true);
        if (timer.current) {
            clearTimeout(timer.current);
        }
        timer.current = setTimeout(() => set_copied(false), reset_ms);
    }, [text, reset_ms]);

    return { copied, copy };
}
