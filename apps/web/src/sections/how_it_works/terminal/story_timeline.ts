export type Span = {
    start: number;
    end: number;
};

export class StoryTimeline {
    private cursor = 0;

    mark(gap: number) {
        this.cursor += gap;
        return this.cursor;
    }

    span(gap: number, duration: number): Span {
        const start = this.mark(gap);
        return { start, end: this.mark(duration) };
    }

    typing(text: string, gap: number, ms_per_char: number): Span {
        return this.span(gap, text.length * ms_per_char);
    }

    get length() {
        return this.cursor;
    }
}

export class StoryTime {
    constructor(readonly now: number) {}

    reached(at: number) {
        return this.now >= at;
    }

    active(span: Span) {
        return this.now >= span.start && this.now < span.end;
    }

    progress(span: Span) {
        if (span.end <= span.start) {
            return this.now >= span.end ? 1 : 0;
        }
        return Math.min(
            1,
            Math.max(0, (this.now - span.start) / (span.end - span.start)),
        );
    }

    typed(text: string, span: Span) {
        return text.slice(0, Math.round(text.length * this.progress(span)));
    }

    spinner_frame() {
        const frames = "⠋⠙⠹⠸⠼⠴⠦⠧⠇⠏";
        return frames.charAt(Math.floor(this.now / 80) % frames.length);
    }
}
