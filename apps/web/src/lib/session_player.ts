export type SessionBeat = {
    delay: number;
    typed_length: number;
};

export type SessionFrame = {
    line_count: number;
    typed: number;
    shown: boolean;
};

type SessionPlayerOptions = {
    beats: SessionBeat[];
    type_ms: number;
    hold_ms: number;
    fade_ms: number;
    on_frame: (frame: SessionFrame) => void;
};

export class SessionPlayer {
    private timer: ReturnType<typeof setTimeout> | null = null;

    constructor(private readonly options: SessionPlayerOptions) {}

    start() {
        this.stop();
        this.options.on_frame({ line_count: 0, typed: 0, shown: true });
        this.play_line(0);
    }

    stop() {
        if (this.timer !== null) {
            clearTimeout(this.timer);
            this.timer = null;
        }
    }

    private play_line(index: number) {
        const { beats, hold_ms, fade_ms, on_frame } = this.options;
        const beat = beats[index];
        if (!beat) {
            this.later(hold_ms, () => {
                on_frame({ line_count: beats.length, typed: 0, shown: false });
                this.later(fade_ms, () => this.start());
            });
            return;
        }
        this.later(beat.delay, () => {
            if (beat.typed_length > 0) {
                this.type_line(index, beat.typed_length, 0);
                return;
            }
            on_frame({ line_count: index + 1, typed: 0, shown: true });
            this.play_line(index + 1);
        });
    }

    private type_line(index: number, length: number, typed: number) {
        this.options.on_frame({ line_count: index + 1, typed, shown: true });
        if (typed >= length) {
            this.play_line(index + 1);
            return;
        }
        this.later(this.options.type_ms, () =>
            this.type_line(index, length, typed + 1),
        );
    }

    private later(delay: number, callback: () => void) {
        this.timer = setTimeout(callback, delay);
    }
}
