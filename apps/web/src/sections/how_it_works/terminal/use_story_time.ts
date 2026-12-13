import { useReducedMotion } from "motion/react";
import { useEffect, useMemo, useState } from "react";
import { StoryClock } from "./story_clock";
import { StoryTime } from "./story_timeline";

export function useStoryTime(
    length: number,
    still_at: number,
    playing: boolean,
) {
    const reduce_motion = useReducedMotion() ?? false;
    const [now, set_now] = useState(0);
    const clock = useMemo(() => new StoryClock(length, set_now), [length]);

    useEffect(() => {
        if (!playing || reduce_motion) {
            clock.pause();
            return;
        }
        clock.play();
        return () => clock.pause();
    }, [clock, playing, reduce_motion]);

    return new StoryTime(reduce_motion ? still_at : now);
}
