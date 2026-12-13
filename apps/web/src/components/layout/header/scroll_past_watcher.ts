export class ScrollPastWatcher {
    private target: Element | null = null;
    private frame_id: number | null = null;
    private passed = false;

    constructor(
        private readonly target_selector: string,
        private readonly on_change: (passed: boolean) => void,
    ) {}

    start() {
        this.target = document.querySelector(this.target_selector);
        if (!this.target) {
            return;
        }
        window.addEventListener("scroll", this.schedule, { passive: true });
        window.addEventListener("resize", this.schedule);
        this.check();
    }

    stop() {
        window.removeEventListener("scroll", this.schedule);
        window.removeEventListener("resize", this.schedule);
        if (this.frame_id !== null) {
            cancelAnimationFrame(this.frame_id);
            this.frame_id = null;
        }
        this.target = null;
    }

    private readonly schedule = () => {
        if (this.frame_id !== null) {
            return;
        }
        this.frame_id = requestAnimationFrame(() => {
            this.frame_id = null;
            this.check();
        });
    };

    private check() {
        if (!this.target) {
            return;
        }
        const passed = this.target.getBoundingClientRect().bottom <= 0;
        if (passed !== this.passed) {
            this.passed = passed;
            this.on_change(passed);
        }
    }
}
