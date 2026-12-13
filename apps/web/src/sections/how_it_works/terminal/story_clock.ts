export class StoryClock {
    private timer: ReturnType<typeof setInterval> | null = null;
    private last_tick = 0;
    private elapsed = 0;

    constructor(
        private readonly length: number,
        private readonly on_tick: (now: number) => void,
        private readonly tick_ms = 40,
    ) {}

    play() {
        if (this.timer) {
            return;
        }
        this.last_tick = performance.now();
        this.timer = setInterval(this.tick, this.tick_ms);
    }

    pause() {
        if (this.timer) {
            clearInterval(this.timer);
            this.timer = null;
        }
    }

    private readonly tick = () => {
        const now = performance.now();
        this.elapsed = (this.elapsed + now - this.last_tick) % this.length;
        this.last_tick = now;
        this.on_tick(this.elapsed);
    };
}
