import { useEffect, useState } from "react";
import { ScrollPastWatcher } from "./scroll_past_watcher";

export function useScrolledPast(target_selector: string) {
    const [passed, set_passed] = useState(false);
    useEffect(() => {
        const watcher = new ScrollPastWatcher(target_selector, set_passed);
        watcher.start();
        return () => watcher.stop();
    }, [target_selector]);
    return passed;
}
