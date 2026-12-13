import {
    StoryTimeline,
    type Span,
    type StoryTime,
} from "@/sections/how_it_works/terminal/story_timeline";

export type ClipState = {
    visible: boolean;
    reach: number;
    drag: number;
    flash: number;
    snapped: boolean;
};

type Shot = {
    clip: Span;
    snap: Span;
    handoff: Span;
};

export function ease_in_out(t: number) {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function ease_out(t: number) {
    return 1 - Math.pow(1 - t, 3);
}

function clamp(t: number) {
    return Math.min(1, Math.max(0, t));
}

export class BrowserStory {
    private readonly timeline = new StoryTimeline();

    readonly ask_text = "something looks off on the pricing page";
    readonly ask = this.timeline.typing(this.ask_text, 400, 30);
    readonly sent_at = this.timeline.mark(350);

    readonly url_text = "localhost:3000/pricing";
    readonly open = this.timeline.span(300, 1100);
    readonly url_typing: Span = {
        start: this.open.start,
        end: this.open.start + 600,
    };

    readonly first: Shot = {
        clip: this.timeline.span(500, 1400),
        snap: this.timeline.span(0, 260),
        handoff: this.timeline.span(120, 800),
    };

    readonly look = this.timeline.span(250, 1300);
    readonly edit = this.timeline.span(300, 900);
    readonly reload = this.timeline.span(200, 650);

    readonly second: Shot = {
        clip: this.timeline.span(300, 750),
        snap: this.timeline.span(0, 220),
        handoff: this.timeline.span(100, 650),
    };

    readonly answer_text = "Fixed. The Start button now fits inside the card.";
    readonly answer = this.timeline.typing(this.answer_text, 350, 24);
    readonly fade_at = this.timeline.mark(2600);
    readonly length = this.timeline.mark(600);
    readonly still_at = this.fade_at - 200;

    shot_row(shot: Shot): Span {
        return { start: shot.clip.start, end: shot.handoff.end };
    }

    browser_on(time: StoryTime) {
        return time.reached(this.open.start);
    }

    loading(time: StoryTime) {
        if (time.active(this.open)) {
            return time.progress(this.open);
        }
        if (time.active(this.reload)) {
            return time.progress(this.reload);
        }
        return null;
    }

    page_shown(time: StoryTime) {
        return time.reached(this.open.end);
    }

    page_reloading(time: StoryTime) {
        return time.active(this.reload);
    }

    page_fixed(time: StoryTime) {
        return time.reached(this.reload.end);
    }

    clip_state(time: StoryTime, shot: Shot): ClipState {
        const progress = time.progress(shot.clip);
        return {
            visible:
                time.reached(shot.clip.start) &&
                !time.reached(shot.handoff.start),
            reach: ease_out(clamp(progress / 0.3)),
            drag: ease_in_out(clamp((progress - 0.3) / 0.7)),
            flash: time.active(shot.snap)
                ? Math.sin(Math.PI * time.progress(shot.snap))
                : 0,
            snapped: time.reached(shot.clip.end),
        };
    }

    flight(time: StoryTime, shot: Shot) {
        return time.progress(shot.handoff);
    }
}

export const browser_story = new BrowserStory();
