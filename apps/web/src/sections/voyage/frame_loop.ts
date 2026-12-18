type Paint = (seconds: number) => void;

export class FrameLoop {
    private readonly paint: Paint;
    private frame_id = 0;
    private running = false;

    constructor(paint: Paint) {
        this.paint = paint;
    }

    start(): void {
        if (this.running) {
            return;
        }
        this.running = true;
        this.frame_id = requestAnimationFrame(this.tick);
    }

    stop(): void {
        this.running = false;
        cancelAnimationFrame(this.frame_id);
    }

    private readonly tick = (now: number): void => {
        if (!this.running) {
            return;
        }
        this.paint(now / 1000);
        this.frame_id = requestAnimationFrame(this.tick);
    };
}
